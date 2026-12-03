<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Creating a Project
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Generate a new Khadem application using the CLI template and prepare it for local development.
      </p>
    </header>

    <section>
      <h2 id="create" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Create your app</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The <code>khadem new</code> command scaffolds a fresh application by cloning the official template. It sets up
        the directory structure, configures environment values, and prepares the project for dependency installation.
      </p>

      <CodeBlock :code="createProject" language="bash" />

      <div class="mt-4 p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <h3 class="font-semibold text-sm text-gray-900 dark:text-white mb-2">What happens during creation?</h3>
        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li class="flex items-start"><span class="mr-2 text-green-500">✓</span> Clones
            <code>khadem-framework/khadem-template</code> from GitHub.
          </li>
          <li class="flex items-start"><span class="mr-2 text-green-500">✓</span> Generates a secure
            <code>JWT_SECRET</code> in the
            <code>.env</code> file.
          </li>
          <li class="flex items-start"><span class="mr-2 text-green-500">✓</span> Replaces placeholders with your
            project name.</li>
        </ul>
      </div>
    </section>

    <section>
      <h2 id="first-run" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Run the development server
      </h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Start the local development server using the <code>serve</code> command. This command watches your files for
        changes and automatically reloads the application when <code>--watch</code> is enabled.
      </p>

      <CodeBlock :code="runServer" language="bash" />

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div class="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div class="flex items-center mb-3">
            <span
              class="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 mr-3">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span>
            <h3 class="font-semibold text-gray-900 dark:text-white">Hot Reload</h3>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Press <kbd
              class="px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-xs font-mono">r</kbd>
            in the terminal to trigger a hot reload, or <kbd
              class="px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-xs font-mono">f</kbd>
            for a full restart, or <kbd
              class="px-1.5 py-0.5 rounded border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-xs font-mono">q</kbd>
            to quit the server.
          </p>
        </div>

        <div class="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div class="flex items-center mb-3">
            <span
              class="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 mr-3">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </span>
            <h3 class="font-semibold text-gray-900 dark:text-white">Configuration</h3>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Pass <code>--port=8080</code> to customize the server binding. File watching is optional and can be enabled
            with <code>--watch</code>.
          </p>
        </div>
      </div>
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const createProject = `khadem new --name=my_app
cd my_app
dart pub get`

const runServer = `khadem serve
# Or with options
khadem serve --port 8080

# Enable file watching (optional)
khadem serve --watch`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/getting-started/installation', title: 'Installation' },
  { label: 'Next', path: '/docs/v2.1/getting-started/folder-structure', title: 'Folder Structure' }
]

definePageMeta({
  layout: 'docs'
})
</script>
