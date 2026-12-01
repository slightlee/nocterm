import styles from './WorkspaceEmptyState.module.css';

interface WorkspaceEmptyStateProps {
  className?: string;
  illustration: 'terminal' | 'ai';
  title: string;
  description: string;
}

/** 两个工作区共用图文层级；插画保留设计稿路径，配色只消费应用主题语义变量。 */
export function WorkspaceEmptyState({
  className,
  illustration,
  title,
  description,
}: WorkspaceEmptyStateProps) {
  return (
    <div className={`${styles.state}${className ? ` ${className}` : ''}`}>
      {/* 标题与说明已表达空态含义，装饰 SVG 不重复朗读，也不进入键盘焦点序列。 */}
      <svg
        aria-hidden="true"
        className={styles.illustration}
        fill="none"
        focusable="false"
        viewBox="0 0 96 96"
      >
        {illustration === 'terminal' ? (
          <>
            <rect className={styles.terminalTint} x="8" y="18" width="80" height="60" rx="8" />
            <path
              className={styles.surface}
              d="M16 18H80A8 8 0 0 1 88 26V34H8V26A8 8 0 0 1 16 18Z"
            />
            <rect
              className={styles.outline}
              x="8"
              y="18"
              width="80"
              height="60"
              rx="8"
              strokeWidth="1.5"
            />
            <path className={styles.outline} d="M8 34H88" strokeWidth="1.5" />
            <g className={styles.dot}>
              <circle cx="17" cy="26" r="2" />
              <circle cx="24" cy="26" r="2" />
              <circle cx="31" cy="26" r="2" />
            </g>
            <path
              className={styles.accent}
              d="M21 44L29 52L21 60M36 60H47"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              className={styles.chatTint}
              d="M51 39H82A8 8 0 0 1 90 47V65A8 8 0 0 1 82 73H81V81L70 73H51A8 8 0 0 1 43 65V47A8 8 0 0 1 51 39Z"
            />
            <g className={styles.dot}>
              <circle cx="61" cy="56" r="2.2" />
              <circle cx="70" cy="56" r="2.2" />
              <circle cx="79" cy="56" r="2.2" />
            </g>
            <path
              className={`${styles.surface} ${styles.outline}`}
              d="M14 15H52A8 8 0 0 1 60 23V45A8 8 0 0 1 52 53H28L17 63V53H14A8 8 0 0 1 6 45V23A8 8 0 0 1 14 15Z"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              className={styles.accent}
              d="M20 26L28 34L20 42M35 42H45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </svg>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
