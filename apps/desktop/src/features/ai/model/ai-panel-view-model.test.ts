import { describe, expect, it } from 'vitest';

import type { AiConversation } from './ai-store';
import type { TerminalSession } from '../../terminal';
import {
  resolveAiContextBar,
  resolveAiEmptyState,
  resolveFallbackQuestion,
  resolveTargetUnavailableMessage,
  resolveVisibleNotice,
} from './ai-panel-view-model';

function localSession(overrides: Partial<TerminalSession> = {}): TerminalSession {
  return {
    id: 'local-1',
    kind: 'local',
    name: '本地终端',
    terminalNumber: 1,
    createdAt: 0,
    updatedAt: 0,
    ...overrides,
  } as TerminalSession;
}

function conversation(overrides: Partial<AiConversation> = {}): AiConversation {
  return {
    id: 'conv-1',
    title: '会话',
    provider: 'codex',
    commandPolicy: 'auto_safe',
    target: null,
    messages: [],
    createdAt: 0,
    updatedAt: 0,
    ...overrides,
  };
}

describe('ai panel context bar', () => {
  it('reports target mismatch while inspecting a foreign conversation', () => {
    const foreign = conversation({
      target: { kind: 'ssh', id: 'conn-3', label: '服务器 3' },
    });
    const result = resolveAiContextBar({
      activeSession: localSession(),
      activeSessionStatus: 'connected',
      activeView: 'terminal',
      activeConversation: foreign,
      viewingCurrentTarget: false,
    });
    expect(result.status).toBe('mismatch');
    expect(result.text).toContain('服务器 3');
  });

  it('marks unbound legacy history as view-only', () => {
    const result = resolveAiContextBar({
      activeSession: localSession(),
      activeSessionStatus: 'connected',
      activeView: 'terminal',
      activeConversation: conversation(),
      viewingCurrentTarget: false,
    });
    expect(result.status).toBe('mismatch');
    expect(result.text).toBe('正在查看未绑定历史 · 仅可查看');
  });

  it('reports sftp views without execution context', () => {
    const result = resolveAiContextBar({
      activeSession: localSession(),
      activeSessionStatus: 'connected',
      activeView: 'sftp',
      activeConversation: null,
      viewingCurrentTarget: false,
    });
    expect(result.status).toBe('sftp');
    expect(result.text).toContain('暂未接入');
  });

  it('announces the connected session for terminal views', () => {
    const result = resolveAiContextBar({
      activeSession: localSession({ name: '本地 A' }),
      activeSessionStatus: 'connected',
      activeView: 'terminal',
      activeConversation: null,
      viewingCurrentTarget: true,
    });
    expect(result.status).toBe('connected');
    expect(result.text).toBe('已连接 · 本地 A');
  });

  it('separates connecting, error and idle copy', () => {
    const base = {
      activeView: 'terminal' as const,
      activeConversation: null,
      viewingCurrentTarget: true,
    };
    expect(
      resolveAiContextBar({ ...base, activeSession: null, activeSessionStatus: 'connecting' }).text
    ).toContain('连接完成后');
    expect(
      resolveAiContextBar({
        ...base,
        activeSession: localSession(),
        activeSessionStatus: 'error',
      }).text
    ).toContain('恢复连接');
    expect(
      resolveAiContextBar({ ...base, activeSession: null, activeSessionStatus: 'idle' }).text
    ).toBe('未连接终端');
  });
});

describe('ai panel empty state', () => {
  const base = {
    activeSessionStatus: 'idle',
    activeView: 'terminal' as const,
    targetReady: false,
    targetUnavailableMessage: '请先连接本地终端或远程服务器',
    viewingHistory: false,
  };

  it('shows the design copy before a terminal is opened', () => {
    expect(resolveAiEmptyState(base)).toEqual({
      title: '连接终端后开始对话',
      description: '打开本地终端或连接远程服务器',
    });
  });

  it('invites a question only when the current terminal target is ready', () => {
    expect(
      resolveAiEmptyState({ ...base, activeSessionStatus: 'connected', targetReady: true })
    ).toEqual({
      title: '我能帮你做什么？',
      description: '告诉我你想完成的任务',
    });
  });

  it.each([
    ['connecting', '终端连接中', '终端连接完成后才能发送请求'],
    ['error', '恢复终端连接后继续', '请先恢复终端连接'],
    ['closed', '恢复终端连接后继续', '当前终端不可用'],
  ])('preserves the unavailable reason for %s terminals', (activeSessionStatus, title, reason) => {
    expect(
      resolveAiEmptyState({ ...base, activeSessionStatus, targetUnavailableMessage: reason })
    ).toEqual({
      title,
      description: reason,
    });
  });

  it('does not describe file views or read-only history as disconnected terminals', () => {
    expect(
      resolveAiEmptyState({
        ...base,
        activeView: 'sftp',
        targetUnavailableMessage: '文件会话暂未接入 AI 执行上下文',
      })
    ).toEqual({
      title: '切换到终端后开始对话',
      description: '文件会话暂未接入 AI 执行上下文',
    });
    // 历史查看的目标提示优先于当前标签类型，与现有发送守卫保持一致。
    expect(
      resolveAiEmptyState({
        ...base,
        activeView: 'sftp',
        viewingHistory: true,
        targetUnavailableMessage: '旧版历史没有终端绑定，只可查看',
      })
    ).toEqual({
      title: '当前会话仅可查看',
      description: '旧版历史没有终端绑定，只可查看',
    });
  });
});

