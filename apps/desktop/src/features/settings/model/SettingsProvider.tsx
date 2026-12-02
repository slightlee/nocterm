import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { isDesktopRuntime } from '../../../shared/lib/tauri-runtime';
import { applyTerminalHighlightConfig } from '../../../shared/lib/highlight-config';
import { parseHighlightOverrides } from '../../../shared/lib/highlight-roles';
import {
  getAppTheme,
  getPrivacyMode,
  getTerminalAppearance,
  normalizeSettingsError,
  setAppTheme,
  setNativeAppTheme,
  setPrivacyMode,
  setTerminalAppearance,
} from '../api/settings-client';
import type { AppTheme, TerminalAppearance } from '../types/settings-types';
import { resolveAppTheme, toNativeAppTheme } from './app-theme';
import { SettingsContext } from './settings-context';
import {
  DEFAULT_TERMINAL_FONT_SIZE,
  resolveTerminalTheme,
  type ResolvedTerminalTheme,
} from './terminal-appearance';

/**
 * 设置 Provider 是应用主题的唯一写入者：AppShell 和页面不再各自监听系统主题，
 * 从而避免异步加载偏好时相互覆盖 `data-theme`。
 */
export function SettingsProvider({ children }: { children: ReactNode }) {
  const persistenceAvailable = isDesktopRuntime();
  const [appTheme, setAppThemeState] = useState<AppTheme>('system');
  const [privacyMode, setPrivacyModeState] = useState(false);
  const [terminalAppearance, setTerminalAppearanceState] = useState<TerminalAppearance>({
    fontSize: DEFAULT_TERMINAL_FONT_SIZE,
    colorScheme: 'follow_app',
    highlightPreset: 'theme',
    highlightOverrides: '',
  });
  const [loading, setLoading] = useState(persistenceAvailable);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [terminalThemeId, setTerminalThemeId] = useState<ResolvedTerminalTheme>('nocterm_dark');

  useEffect(() => {
    if (!persistenceAvailable) return;
    let disposed = false;
    void Promise.all([getAppTheme(), getTerminalAppearance(), getPrivacyMode()])
      .then(([themeResponse, terminalResponse, privacyResponse]) => {
        if (disposed) return;
        setAppThemeState(themeResponse.value);
        setTerminalAppearanceState(terminalResponse);
        setPrivacyModeState(privacyResponse.enabled);
      })
      .catch((reason: unknown) => {
        if (!disposed) setError(normalizeSettingsError(reason).message);
      })
      .finally(() => {
        if (!disposed) setLoading(false);
      });
    return () => {
      disposed = true;
    };
  }, [persistenceAvailable]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const resolvedAppTheme = resolveAppTheme(appTheme, mediaQuery.matches);
      document.documentElement.dataset.theme = resolvedAppTheme;
      // 解析结果只进 context，不再写根节点：根上的 data-terminal-theme 会让
      // 全部主题作用域规则同时命中任意 surface（specificity 相同、源顺序取胜），
      // 设置页方案卡的预览配色会被最后一条规则通吃。
      setTerminalThemeId(resolveTerminalTheme(terminalAppearance.colorScheme, resolvedAppTheme));
      document.documentElement.dataset.terminalFontSize = String(terminalAppearance.fontSize);
      applyTerminalHighlightConfig({
        preset: terminalAppearance.highlightPreset,
        overrides: parseHighlightOverrides(terminalAppearance.highlightOverrides),
      });
    };
    applyTheme();
    if (appTheme !== 'system') return;
    mediaQuery.addEventListener('change', applyTheme);
    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [appTheme, terminalAppearance]);

  useEffect(() => {
    if (!persistenceAvailable) return;
    // Overlay 标题栏属于原生窗口；只改 data-theme 会在 macOS 留下浅色窗口框线。
    void setNativeAppTheme(toNativeAppTheme(appTheme)).catch((reason: unknown) => {
      setError(normalizeSettingsError(reason).message);
    });
  }, [appTheme, persistenceAvailable]);

  const updateAppTheme = useCallback(
    async (theme: AppTheme) => {
      setError(null);
      if (!persistenceAvailable) {
        // 浏览器只提供明确的界面预览，不宣称已把偏好写入桌面数据库。
        setAppThemeState(theme);
        return;
      }
      setSaving(true);
      try {
        const response = await setAppTheme(theme);
        setAppThemeState(response.value);
      } catch (reason) {
        setError(normalizeSettingsError(reason).message);
      } finally {
        setSaving(false);
      }
    },
    [persistenceAvailable]
  );

  const updateTerminalAppearance = useCallback(
    async (appearance: TerminalAppearance) => {
      setError(null);
      // 先更新内存让预览和已打开终端立即响应；失败时恢复服务端确认过的旧值。
      const previous = terminalAppearance;
      setTerminalAppearanceState(appearance);
      if (!persistenceAvailable) return;
      setSaving(true);
      try {
        const response = await setTerminalAppearance(appearance);
        setTerminalAppearanceState(response);
      } catch (reason) {
        setTerminalAppearanceState(previous);
        setError(normalizeSettingsError(reason).message);
      } finally {
        setSaving(false);
      }
    },
    [persistenceAvailable, terminalAppearance]
  );

  const updatePrivacyMode = useCallback(
    async (enabled: boolean) => {
      setError(null);
      // 先更新内存让侧栏立即响应；失败时回滚到服务端确认过的旧值。
      setPrivacyModeState(enabled);
      if (!persistenceAvailable) return;
      try {
        const response = await setPrivacyMode(enabled);
        setPrivacyModeState(response.enabled);
      } catch (reason) {
        setPrivacyModeState(!enabled);
        setError(normalizeSettingsError(reason).message);
      }
    },
    [persistenceAvailable]
  );

  const value = useMemo(
    () => ({
      appTheme,
      terminalAppearance,
      terminalThemeId,
      privacyMode,
      loading,
      saving,
      persistenceAvailable,
      error,
      updateAppTheme,
      updateTerminalAppearance,
      updatePrivacyMode,
    }),
    [
      appTheme,
      error,
      loading,
      persistenceAvailable,
      privacyMode,
      saving,
      terminalAppearance,
      terminalThemeId,
      updateAppTheme,
      updatePrivacyMode,
      updateTerminalAppearance,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
