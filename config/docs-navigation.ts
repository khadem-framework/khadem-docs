export type DocsNavItem = {
  title: string
  path: string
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
      // { title: 'Migration Guide', path: '/docs/getting-started/migration-guide' }
    ]
  },
  {
    title: 'Framework',
    items: [
      { title: 'Architecture', path: '/docs/framework/architecture' },
      { title: 'Application Lifecycle', path: '/docs/framework/lifecycle' },
      // { title: 'Contracts & Facades', path: '/docs/framework/contracts-facades' },
      // { title: 'Modules', path: '/docs/framework/modules' }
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
      { title: 'Service Container', path: '/docs/core-concepts/container' },
      { title: 'Service Providers', path: '/docs/core-concepts/service-providers' },
      // { title: 'Scheduling Basics', path: '/docs/core-concepts/scheduler' }
    ]
  },
  {
    title: 'Database & ORM',
    items: [
      { title: 'Database Setup', path: '/docs/database-models/database' },
      { title: 'Query Builder', path: '/docs/database-models/queries' },
      { title: 'Models', path: '/docs/database-models/models' },
      { title: 'Relationships', path: '/docs/database-models/relationships' },
      { title: 'Eager Loading', path: '/docs/database-models/eager-loading' },
      { title: 'Migrations', path: '/docs/database-models/migrations' },
      // { title: 'ORM Advanced Features', path: '/docs/database-models/orm' }
    ]
  },
  {
    title: 'Authentication & Security',
    items: [
      { title: 'Authentication Overview', path: '/docs/auth-security/auth' },
      // { title: 'Guards', path: '/docs/auth-security/guards' },
      { title: 'Auth Middleware', path: '/docs/auth-security/middleware' },
      { title: 'Token Management', path: '/docs/auth-security/tokens' },
      // { title: 'Authorization', path: '/docs/auth-security/authorization' },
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
      // { title: 'Validation Deep Dive', path: '/docs/advanced-features/validation' },
      { title: 'Storage', path: '/docs/advanced-features/storage' },
      { title: 'WebSockets', path: '/docs/advanced-features/websockets' },
      { title: 'Exception Handling', path: '/docs/advanced-features/exceptions' }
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
      // { title: 'Docker', path: '/docs/deployment/docker' },
      { title: 'Production', path: '/docs/deployment/production' },
      { title: 'Monitoring', path: '/docs/deployment/monitoring' }
    ]
  }
]

export const allDocsItems = docsNavigation.flatMap(section => section.items)
