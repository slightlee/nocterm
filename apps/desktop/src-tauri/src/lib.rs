mod commands;
mod dto;
mod platform;
mod state;

use std::sync::Arc;

use commands::sftp::{SftpLocalDirectoryState, SftpTransferState, shutdown_sftp};
use nocterm_application::{
    ai_audit::AiAuditService, ai_conversation::AiConversationService,
    ai_execution::AiExecutionService, ai_native_session::AiNativeSessionService,
    connection::ConnectionService, health::HealthService, settings::SettingsService,
};
use nocterm_infrastructure::{
    credential::SystemCredentialStore, persistence::SqliteConnectionRepository,
    platform::SystemPlatformProbe,
};
use state::{AppState, AppStateServices};
use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    if let Some(endpoint) = mcp_stdio_args() {
        std::process::exit(commands::ai_bridge::run_stdio(&endpoint));
    }
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init());
    #[cfg(target_os = "macos")]
    let builder = platform::macos_menu::configure(builder);

    let app = builder
        .setup(|app| {
            let app_data_directory = app.path().app_data_dir()?;
            // 持久化 Grok 会话不能把异常退出前的进程级认证投影带入下一次运行。
            commands::ai_provider::cleanup_stale_grok_authentication_links(&app_data_directory)
                .map_err(std::io::Error::other)?;
            let database_path = app_data_directory.join("nocterm.db");
            let repository = Arc::new(
                SqliteConnectionRepository::open(&database_path)
                    .map_err(|error| std::io::Error::other(error.to_string()))?,
            );
            let credential_store = Arc::new(SystemCredentialStore::default());
            let connection_service =
                ConnectionService::with_credential_store(repository.clone(), credential_store);
            let settings_service = SettingsService::new(repository.clone());
            let ai_audit_service = AiAuditService::new(repository.clone());
            let ai_conversation_service = AiConversationService::new(repository.clone());
            let ai_execution_service = AiExecutionService::new(repository.clone());
            let ai_native_session_service = AiNativeSessionService::new(repository.clone());
            // 不能确定是否已 dispatch 的旧记录只收敛为 ResultUnknown，启动恢复绝不重放命令。
            ai_execution_service
                .recover_after_startup(current_unix_ms())
                .map_err(|error| std::io::Error::other(error.message))?;
            // 产品版本由 Tauri 配置解析根 package.json；Cargo crate 版本仅描述内部包。
            let health_service = HealthService::new(
                Arc::new(SystemPlatformProbe),
                app.package_info().version.to_string(),
            );

            app.manage(AppState::new(
                AppStateServices {
                    health_service,
                    connection_service,
                    settings_service,
                    ai_audit_service,
                    ai_conversation_service,
                    ai_execution_service,
                    ai_native_session_service,
                },
                app_data_directory,
            ));
            if let Some(state) = app.try_state::<AppState>() {
                commands::ai_bridge::start_gateway(app.handle().clone(), &state);
            }
            app.manage(SftpLocalDirectoryState::default());
            app.manage(SftpTransferState::default());
            app.manage(platform::file_editor_close::FileEditorCloseState::default());
            // 任务栏图标在高缩放下被系统拉伸发糊：按窗口 DPI 显式设置大/小图标。
            #[cfg(target_os = "windows")]
            if let Some(window) = app.get_webview_window("main") {
                platform::windows_icon::attach_dpi_aware_icon(&window);
            }
            #[cfg(target_os = "macos")]
            platform::macos_menu::finish_setup(app.handle());
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::health::health_check,
            commands::ai::ai_provider_status,
            commands::ai_models::ai_provider_models,
            commands::ai_models::ai_provider_version,
            commands::ai::ai_session_start,
            commands::ai::ai_session_stop,
            commands::ai::ai_conversation_reset,
            commands::ai::ai_conversation_release,
            commands::ai::ai_tool_approval_resolve,
            commands::ai::ai_ssh_visible_get,
            commands::ai::ai_ssh_visible_set,
            commands::ai_conversation::ai_conversation_list,
            commands::ai_conversation::ai_conversation_save,
            commands::ai_conversation::ai_conversation_delete,
            commands::ai_execution::ai_tool_execution_list,
            commands::ai_ssh_exec::ai_ssh_exec_readonly,
            commands::ai_ssh_exec::ai_ssh_exec_stop,
            commands::connection::connection_list,
            commands::connection::connection_create,
            commands::connection::connection_update,
            commands::connection::connection_delete,
            commands::connection::connection_group_list,
            commands::connection::connection_group_upsert,
            commands::connection::connection_group_delete,
            commands::connection::connection_reorder,
            commands::connection::connection_backup_import,
            commands::connection::connection_backup_pick_and_read,
            commands::connection::connection_ssh_config_pick_and_read,
            commands::connection::connection_backup_save,
            commands::credential::credential_store,
            commands::credential::credential_delete,
            commands::credential::connection_bind_private_key,
            commands::settings::settings_app_theme_get,
            commands::settings::settings_app_theme_set,
            commands::settings::settings_terminal_appearance_get,
            commands::settings::settings_terminal_appearance_set,
            commands::settings::settings_privacy_mode_get,
            commands::settings::settings_privacy_mode_set,
            commands::local_terminal::local_terminal_open,
            commands::local_terminal::local_terminal_write,
            commands::local_terminal::local_terminal_resize,
            commands::local_terminal::local_terminal_close,
            commands::ssh_terminal::ssh_terminal_open,
            commands::ssh_terminal::ssh_terminal_write,
            commands::ssh_terminal::ssh_terminal_resize,
            commands::ssh_terminal::ssh_terminal_close,
            commands::sftp::list_local_dir,
            commands::sftp::list_remote_dir,
            commands::sftp::local_path_exists,
            commands::sftp::remote_path_exists,
            commands::sftp::create_local_dir,
            commands::sftp::create_remote_dir,
            commands::sftp::rename_local_path,
            commands::sftp::rename_remote_path,
            commands::sftp::delete_local_path,
            commands::sftp::delete_remote_path,
            commands::sftp::upload_local_to_remote,
            commands::sftp::download_remote_to_local,
            commands::sftp::cancel_file_transfer,
            commands::sftp::close_sftp_session,
            commands::file_editor::sftp_read_remote_file,
            commands::file_editor::sftp_write_remote_file,
            commands::file_editor::sftp_read_local_file,
            commands::file_editor::sftp_write_local_file,
            commands::file_editor::file_editor_enable_close_guard,
            commands::file_editor::file_editor_resolve_close,
        ])
        .build(tauri::generate_context!())
        .expect("failed to build Nocterm desktop application");
    app.run(|app_handle, event| {
        match &event {
            tauri::RunEvent::WindowEvent {
                label,
                event: tauri::WindowEvent::CloseRequested { api, .. },
                ..
            } => {
                if platform::file_editor_close::request_close(
                    app_handle,
                    platform::file_editor_close::CloseIntent::Window(label.clone()),
                ) {
                    api.prevent_close();
                }
            }
            tauri::RunEvent::ExitRequested { api, .. } => {
                if platform::file_editor_close::request_close(
                    app_handle,
                    platform::file_editor_close::CloseIntent::Exit,
                ) {
                    api.prevent_exit();
                }
            }
            _ => {}
        }
        if matches!(event, tauri::RunEvent::Exit) {
            shutdown_sftp(app_handle);
        }
    });
}

fn current_unix_ms() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis()
        .min(i64::MAX as u128) as i64
}

fn mcp_stdio_args() -> Option<String> {
    let mut args = std::env::args().skip(1);
    if args.next()?.as_str() != "mcp-stdio" {
        return None;
    }
    let mut endpoint = None;
    while let Some(arg) = args.next() {
        if arg == "--endpoint" {
            endpoint = args.next();
        }
    }
    endpoint
}
