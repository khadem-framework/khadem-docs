export const siteConfig = {
  name: 'Khadem',
  description: 'The Dart Backend Framework',
  url: 'https://khadem.dev',
  ogImage: 'https://khadem.dev/og-image.png',

  social: {
    github: 'https://github.com/khedrmahmoud/khadem',
    discord: 'https://discord.gg/XdbryzNJt9',
    twitter: 'https://x.com/KhademFramework',
    linkedin: 'https://linkedin.com/company/khadem-framework',
    youtube: 'https://youtube.com/@khadem-framework'
  },

  navigation: [
    { key: 'nav.home', path: '/' },
    { key: 'nav.docs', path: '/docs' },
    { key: 'nav.showcase', path: '/showcase' },
    { key: 'nav.community', path: '/community' },
    { key: 'nav.blog', path: '/blog' }
  ],

  docs: {
    sections: [
      {
        title: 'Getting Started',
        items: [
          { title: 'Installation', path: '/docs/getting-started/installation' },
          { title: 'Migration Guide', path: '/docs/getting-started/migration-guide' },
          { title: 'Creating a Project', path: '/docs/getting-started/creating-project' },
          { title: 'Folder Structure', path: '/docs/getting-started/folder-structure' },
          { title: 'Configuration', path: '/docs/getting-started/configuration' }
        ]
      },
      {
        title: 'Framework',
        items: [
          { title: 'Architecture', path: '/docs/framework/architecture' },
          { title: 'Application Lifecycle', path: '/docs/framework/lifecycle' },
          { title: 'Contracts & Facades', path: '/docs/framework/contracts-facades' },
          { title: 'Modules', path: '/docs/framework/modules' }
        ]
      },
      {
        title: 'Core Concepts',
        items: [
          { title: 'Container', path: '/docs/core-concepts/container' },
          { title: 'Routing', path: '/docs/core-concepts/routing' },
          { title: 'Response System', path: '/docs/core-concepts/response' },
          { title: 'Middleware', path: '/docs/core-concepts/middleware' },
          { title: 'Validation', path: '/docs/core-concepts/validation' },
          { title: 'Service Providers', path: '/docs/core-concepts/service-providers' }
        ]
      },
      {
        title: 'Database & ORM',
        items: [
          { title: 'Database Setup', path: '/docs/database-models/database' },
          { title: 'Query Builder', path: '/docs/database-models/queries' },
          { title: 'Models', path: '/docs/database-models/models' },
          { title: 'Relationships', path: '/docs/database-models/relationships' },
          { title: 'Migrations', path: '/docs/database-models/migrations' },
          { title: 'ORM Advanced Features', path: '/docs/database-models/orm' }
        ]
      },
      {
        title: 'Authentication & Security',
        items: [
          { title: 'Authentication', path: '/docs/auth-security/auth' },
          { title: 'Guards', path: '/docs/auth-security/guards' },
          { title: 'Auth Middleware', path: '/docs/auth-security/middleware' },
          { title: 'Token Management', path: '/docs/auth-security/tokens' },
          { title: 'Security', path: '/docs/auth-security/security' }
        ]
      },
      {
        title: 'Advanced Features',
        items: [
          { title: 'Events & Listeners', path: '/docs/advanced-features/events' },
          { title: 'Queue System', path: '/docs/advanced-features/queue' },
          { title: 'Caching', path: '/docs/advanced-features/cache' },
          { title: 'Storage', path: '/docs/advanced-features/storage' },
          { title: 'WebSockets', path: '/docs/advanced-features/websockets' },
          { title: 'Localization', path: '/docs/advanced-features/localization' },
          { title: 'Exceptions', path: '/docs/advanced-features/exceptions' },
          { title: 'Task Scheduling', path: '/docs/advanced-features/scheduler' }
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
          { title: 'Overview', path: '/docs/mail' },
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
          { title: 'Observability', path: '/docs/deployment/observability' },
          { title: 'Monitoring', path: '/docs/deployment/monitoring' }
        ]
      }
    ]
  },

  features: [
    {
      title: 'Lightning Fast',
      description: 'JIT compilation and optimized architecture deliver exceptional performance for your applications.',
      icon: '⚡'
    },
    {
      title: 'Modular Architecture',
      description: 'Clean separation of concerns with a powerful service container and dependency injection system.',
      icon: '🧩'
    },
    {
      title: 'Developer-Friendly CLI',
      description: 'Intuitive command-line tools for project scaffolding, migrations, and deployment automation.',
      icon: '🛠️'
    },
    {
      title: 'Docker Ready',
      description: 'Built-in Docker support with optimized containers for seamless deployment and scaling.',
      icon: '🐳'
    },
    {
      title: 'Type Safe',
      description: 'Full type safety with Dart\'s sound null safety and static analysis.',
      icon: '🔒'
    },
    {
      title: 'Laravel Inspired',
      description: 'Familiar patterns and conventions inspired by Laravel, but built for Dart.',
      icon: '🎯'
    }
  ],

  testimonials: [
    {
      name: 'Ahmed Hassan',
      role: 'Senior Backend Developer',
      company: 'TechCorp',
      content: 'Khadem has transformed how we build backend services. The performance and developer experience are outstanding.',
      avatar: '/avatars/ahmed.jpg'
    },
    {
      name: 'Sarah Johnson',
      role: 'Full Stack Developer',
      company: 'StartupXYZ',
      content: 'The CLI tools and modular architecture make development so much faster. Highly recommended!',
      avatar: '/avatars/sarah.jpg'
    },
    {
      name: 'Mohamed Ali',
      role: 'CTO',
      company: 'InnovateTech',
      content: 'Khadem\'s type safety and performance have helped us scale our application significantly.',
      avatar: '/avatars/mohamed.jpg'
    }
  ]
}
