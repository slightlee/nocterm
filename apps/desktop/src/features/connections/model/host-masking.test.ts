import { describe, expect, it } from 'vitest';

import { formatEndpoint, maskHost } from './host-masking';

describe('host masking', () => {
  it('keeps the first and last octets of an IPv4 address', () => {
    expect(maskHost('47.94.133.156')).toBe('47.*.*.156');
    expect(maskHost('10.0.1.37')).toBe('10.*.*.37');
    expect(maskHost('172.16.8.9')).toBe('172.*.*.9');
  });

  it('keeps the first group of an IPv6 address', () => {
    expect(maskHost('2408:8155:0000:0000:0000:0000:0000:0001')).toBe('2408:*');
    expect(maskHost('::1')).toBe(':*');
  });

  it('hides domain prefixes beyond the organizational domain', () => {
    expect(maskHost('de-fra03.tryaltare.ai')).toBe('*.tryaltare.ai');
    expect(maskHost('mail.google.com')).toBe('*.google.com');
    expect(maskHost('a.b.c.example.com')).toBe('*.example.com');
  });

  it('keeps two-label domains readable without inventing a subdomain', () => {
    expect(maskHost('example.com')).toBe('example.com');
    expect(maskHost('bohrium.com')).toBe('bohrium.com');
  });

  it('fully hides single-label hostnames', () => {
    expect(maskHost('myserver')).toBe('***');
    expect(maskHost('localhost')).toBe('***');
  });

  it('trims surrounding whitespace but keeps inner text intact', () => {
    expect(maskHost('  10.0.1.37  ')).toBe('10.*.*.37');
    expect(maskHost('')).toBe('');
  });

  it('formats endpoints consistently for list rows and tooltips', () => {
    expect(formatEndpoint('root', '47.94.133.156', 22, false)).toBe('root@47.94.133.156:22');
    expect(formatEndpoint('root', '47.94.133.156', 22, true)).toBe('root@47.*.*.156:22');
    expect(formatEndpoint('deploy', 'de-fra03.tryaltare.ai', 25896, true)).toBe(
      'deploy@*.tryaltare.ai:25896'
    );
  });
});
