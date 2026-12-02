/**
 * 隐私模式的地址脱敏规则：只作用于显示层，搜索、复制地址和真实连接不受影响。
 *
 * 脱敏目标是"防截屏/防投屏泄露完整地址，同时保留足够辨识度"：
 * - IPv4 保留首段与末段、打码中间两段（同银行卡号惯例）：`47.94.133.156` → `47.*.*.156`
 * - IPv6 保留第一组，隐藏其余：`2408:8155::1` → `2408:*`
 * - 域名保留末两级（组织域），多级时以 `*.` 隐藏前缀：`de-fra03.tryaltare.ai` → `*.tryaltare.ai`
 * - 单标签主机名（无点无冒号）无法局部打码，整体隐藏为 `***`
 */

const MASK = '*';
const FULL_MASK = '***';

/** 对单个 host 施加脱敏；输入原样返回给非隐私模式调用方，不做任何改写。 */
export function maskHost(host: string): string {
  const trimmed = host.trim();
  if (!trimmed) return trimmed;

  // IPv6：按冒号分组，保留首组即可区分网络归属。
  if (trimmed.includes(':')) {
    const [firstGroup] = trimmed.split(':');
    return `${firstGroup}:${MASK}`;
  }

  const labels = trimmed.split('.');
  if (labels.length === 1) return FULL_MASK;

  // 形如 a.b.c 的 IPv4：保留首段与末段（末段是区分同网段机器的关键），打码中间两段。
  if (labels.length === 4 && labels.every((label) => /^\d+$/.test(label))) {
    return `${labels[0]}.${MASK}.${MASK}.${labels[3]}`;
  }

  // 域名：末两级是可辨识的组织域；三级及以上把前缀整体隐藏。
  if (labels.length > 2) {
    return `${MASK}.${labels.slice(-2).join('.')}`;
  }
  return trimmed;
}

/** 拼接列表与 tooltip 共用的 endpoint 文案，保证两处脱敏行为一致。 */
export function formatEndpoint(username: string, host: string, port: number, privacy: boolean) {
  const shownHost = privacy ? maskHost(host) : host;
  return `${username}@${shownHost}:${port}`;
}
