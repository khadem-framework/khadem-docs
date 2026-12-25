export type DocsNavItem = {
  title: string
  path: string
  /** Optional list of version IDs where this page is available (defaults to all versions). */
  versions?: string[]
}

export type DocsNavSection = {
  title: string
  items: DocsNavItem[]
}

export const docsNavigation: DocsNavSection[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Introduction', path: '/docs/' },
      { title: 'Installation', path: '/docs/getting-started/installation' },
      { title: 'Creating a Project', path: '/docs/getting-started/creating-project' },
      { title: 'Folder Structure', path: '/docs/getting-started/folder-structure' },
      { title: 'Configuration', path: '/docs/getting-started/configuration' },
      { title: 'Migration Guide', path: '/docs/getting-started/migration-guide', versions: ['v2.2', 'v2.3', 'v2.4'] }
    ]
  },
  {
    title: 'Framework',
    items: [
      { title: 'Architecture', path: '/docs/framework/architecture' },
      { title: 'Application Lifecycle', path: '/docs/framework/lifecycle' },
      { title: 'Modules & Packages', path: '/docs/framework/modules' }
    ]
  },
  {
    title: 'Core Concepts',
    items: [
      { title: 'Routing', path: '/docs/core-concepts/routing' },
      { title: 'Requests', path: '/docs/core-concepts/request' },
      { title: 'Response System', path: '/docs/core-concepts/response' },
      { title: 'Middleware', path: '/docs/core-concepts/middleware' },
      { title: 'Validation', path: '/docs/core-concepts/validation' },
      { title: 'Typed APIs & OpenAPI 3.1', path: '/docs/core-concepts/openapi', versions: ['v2.3', 'v2.4'] },
      { title: 'Service Container', path: '/docs/core-concepts/container' },
      { title: 'Service Providers', path: '/docs/core-concepts/service-providers' }
    ]
  },
  {
    title: 'Database & ORM',
    items: [
      { title: 'Database Setup', path: '/docs/database-models/database' },
      { title: 'Query Builder', path: '/docs/database-models/queries' },
      { title: 'ORM Overview', path: '/docs/database-models/orm' },
      { title: 'Models', path: '/docs/database-models/models' },
      { title: 'Relationships', path: '/docs/database-models/relationships' },
      { title: 'Eager Loading', path: '/docs/database-models/eager-loading' },
      { title: 'Migrations', path: '/docs/database-models/migrations' },
      { title: 'Smart Seeding', path: '/docs/database-models/seeding', versions: ['v2.3', 'v2.4'] }
    ]
  },
  {
    title: 'Authentication & Security',
    items: [
      { title: 'Authentication Overview', path: '/docs/auth-security/auth' },
      { title: 'Guards', path: '/docs/auth-security/guards' },
      { title: 'Auth Middleware', path: '/docs/auth-security/middleware' },
      { title: 'Token Management', path: '/docs/auth-security/tokens' },
      { title: 'Authorization (Gate & Policy)', path: '/docs/auth-security/authorization', versions: ['v2.2', 'v2.3', 'v2.4'] },
      { title: 'MFA (TOTP) & Recovery', path: '/docs/auth-security/mfa', versions: ['v2.2', 'v2.3', 'v2.4'] },
      { title: 'Rate Limiting & Proxies', path: '/docs/auth-security/rate-limiting', versions: ['v2.2', 'v2.3', 'v2.4'] },
      { title: 'Security Hardening', path: '/docs/auth-security/security' }
    ]
  },
  {
    title: 'Advanced Features',
    items: [
      { title: 'Caching', path: '/docs/advanced-features/cache' },
      { title: 'Configuration Patterns', path: '/docs/advanced-features/configuration' },
      { title: 'Events & Listeners', path: '/docs/advanced-features/events' },
      { title: 'Queue System', path: '/docs/advanced-features/queue' },
      { title: 'Task Scheduling', path: '/docs/advanced-features/scheduler' },
      { title: 'Localization', path: '/docs/advanced-features/localization' },
      { title: 'Storage', path: '/docs/advanced-features/storage' },
      { title: 'WebSockets', path: '/docs/advanced-features/websockets' },
      { title: 'Exception Handling', path: '/docs/advanced-features/exceptions' }
    ]
  },
  {
    title: 'Testing',
    items: [
      { title: 'Getting Started', path: '/docs/testing/getting-started' },
      { title: 'HTTP Tests', path: '/docs/testing/http-tests' },
      { title: 'Database Tests', path: '/docs/testing/database-tests' }
    ]
  },
  {
    title: 'Mail',
    items: [
      { title: 'Mail Overview', path: '/docs/mail' },
      { title: 'Configuration', path: '/docs/mail/configuration' },
      { title: 'Sending Mail', path: '/docs/mail/sending' },
      { title: 'Drivers', path: '/docs/mail/drivers' },
      { title: 'Troubleshooting', path: '/docs/mail/troubleshooting' }
    ]
  },
  {
    title: 'Developer Tools',
    items: [
      { title: 'CLI', path: '/docs/dev-tools/cli' },
      { title: 'Logging', path: '/docs/dev-tools/logging' }
    ]
  },
  {
    title: 'Deployment',
    items: [
      { title: 'Production', path: '/docs/deployment/production' },
      { title: 'Observability & Telemetry', path: '/docs/deployment/observability', versions: ['v2.4'] },
      { title: 'Monitoring', path: '/docs/deployment/monitoring' }
    ]
  }
]

export const getDocsNavigation = (versionId: string): DocsNavSection[] => {
  return docsNavigation
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => !item.versions || item.versions.includes(versionId)
      )
    }))
    .filter((section) => section.items.length > 0)
}

export const allDocsItems = docsNavigation.flatMap((section) => section.items)
