import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { validatePullRequestBranchName } from './check-pr-branch-name.mjs';

describe('pull request branch name', () => {
  it('accepts issue-numbered branches for issue-first change types', () => {
    assert.equal(validatePullRequestBranchName('fix/124-release-pr-state'), null);
    assert.equal(validatePullRequestBranchName('feat/139-provider-native-session-recovery'), null);
    assert.equal(validatePullRequestBranchName('refactor/95-sqlite-repo-boundaries'), null);
    assert.equal(validatePullRequestBranchName('test/80-stabilize-sftp-timeout-test'), null);
  });

  it('accepts small-change branches with or without issue numbers', () => {
    assert.equal(validatePullRequestBranchName('docs/89-pr-body-line-width'), null);
    assert.equal(validatePullRequestBranchName('ci/bump-macos-runner'), null);
    assert.equal(validatePullRequestBranchName('style/ui-optimization'), null);
    assert.equal(validatePullRequestBranchName('chore/prepare-0.3.0-beta.1'), null);
  });

  it('passes through automation branches', () => {
    assert.equal(
      validatePullRequestBranchName('release-please--branches--main--components--nocterm'),
      null
    );
    assert.equal(validatePullRequestBranchName('dependabot/npm_and_yarn/vite-7.2.7'), null);
    assert.equal(validatePullRequestBranchName('gh-readonly-queue/main/pr-137-abcdef'), null);
    assert.equal(validatePullRequestBranchName('revert-140-feat-persist-and-restore'), null);
  });

  it('rejects missing issue numbers for issue-first change types', () => {
    assert.match(validatePullRequestBranchName('feat/ai-model-selection'), /issue-number/);
    assert.match(validatePullRequestBranchName('fix/bug-fixes'), /issue-number/);
    assert.match(validatePullRequestBranchName('fix/windows-uninstaller-icon'), /issue-number/);
  });

  it('rejects unknown types and malformed slugs', () => {
    assert.match(validatePullRequestBranchName('feature/add-native-menus'), /must use/);
    assert.match(validatePullRequestBranchName('fix/ABC-Example'), /must use/);
    assert.match(validatePullRequestBranchName('fix/124'), /must use/);
    assert.match(validatePullRequestBranchName('fix'), /must use/);
  });

  it('rejects missing branch names', () => {
    assert.match(validatePullRequestBranchName(''), /required/);
    assert.match(validatePullRequestBranchName(undefined), /required/);
  });
});
