<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Architecture</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem follows a layered architecture inspired by modern web frameworks, emphasizing separation of concerns and
        dependency injection.
      </p>
    </header>

    <section>
      <h2 id="high-level" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">High-Level Overview</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-6">
        At its core, Khadem runs HTTP and WebSocket servers. It boots the necessary services, processes HTTP requests
        through a middleware pipeline, executes your application logic, and returns a response.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div
            class="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center mb-4 text-2xl font-bold">
            1</div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">The Container</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            The heart of the framework. It manages class dependencies and performs dependency injection, allowing you to
            swap implementations easily.
          </p>
        </div>

        <div class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div
            class="w-12 h-12 rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 flex items-center justify-center mb-4 text-2xl font-bold">
            2</div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">Service Providers</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            The bootstrapping mechanism. Providers register services (like Database, Mail, etc.) into the container and
            configure them before the app starts.
          </p>
        </div>

        <div class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div
            class="w-12 h-12 rounded-lg bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center mb-4 text-2xl font-bold">
            3</div>
          <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">The Kernel</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Defines global middleware, providers, and config registry used during bootstrap. The HTTP server applies
            this middleware stack before routing requests.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h2 id="layers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Application Layers</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Your application code in <code>lib/app/</code> generally follows these layers:
      </p>

      <div class="space-y-4">
        <div class="flex">
          <div class="flex-shrink-0 w-24 font-mono text-sm font-bold text-gray-500 dark:text-gray-400 pt-1">HTTP</div>
          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white">Controllers & Services</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Handle incoming HTTP requests, validate input, and
              return responses. Keep controllers thin and delegate business logic to services.</p>
          </div>
        </div>

        <div class="flex">
          <div class="flex-shrink-0 w-24 font-mono text-sm font-bold text-gray-500 dark:text-gray-400 pt-1">Domain</div>
          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white">Services & Models</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Encapsulate business logic. Models represent data
              entities, while Services orchestrate complex operations.</p>
          </div>
        </div>

        <div class="flex">
          <div class="flex-shrink-0 w-24 font-mono text-sm font-bold text-gray-500 dark:text-gray-400 pt-1">Infra</div>
          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white">Providers & Config</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">Configure how the application connects to external
              systems (Database, Redis, Mail APIs).</p>
          </div>
        </div>
      </div>
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const pagination = [
  { label: 'Previous', path: '/docs/v2.2/getting-started/migration-guide', title: 'Migration Guide' },
  { label: 'Next', path: '/docs/v2.2/framework/lifecycle', title: 'Application Lifecycle' }
]

definePageMeta({
  layout: 'docs'
})
</script>