describe('ai panel target unavailable message', () => {
  it('points back to the bound terminal of a foreign conversation', () => {
    const foreign = conversation({
      target: { kind: 'ssh', id: 'conn-5', label: '服务器 5' },
    });
    expect(
      resolveTargetUnavailableMessage({
        activeConversation: foreign,
        activeSessionStatus: 'connected',
        activeView: 'terminal',
        hasBinding: true,
        viewingCurrentTarget: false,
      })
    ).toBe('该会话绑定 服务器 5，请切回对应终端');
  });

  it('walks connection states before the generic fallback', () => {
    const base = {
      activeConversation: null,
      activeView: 'terminal' as const,
      viewingCurrentTarget: true,
    };
    expect(
      resolveTargetUnavailableMessage({
        ...base,
        activeSessionStatus: 'connecting',
        hasBinding: true,
      })
    ).toContain('连接完成');
    expect(
      resolveTargetUnavailableMessage({ ...base, activeSessionStatus: 'error', hasBinding: true })
    ).toContain('恢复终端连接');
    expect(
      resolveTargetUnavailableMessage({ ...base, activeSessionStatus: 'idle', hasBinding: false })
    ).toContain('请先连接');
    expect(
      resolveTargetUnavailableMessage({ ...base, activeSessionStatus: 'idle', hasBinding: true })
    ).toBe('当前终端不可用');
  });
});

describe('ai panel visible notice priority', () => {
  it('prefers the running task notice over everything else', () => {
    expect(
      resolveVisibleNotice({
        activeConversationId: 'c1',
        activeTaskNotice: '任务运行中',
        activePresentationNotice: '展示层',
        globalNotice: '全局',
        panelNotice: '面板',
        taskNavigationNotice: { conversationId: 'c1', message: '导航' },
      })
    ).toBe('任务运行中');
  });

  it('shows task navigation copy only for its own conversation', () => {
    const base = {
      activeTaskNotice: null,
      activePresentationNotice: null,
      globalNotice: null,
      panelNotice: null,
    };
    expect(
      resolveVisibleNotice({
        ...base,
        activeConversationId: 'c2',
        taskNavigationNotice: { conversationId: 'c1', message: '导航' },
      })
    ).toBeNull();
    expect(
      resolveVisibleNotice({
        ...base,
        activeConversationId: 'c1',
        taskNavigationNotice: { conversationId: 'c1', message: '导航' },
      })
    ).toBe('导航');
  });

  it('falls back to global and panel notices in order', () => {
    const base = {
      activeConversationId: 'c1',
      activeTaskNotice: null,
      activePresentationNotice: null,
      taskNavigationNotice: null,
    };
    expect(resolveVisibleNotice({ ...base, globalNotice: '全局', panelNotice: '面板' })).toBe(
      '全局'
    );
    expect(resolveVisibleNotice({ ...base, globalNotice: null, panelNotice: '面板' })).toBe('面板');
  });
});

describe('ai panel fallback question', () => {
  it('combines file and terminal selection attachments', () => {
    expect(resolveFallbackQuestion({ hasTerminalSelection: true, fileName: 'log.txt' })).toContain(
      '文件和终端选区'
    );
  });

  it('mentions terminal output when only a selection exists', () => {
    expect(resolveFallbackQuestion({ hasTerminalSelection: true, fileName: null })).toContain(
      '终端输出'
    );
  });

  it('names the file attachment otherwise', () => {
    expect(resolveFallbackQuestion({ hasTerminalSelection: false, fileName: 'log.txt' })).toBe(
      '请分析附件：log.txt'
    );
    expect(resolveFallbackQuestion({ hasTerminalSelection: false, fileName: null })).toBe(
      '请分析附件：未命名文件'
    );
  });
});
