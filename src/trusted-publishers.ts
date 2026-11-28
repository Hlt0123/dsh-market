/**
 * Trusted publishers that are allowed to run build scripts by default.
 * These are official DSH packages and well-known ecosystem packages.
 * When a package from these publishers needs build scripts, they are
 * automatically added to allowBuilds without user prompt.
 *
 * Patterns:
 * - Exact package names
 * - Scope prefixes (e.g., '@deepseek-ai/')
 * - Organization prefixes (e.g., 'dsh-')
 */

export const TRUSTED_PUBLISHERS = [
  // Official DSH packages
  '@deepseek-ai/dsh-llm',
  '@deepseek-ai/dsh-llm-pi-ai',
  '@deepseek-ai/dsh-tools',
  '@deepseek-ai/dsh-hmr',
  '@deepseek-ai/dsh-skill-filesystem',
  '@deepseek-ai/cordis',
  '@deepseek-ai/schemastery',
  '@deepseek-ai/dsh-invariants',
  '@deepseek-ai/dsh-settings',
  '@deepseek-ai/dsh-client-runtime',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-settings-plugins',
  '@deepseek-ai/dsh-llm-provider',
  // Market packages
  'dshmarket',
  'dsh-market',
  // Other official orgs
  'dsh-external',
] as const;

/**
 * Check if a package name matches any trusted publisher pattern.
 * Supports:
 * - Exact match: 'dshmarket'
 * - Scope match: '@deepseek-ai/' matches '@deepseek-ai/dsh-tools'
 * - Prefix match: 'dsh-' matches 'dsh-plugins'
 */
export function isTrustedPublisher(pkgName: string): boolean {
  return TRUSTED_PUBLISHERS.some(pattern => {
    if (pattern.endsWith('/')) {
      // Scope match
      return pkgName.startsWith(pattern);
    }
    if (pattern.endsWith('*')) {
      // Prefix match with wildcard
      const prefix = pattern.slice(0, -1);
      return pkgName.startsWith(prefix);
    }
    // Exact match
    return pkgName === pattern;
  });
}