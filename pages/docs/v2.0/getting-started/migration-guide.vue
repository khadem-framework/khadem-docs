<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Migration Guide</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Upgrading from Khadem 1.x to 2.0. This guide covers the major breaking changes and required steps to update your
        application.
      </p>
    </header>

    <section>
      <h2 id="overview" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Overview of Changes</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Khadem 2.0 introduces a refined project structure and a more robust configuration system. The goal was to align
        closer with modern Dart ecosystem practices.
      </p>
      <div class="grid grid-cols-1 gap-4 mt-6">
        <div class="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <h3 class="font-bold text-red-800 dark:text-red-300 mb-2">Breaking Changes</h3>
          <ul class="list-disc list-inside space-y-1 text-sm text-red-700 dark:text-red-400">
            <li>Configuration moved from pure JSON to Dart-based <code>lib/config/</code> files.</li>
            <li>Entry point structure changed in <code>lib/bootstrap/</code>.</li>
            <li>Routing definitions are now split into <code>web.dart</code> and <code>socket.dart</code>.</li>
          </ul>
        </div>
      </div>
    </section>

    <section>
      <h2 id="step-by-step" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Step-by-Step Upgrade</h2>

      <div class="space-y-6">
        <div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">1. Update Dependencies</h3>
          <p class="text-gray-600 dark:text-gray-300 mb-2">
            Update your <code>pubspec.yaml</code> to point to the latest version of Khadem.
          </p>
          <CodeBlock :code="pubspecChange" language="yaml" />
        </div>

        <div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">2. Migrate Configuration</h3>
          <p class="text-gray-600 dark:text-gray-300 mb-2">
            Move your JSON configs into the new Dart-based structure in <code>lib/config/</code>.
          </p>
          <ul class="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 mt-2">
            <li>Create <code>lib/config/app.dart</code> and map your `APP_*` env variables.</li>
            <li>Create <code>lib/config/database.dart</code> for DB settings.</li>
          </ul>
        </div>

        <div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">3. Update Entry Point</h3>
          <p class="text-gray-600 dark:text-gray-300 mb-2">
            The <code>bin/server.dart</code> or <code>main.dart</code> has been simplified. Ensure your bootstrap logic
            matches the new kernel interface.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h2 id="verification" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Verification</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Run the following commands to ensure your migration was successful.
      </p>
      <CodeBlock :code="verification" language="bash" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const pubspecChange = `dependencies:
  khadem: ^2.0.0`

const verification = `dart pub get
khadem serve
# Verify no configuration errors appear in output`

const pagination = [
  { label: 'Previous', path: '/docs/v2.0/getting-started/configuration', title: 'Configuration' },
  { label: 'Next', path: '/docs/v2.0/framework/architecture', title: 'Architecture' }
]

definePageMeta({
  layout: 'docs'
})
</script>
