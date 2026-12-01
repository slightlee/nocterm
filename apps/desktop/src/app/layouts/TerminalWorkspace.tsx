import { useEffect } from 'react';

import { WorkspaceEmptyState } from '../../shared/components/WorkspaceEmptyState';
import { useSettings } from '../../features/settings';
import {
  LocalTerminal,
  SshTerminal,
  notifyTerminalAppearanceChanged,
  useTerminalStore,
} from '../../features/terminal';
import styles from './TerminalWorkspace.module.css';

interface TerminalWorkspaceProps {
  aiOpen: boolean;
  sidebarCollapsed: boolean;
  onAddSelectionToAi: (sessionId: string, selection: string) => void;
}

/** 终端容器沿用旧客户端结构，负责多会话切换、状态反馈和重连入口。 */
export function TerminalWorkspace({
  aiOpen,
  onAddSelectionToAi,
  sidebarCollapsed,
}: TerminalWorkspaceProps) {
  const { terminalThemeId } = useSettings();

  // 主题作用域属性挂在本容器上；React 提交完成后再广播，终端 observer
  // 读到的 CSS 变量才保证是新主题的（见 terminal-appearance.ts 事件说明）。
  useEffect(() => {
    notifyTerminalAppearanceChanged();
  }, [terminalThemeId]);

  const sessions = useTerminalStore((state) => state.sessions);
  const activeId = useTerminalStore((state) => state.activeId);
  const status = useTerminalStore((state) => state.status);
  const statuses = useTerminalStore((state) => state.statuses);
  const reconnectNonces = useTerminalStore((state) => state.reconnectNonces);
  const reconnectConnection = useTerminalStore((state) => state.reconnectConnection);

  return (
    <div className={styles.container} data-terminal-theme={terminalThemeId}>
      {/* 主题作用域：属性在外层、surface 类在内层——主题规则的
          「[data-terminal-theme] .nocterm-terminal-surface」是后代选择器，
          属性与类同元素时自身不命中，变量会回落 :root 默认（切主题无效果）。 */}
      <div className={`${styles.themeScope} nocterm-terminal-surface`}>
        <div className={styles.terminalArea}>
          {sessions.length > 0 ? (
            <>
              {sessions.map((session) => (
                <div
                  className={session.id === activeId ? styles.terminalWrapper : styles.hidden}
                  key={`${session.id}-${reconnectNonces[String(session.id)] ?? 0}`}
                >
                  {session.kind === 'local' ? (
                    <LocalTerminal
                      active={session.id === activeId}
                      onAddSelectionToAi={onAddSelectionToAi}
                      sessionId={session.id}
                    />
                  ) : (
                    <SshTerminal
                      active={session.id === activeId}
                      connection={session}
                      onAddSelectionToAi={onAddSelectionToAi}
                    />
                  )}
                </div>
              ))}
              {activeId !== null && ['closed', 'error'].includes(statuses[activeId] ?? status) ? (
                <button
                  className={styles.reconnectBtn}
                  onClick={() => reconnectConnection(activeId)}
                  type="button"
                >
                  重新连接
                </button>
              ) : null}
            </>
          ) : (
            <section className={styles.emptyState}>
              <WorkspaceEmptyState
                className={aiOpen ? styles.emptyStateAiAligned : undefined}
                illustration="terminal"
                title="暂无打开的会话"
                description={
                  sidebarCollapsed
                    ? '从顶部新建本地终端，或展开侧栏连接服务器。'
                    : '从左侧新建本地终端，或打开服务器终端及文件管理'
                }
              />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
