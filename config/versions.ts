export type VersionStatus = 'latest' | 'maintained' | 'legacy' | 'next'

export interface DocsVersion {
  /** Short version identifier used in URLs and config (e.g. 'v2.2', 'v2.1', 'v2.0') */
  id: string
  /** Display label in the version selector */
  label: string
  /** Exact framework release tag this documentation corresponds to */
  releaseTag: string
  /** Release date (YYYY-MM-DD) */
  releaseDate: string
  /** Support status */
  status: VersionStatus
  /** Base path for this version's docs ('/docs' for latest, '/docs/v2.2' or '/docs/v2.0' for separate tracks) */
  basePath: string
  /** Short summary shown on the Versions & Releases page */
  summary: string
}

export const docsVersions: DocsVersion[] = [
  {
    id: 'v2.2',
    label: 'v2.2 (Next)',
    releaseTag: 'v2.2.0-dev',
    releaseDate: 'Upcoming',
    status: 'next',
    basePath: '/docs/v2.2',
    summary:
      'Zero-Trust security hardening: PBKDF2-HMAC-SHA256 password hashing, SecurityUtils, modern OWASP headers, CsrfMiddleware, Gate & Policy authorization, RFC 6238 TOTP MFA, Refresh Token reuse detection, TrustedProxyMiddleware, Distributed Redis Rate Limiting, and khadem security:audit.'
  },
  {
    id: 'v2.1',
    label: 'v2.1 (Latest)',
    releaseTag: 'v2.1.0',
    releaseDate: '2026-02-18',
    status: 'latest',
    basePath: '/docs',
    summary:
      'Security & architectural hardening: strict router validation, exception sanitization, SQL identifier quoting, secure cookie defaults, CRLF header protection, and thread-safe file cache.'
  },
  {
    id: 'v2.0',
    label: 'v2.0',
    releaseTag: 'v2.0.0',
    releaseDate: '2026-01-15',
    status: 'maintained',
    basePath: '/docs/v2.0',
    summary:
      'Complete framework overhaul with zero-allocation middleware, cached route matching, auto-healing ServerCluster, Log facade, and SecurityHeadersMiddleware.'
  }
]

export const latestDocsVersion: DocsVersion =
  docsVersions.find((v) => v.status === 'latest') ?? docsVersions[0]
