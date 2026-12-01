import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { WorkspaceEmptyState } from './WorkspaceEmptyState';

const css = readFileSync(new URL('./WorkspaceEmptyState.module.css', import.meta.url), 'utf8');
const tokens = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
const variables = readFileSync(new URL('../styles/variables.css', import.meta.url), 'utf8');

describe('WorkspaceEmptyState', () => {
  it.each(['terminal', 'ai'] as const)(
    'renders the %s illustration inline with accessible copy',
    (illustration) => {
      const markup = renderToStaticMarkup(
        <WorkspaceEmptyState illustration={illustration} title="空态标题" description="空态说明" />
      );

      expect(markup).toContain('<svg');
      expect(markup).toContain('viewBox="0 0 96 96"');
      expect(markup).toContain('aria-hidden="true"');
      expect(markup).toContain('focusable="false"');
      expect(markup).toMatch(/<h3[^>]*>空态标题<\/h3>/u);
      expect(markup).toMatch(/<p[^>]*>空态说明<\/p>/u);
      expect(markup).not.toMatch(/<img|<style|<script|#[\da-f]{3,8}/iu);
      expect(markup).toContain(
        illustration === 'terminal' ? 'M21 44L29 52L21 60M36 60H47' : 'M20 26L28 34L20 42M35 42H45'
      );
    }
  );

  it('keeps scoped illustration colors complete in both application themes', () => {
    const palette = ['surface', 'terminal-tint', 'chat-tint', 'outline', 'dot', 'accent'];
    const lightTokens = tokens.split("[data-theme='dark']")[0];
    const darkTokens = tokens.split("[data-theme='dark']")[1];
    const lightVariables = variables.split("[data-theme='dark'] {")[0];
    const darkVariables = variables.split("[data-theme='dark'] {")[1]?.split('}')[0];

    for (const name of palette) {
      expect(css).toContain(`var(--empty-illustration-${name})`);
      expect(lightTokens).toContain(`--ds-empty-illustration-${name}:`);
      expect(darkTokens).toContain(`--ds-empty-illustration-${name}:`);
      expect(lightVariables).toContain(
        `--empty-illustration-${name}: var(--ds-empty-illustration-${name})`
      );
      expect(darkVariables).toContain(
        `--empty-illustration-${name}: var(--ds-empty-illustration-${name})`
      );
    }
    // 显式应用主题优先；终端自选配色和系统偏好都不能覆盖这组插画。
    expect(css).not.toMatch(/prefers-color-scheme|var\(--term|var\(--ds-/u);
    expect(css).toContain('color: var(--text-primary)');
    expect(css).toContain('color: var(--text-secondary)');
  });
});
