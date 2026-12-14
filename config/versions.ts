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
    id: 'v2.4',
    label: 'v2.4 (Latest)',
    releaseTag: 'v2.4.0',
    releaseDate: '2026-12-14',
    status: 'latest',
    basePath: '/docs',
    summary:
      'OpenTelemetry (OTLP/HTTP) tracing with W3C traceparent, CorrelationContext & structured JSON logs, Prometheus /metrics, Kubernetes /health probes, portless in-memory TestClient & TestResponse harness, DatabaseTestTransaction rollback isolation, hardened s3_storage SigV4 presigning, and khadem doctor diagnostics.'
  },
  {
    id: 'v2.3',
    label: 'v2.3',
    releaseTag: 'v2.3.0',
    releaseDate: '2026-12-03',
    status: 'maintained',
    basePath: '/docs/v2.3',
    summary:
      'First-party PostgreSQL driver, bounded DatabaseConnectionPool with read/write replicas, ORM savepoints/optimistic locking/soft-delete scopes/N+1 detector, dependency-ordered Smart Seeding & FakeData, Typed RequestDto & automatic OpenAPI 3.1/Swagger generation, native TLS/ALPN, CompressionMiddleware, and zero-downtime ServerCluster rolling restarts.'
  },
  {
    id: 'v2.2',
    label: 'v2.2',
    releaseTag: 'v2.2.0',
    releaseDate: '2026-12-03',
    status: 'maintained',
    basePath: '/docs/v2.2',
    summary:
      'Zero-Trust security hardening (PBKDF2-HMAC-SHA256, SecurityUtils, OWASP headers, CsrfMiddleware, Gate & Policy, TOTP MFA, Refresh Token reuse detection, TrustedProxyMiddleware, Distributed Redis Rate Limiting, khadem security:audit), standalone s3_storage package, smart Migrator schema alterations, and reactive isolate queue workers.'
  },
  {
    id: 'v2.1',
    label: 'v2.1',
    releaseTag: 'v2.1.0',
    releaseDate: '2026-02-18',
    status: 'maintained',
    basePath: '/docs/v2.1',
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
