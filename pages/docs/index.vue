<template>
  <div class="space-y-12">
    <!-- Hero Section -->
    <header
      class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 to-slate-900 px-8 py-12 shadow-2xl sm:px-12 lg:py-16">
      <div class="relative z-10 max-w-3xl">
        <div
          class="inline-flex items-center rounded-full bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-300 ring-1 ring-inset ring-primary-500/20 mb-6">
          <span class="mr-2">🔭</span> Khadem v2.4 &mdash; Observability, Testing &amp; Developer Experience
        </div>
        <h1 class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
          The Dart Backend <br class="hidden sm:block" />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-sky-300">Framework</span>
        </h1>
        <p class="text-lg text-slate-300 sm:text-xl leading-relaxed max-w-2xl">
          Build robust, scalable, and high-performance server-side applications with Dart.
          Khadem brings an elegant structure, powerful ORM, and modern tooling to your backend workflow.
        </p>

        <div class="mt-8 flex flex-wrap gap-4">
          <NuxtLink to="/docs/getting-started/installation"
            class="inline-flex items-center justify-center rounded-lg bg-primary-600 px-6 py-3 text-base font-semibold !text-white shadow-sm hover:bg-primary-500 hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-all no-underline">
            Get Started
            <svg class="ml-2 -mr-1 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </NuxtLink>
          <a href="https://github.com/khedrmahmoud/khadem" target="_blank"
            class="inline-flex items-center justify-center rounded-lg bg-white/10 px-6 py-3 text-base font-semibold !text-white hover:!text-white backdrop-blur-sm hover:bg-white/20 transition-all no-underline">
            <svg class="mr-2.5 h-5 w-5 fill-current" viewBox="0 0 24 24">
              <path fill-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clip-rule="evenodd" />
            </svg>
            Star on GitHub
          </a>
        </div>
      </div>

      <!-- Decorative Background Pattern -->
      <div
        class="absolute inset-0 bg-grid-slate-800/[0.1] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]">
      </div>
    </header>

    <!-- Key Features Grid -->
    <section>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div v-for="feature in features" :key="feature.title"
          class="group relative rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
          <div
            :class="`inline-flex h-10 w-10 items-center justify-center rounded-lg ${feature.bgClass} ${feature.textClass} mb-4`">
            <component :is="feature.icon" class="h-6 w-6" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{{ feature.title }}</h3>
          <p class="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- Quick Start -->
    <section class="scroll-mt-20" id="quick-start">
      <h2 class="text-xl font-bold text-white mb-4">Quick Start</h2>
      <CodeBlock :code="quickStartCode" language="bash" class="!my-0 !shadow-none !bg-transparent !border-0" />
    </section>

    <!-- Documentation Sections -->
    <section class="space-y-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Explore the Documentation</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
        <NuxtLink v-for="section in sectionCards" :key="section.title" :to="localePath(section.first)"
          class="group flex flex-col justify-between rounded-xl border border-gray-200 bg-gray-50/50 p-6 transition-all hover:bg-white hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 dark:border-gray-800 dark:bg-gray-900/50 dark:hover:bg-gray-800">
          <div>
            <h3
              class="text-base font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {{ section.title }}
            </h3>
            <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{{ section.description }}</p>
          </div>
          <div
            class="mt-4 flex items-center text-xs font-medium text-gray-500 group-hover:text-primary-600 dark:text-gray-400 dark:group-hover:text-primary-400">
            {{ section.count }} pages
            <svg class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  RocketLaunchIcon,
  CubeTransparentIcon,
  ServerStackIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  CommandLineIcon
} from '@heroicons/vue/24/outline'

const localePath = useLocalePath()

const quickStartCode = `
# Activate the Khadem CLI
dart pub global activate khadem

# Create a new project
khadem new --name=my_app

# Enter the directory
cd my_app

# Install dependencies
dart pub get

# Start the development server
khadem serve
`

const features = [
  {
    title: 'Modular Architecture',
    description: 'Built on a powerful service container with true dependency injection and modular design principles.',
    icon: CubeTransparentIcon,
    bgClass: 'bg-blue-50 dark:bg-blue-900/20',
    textClass: 'text-blue-600 dark:text-blue-400'
  },
  {
    title: 'High Performance',
    description: 'Leveraging Dart\'s speed and safety. Async-first design capable of handling high concurrency.',
    icon: CpuChipIcon,
    bgClass: 'bg-purple-50 dark:bg-purple-900/20',
    textClass: 'text-purple-600 dark:text-purple-400'
  },
  {
    title: 'Robust ORM',
    description: 'Eloquent-style ORM with migrations, relationships, and query building.',
    icon: ServerStackIcon,
    bgClass: 'bg-green-50 dark:bg-green-900/20',
    textClass: 'text-green-600 dark:text-green-400'
  },
  {
    title: 'Security First',
    description: 'Built-in protection against SQL injection, complete with CORS support. Authentication and robust request validation out of the box.',
    icon: ShieldCheckIcon,
    bgClass: 'bg-red-50 dark:bg-red-900/20',
    textClass: 'text-red-600 dark:text-red-400'
  },
  {
    title: 'Developer Experience',
    description: 'First-class CLI, hot reload, VS Code extension, and extensive documentation to keep you productive.',
    icon: CommandLineIcon,
    bgClass: 'bg-amber-50 dark:bg-amber-900/20',
    textClass: 'text-amber-600 dark:text-amber-400'
  },
  {
    title: 'Production Ready',
    description: 'Deployment guides for Docker, Linux, and Cloud platforms. Logging, caching, and task scheduling included.',
    icon: RocketLaunchIcon,
    bgClass: 'bg-cyan-50 dark:bg-cyan-900/20',
    textClass: 'text-cyan-600 dark:text-cyan-400'
  }
]

const sectionCards = [
  {
    title: "Getting Started",
    description: "Installation, configuration, project structure, and migration guides.",
    count: 6,
    first: "/docs/getting-started/installation"
  },
  {
    title: "Framework",
    description: "Architecture, lifecycle, and service providers.",
    count: 3,
    first: "/docs/framework/architecture"
  },
  {
    title: "Core Concepts",
    description: "Routing, middleware, requests, validation, and OpenAPI 3.1 DTOs.",
    count: 8,
    first: "/docs/core-concepts/routing"
  },
  {
    title: "Database & ORM",
    description: "PostgreSQL/MySQL/SQLite, pooling, models, migrations, and smart seeding.",
    count: 8,
    first: "/docs/database-models/database"
  },
  {
    title: "Authentication & Security",
    description: "Guards, PBKDF2, Gate & Policy authorization, TOTP MFA, CSRF, trusted proxies, and rate limiting.",
    count: 8,
    first: "/docs/auth-security/auth"
  },
  {
    title: "Advanced Features",
    description: "Queues, caching, events, websockets, and storage.",
    count: 9,
    first: "/docs/advanced-features/cache"
  },
  {
    title: "Mail",
    description: "Configuration, drivers, sending emails, and troubleshooting.",
    count: 5,
    first: "/docs/mail"
  },
  {
    title: "Testing",
    description: "Portless TestClient, assertions, and automatic DB transaction rollback.",
    count: 3,
    first: "/docs/testing/getting-started"
  },
  {
    title: "Deployment & Tools",
    description: "Production builds, OTLP observability, Prometheus/health probes, CLI doctor, and logging.",
    count: 5,
    first: "/docs/deployment/production"
  }
]

definePageMeta({
  layout: 'docs'
})
</script>
