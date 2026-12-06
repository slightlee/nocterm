use keyring::Entry;
use nocterm_domain::credential::CredentialStore;
use std::collections::HashMap;
use std::sync::Mutex;

/// 系统凭据适配器只暴露密钥操作，不让上层感知 Keychain/Credential Manager 差异。
#[derive(Debug)]
pub struct CredentialError(String);

impl std::fmt::Display for CredentialError {
    fn fmt(&self, formatter: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        formatter.write_str(&self.0)
    }
}

impl std::error::Error for CredentialError {}

/// 系统凭据服务在进程内缓存已成功读取的值，避免 SFTP 每次目录请求都重新触发平台授权。
/// 明文只存在当前进程内存，写入或删除时立即失效对应缓存。
///
/// 平台读取也在同一把锁内完成。SSH 终端和 SFTP 可能同时首次读取同一凭据，
/// 若先释放锁再访问钥匙串，两条请求会同时触发 macOS 授权对话框。
#[derive(Default)]
pub struct SystemCredentialStore {
    cache: Mutex<HashMap<String, String>>,
}

impl SystemCredentialStore {
    pub fn store(
        &self,
        connection_id: &str,
        credential_kind: &str,
        secret: &str,
    ) -> Result<(), CredentialError> {
        let mut cache = self
            .cache
            .lock()
            .map_err(|_| CredentialError("系统凭据缓存锁已损坏".to_string()))?;
        entry(connection_id, credential_kind)?
            .set_password(secret)
            .map_err(error("写入系统凭据失败"))?;
        cache.insert(
            cache_key(connection_id, credential_kind),
            secret.to_string(),
        );
        Ok(())
    }

    pub fn read(
        &self,
        connection_id: &str,
        credential_kind: &str,
    ) -> Result<String, CredentialError> {
        let key = cache_key(connection_id, credential_kind);
        let mut cache = self
            .cache
            .lock()
            .map_err(|_| CredentialError("系统凭据缓存锁已损坏".to_string()))?;
        if let Some(secret) = cache.get(&key).cloned() {
            return Ok(secret);
        }
        let secret = entry(connection_id, credential_kind)?
            .get_password()
            .map_err(error("读取系统凭据失败"))?;
        cache.insert(key, secret.clone());
        Ok(secret)
    }

    /// 删除的语义是"保证条目不存在"，而非"必须先有再删"。
    ///
    /// 私钥连接按设计从不向系统凭据库写入条目（只记录文件路径），
    /// 切换认证方式时清理旧 `private_key` 条目必然落空；keyring 对不存在的
    /// 条目返回 `NoEntry`，若按错误处理会让整个保存被回滚。这里把
    /// `NoEntry` 视为已清理，其余错误照常上抛。
    pub fn delete(
        &self,
        connection_id: &str,
        credential_kind: &str,
    ) -> Result<(), CredentialError> {
        let mut cache = self
            .cache
            .lock()
            .map_err(|_| CredentialError("系统凭据缓存锁已损坏".to_string()))?;
        let deletion = entry(connection_id, credential_kind)?.delete_credential();
        // 无论平台返回什么，缓存都以"删除已生效"为准失效，避免读到陈旧值。
        cache.remove(&cache_key(connection_id, credential_kind));
        match deletion {
            Ok(()) => Ok(()),
            Err(keyring::Error::NoEntry) => Ok(()),
            Err(source) => Err(error("删除系统凭据失败")(source)),
        }
    }
}

impl CredentialStore for SystemCredentialStore {
    fn store(
        &self,
        connection_id: &str,
        credential_kind: &str,
        secret: &str,
    ) -> Result<(), String> {
        Self::store(self, connection_id, credential_kind, secret).map_err(|error| error.to_string())
    }

    fn read(&self, connection_id: &str, credential_kind: &str) -> Result<String, String> {
        Self::read(self, connection_id, credential_kind).map_err(|error| error.to_string())
    }

    fn delete(&self, connection_id: &str, credential_kind: &str) -> Result<(), String> {
        Self::delete(self, connection_id, credential_kind).map_err(|error| error.to_string())
    }
}

fn cache_key(connection_id: &str, credential_kind: &str) -> String {
    format!("{connection_id}:{credential_kind}")
}

fn entry(connection_id: &str, credential_kind: &str) -> Result<Entry, CredentialError> {
    Entry::new(
        "com.nocterm.desktop.ssh",
        &cache_key(connection_id, credential_kind),
    )
    .map_err(error("创建系统凭据引用失败"))
}

fn error<Source: std::fmt::Display>(
    context: &'static str,
) -> impl FnOnce(Source) -> CredentialError {
    move |source| CredentialError(format!("{context}: {source}"))
}

#[cfg(test)]
mod tests {
    use super::SystemCredentialStore;

    /// 把本模块测试切到 keyring 的 mock 平台：mock 凭据不跨 Entry 持久化，
    /// 每次 `Entry::new` 都是"从未写入过"的空条目，恰好对应
    /// 私钥连接在系统凭据库中没有旧条目的真实场景（issue #171）。
    fn use_mock_platform() {
        keyring::set_default_credential_builder(keyring::mock::default_credential_builder());
    }

    #[test]
    fn deleting_a_never_stored_entry_is_treated_as_cleaned() {
        use_mock_platform();
        let store = SystemCredentialStore::default();

        // 私钥认证从不写入系统凭据库，切换认证方式时清理旧条目必然落空；
        // 删除的语义是"保证不存在"，不存在的条目应视为已清理而非失败。
        store
            .delete("171", "private_key")
            .expect("deleting a never-stored entry must not fail");
    }

    #[test]
    fn repeated_deletion_stays_successful() {
        use_mock_platform();
        let store = SystemCredentialStore::default();

        store
            .store("171", "password", "secret")
            .expect("store password credential");
        // mock 凭据不跨 Entry 持久化，这里的删除同样落在"条目不存在"的路径上；
        // 重点是同一条目反复清理不报错，覆盖回滚补偿里可能出现的重复删除。
        store.delete("171", "password").expect("delete credential");
        store
            .delete("171", "password")
            .expect("second delete of the same entry stays idempotent");
    }
}
