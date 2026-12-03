<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Folder Structure</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Understand how Khadem organizes your application. The framework follows a "Convention over Configuration"
        approach to keep your codebase clean and predictable.
      </p>
    </header>

    <section>
      <h2 id="overview" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project layout</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Below is the standard directory structure of a freshly created Khadem 2.0 application.
      </p>
      <CodeBlock :code="structure" language="text" />
    </section>

    <section>
      <h2 id="key-directories" class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Key Directories</h2>

      <div class="space-y-6">
        <!-- App -->
        <div class="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div class="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 class="font-bold text-gray-900 dark:text-white font-mono text-lg">lib/app/</h3>
          </div>
          <div class="p-6">
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              This is where the majority of your application logic lives. It is organized by domain responsibilities.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-1">http/</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Contains <code>controllers</code> and
                  <code>services</code>.
                </p>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-1">models/</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Database models (ORM entities).</p>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-1">providers/</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Service providers to bootstrap functionality.</p>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-white mb-1">events/ & listeners/</h4>
                <p class="text-sm text-gray-500 dark:text-gray-400">Event-driven architecture components.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Config (Dart) -->
        <div class="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div class="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 class="font-bold text-gray-900 dark:text-white font-mono text-lg">lib/config/</h3>
          </div>
          <div class="p-6">
            <p class="text-gray-600 dark:text-gray-300">
              Contains the primary application configuration in Dart. These files (<code>app.dart</code>,
              <code>database.dart</code>, etc.) define the structure of your config and read values from the
              environment.
            </p>
          </div>
        </div>

        <!-- Routes -->
        <div class="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div class="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 class="font-bold text-gray-900 dark:text-white font-mono text-lg">lib/routes/</h3>
          </div>
          <div class="p-6">
            <p class="text-gray-600 dark:text-gray-300">
              Defines the entry points for your application.
            </p>
            <ul class="list-disc list-inside mt-2 text-sm text-gray-600 dark:text-gray-400">
              <li><code>web.dart</code>: HTTP API routes (REST, JSON).</li>
              <li><code>socket.dart</code>: WebSocket channels and event handlers.</li>
            </ul>
          </div>
        </div>

        <!-- Runtime Config -->
        <div class="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div class="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 class="font-bold text-gray-900 dark:text-white font-mono text-lg">config/</h3>
          </div>
          <div class="p-6">
            <p class="text-gray-600 dark:text-gray-300">
              Contains JSON-based configuration files (like <code>logging.json</code>) that can be overridden per
              environment (e.g., <code>development/</code>, <code>production/</code>).
            </p>
          </div>
        </div>

        <!-- Database -->
        <div class="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div class="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 class="font-bold text-gray-900 dark:text-white font-mono text-lg">lib/database/</h3>
          </div>
          <div class="p-6">
            <p class="text-gray-600 dark:text-gray-400">
              Contains database <code>migrations</code> and <code>seeders</code>.
            </p>
          </div>
        </div>
      </div>
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const structure = `
config/               # JSON Configuration overrides
  development/
  production/
lang/                 # Localization files
lib/
  app/
    events/           # Domain events
    http/             
      controllers/    # HTTP Request handlers
      services/       # Business logic services
    jobs/             # Queueable jobs
    listeners/        # Event listeners
    models/           # ORM Models
    observers/        # Model observers
    providers/        # Service providers
  bootstrap/          # App startup logic
  config/             # Dart Configuration
  database/
    migrations/       # Database schema migrations
    seeders/          # Data seeders
  routes/
    socket.dart       # WebSocket routes
    web.dart          # HTTP routes
  main.dart           # Application entry point
public/               # Publicly accessible assets
resources/            # Uncompiled assets and views
storage/              # Application generated files
tests/                # Application tests`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/getting-started/creating-project', title: 'Creating a Project' },
  { label: 'Next', path: '/docs/v2.1/getting-started/configuration', title: 'Configuration' }
]

definePageMeta({
  layout: 'docs'
})
</script>
