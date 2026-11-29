import { resolve } from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

// Release Please、Dependabot、merge queue 与 GitHub Revert 按钮生成的分支由工具命名，
// 不参与本约定。
const AUTOMATION_BRANCH_PREFIXES = [
  'release-please--',
  'dependabot/',
  'gh-readonly-queue/',
  'revert-',
];

// feat/fix/refactor/perf/test 承载 docs/development.md 第 5.1 节要求 Issue 先行的变更，
// 因此 Issue 编号必填；docs/style/build/ci/chore/revert 覆盖无 Issue 的小改动，编号可选。
// slug 只允许小写字母、数字、连字符和点号，保持跨平台文件系统与 CI 日志的稳定性。
const ISSUE_FIRST_BRANCH_PATTERN =
  /^(?:feat|fix|refactor|perf|test)\/(?<issueNumber>\d+)-(?<slug>[a-z0-9][a-z0-9.-]*)$/;
const SMALL_CHANGE_BRANCH_PATTERN =
  /^(?:docs|style|build|ci|chore|revert)\/(?:(?<issueNumber>\d+)-)?(?<slug>[a-z0-9][a-z0-9.-]*)$/;

// Squash merge 后 main 历史依赖分支名对应关系追溯评审上下文，格式错误必须阻断合并。
export const validatePullRequestBranchName = (branch) => {
  if (!branch?.trim()) {
    return 'Pull request branch name is required.';
  }

  const normalized = branch.trim();

  if (AUTOMATION_BRANCH_PREFIXES.some((prefix) => normalized.startsWith(prefix))) {
    return null;
  }

  if (ISSUE_FIRST_BRANCH_PATTERN.test(normalized) || SMALL_CHANGE_BRANCH_PATTERN.test(normalized)) {
    return null;
  }

  // 错误信息直接给出可执行的修正方向，供 Agent 与贡献者自行纠正。
  return (
    `Branch "${normalized}" must use "{type}/{issue-number}-{slug}", e.g. fix/124-release-pr-state. ` +
    'feat/fix/refactor/perf/test require the issue number; ' +
    'docs/style/build/ci/chore/revert may omit it for small no-issue changes.'
  );
};

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMainModule) {
  const branchArgIndex = process.argv.indexOf('--branch');
  const branch = branchArgIndex >= 0 ? process.argv[branchArgIndex + 1] : process.env.PR_HEAD_REF;
  const error = validatePullRequestBranchName(branch);

  if (error) {
    process.stderr.write(`${error}\n`);
    process.exitCode = 1;
  }
}
