<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Installation</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Get up and running with Khadem in minutes. Follow these steps to prepare your environment and install the CLI.
      </p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      <div class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
        <h3 class="font-semibold text-gray-900 dark:text-white flex items-center mb-4">
          <svg class="w-5 h-5 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Requirements
        </h3>
        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li class="flex items-start">
            <span class="mr-2">•</span>
            Dart SDK 3.10.0 or higher
          </li>
          <li class="flex items-start">
            <span class="mr-2">•</span>
            Git (required for template cloning)
          </li>
          <li class="flex items-start">
            <span class="mr-2">•</span>
            A terminal (PowerShell, Bash, Zsh)
          </li>
        </ul>
      </div>

      <div class="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
        <h3 class="font-semibold text-gray-900 dark:text-white flex items-center mb-4">
          <svg class="w-5 h-5 mr-2 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Recommended Tools
        </h3>
        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li class="flex items-start">
            <span class="mr-2">•</span>
            VS Code with the official Dart extension
          </li>
          <li class="flex items-start">
            <span class="mr-2">•</span>
            <a href="#" class="text-primary-600 hover:underline">Khadem VS Code Extension</a> (Coming soon)
          </li>
          <li class="flex items-start">
            <span class="mr-2">•</span>
            Postman or Insomnia for API testing
          </li>
          <li class="flex items-start">
            <span class="mr-2">•</span>
            Docker (optional, for database services)
          </li>
        </ul>
      </div>
    </div>

    <!-- Step 1 -->
    <section>
      <h2 id="install-cli" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Install the CLI</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The Khadem CLI is distributed as a global Dart package. It allows you to create projects, generate code, and run
        your application.
      </p>

      <CodeBlock :code="installCode" language="bash" />

      <div v-if="os === 'windows'"
        class="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 text-sm">
        <strong>Note for Windows Users:</strong> Ensure that your global Pub cache is in your system PATH. Usually, this
        is <code>C:\Users\%USERNAME%\AppData\Local\Pub\Cache\bin</code>.
      </div>
    </section>

    <!-- Step 2 -->
    <section>
      <h2 id="verify-installation" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Verify Installation
      </h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Once installed, verify the CLI is available by running the base <code>khadem</code> command.
      </p>

      <CodeBlock :code="verifyCode" language="bash" />

      <div class="mt-4">
        <p class="text-gray-600 dark:text-gray-300 mb-2">You should see output similar to:</p>
        <pre class="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm text-gray-700 dark:text-gray-300">Khadem Dart CLI

Usage: khadem &lt;command&gt; [arguments]

Global options:
-h, --help    Print this usage information.

Available commands:
...
</pre>
      </div>
    </section>

    <!-- Step 3 -->
    <section>
      <h2 id="updating" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Updating Khadem</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        To update the CLI to the latest version, simply run the activation command again.
      </p>
      <CodeBlock :code="updateCode" language="bash" />
    </section>

  </div>
</template>

<script setup>
const localePath = useLocalePath()
// Simple OS detection for display purposes (optional enhancement)
const os = ref('unknown')

onMounted(() => {
  if (navigator.appVersion.indexOf("Win") != -1) os.value = 'windows'
})

const installCode = `dart pub global activate khadem`
const verifyCode = `khadem`
const updateCode = `dart pub global activate khadem`

const pagination = [
  { label: 'Next Step', path: '/docs/v2.3/getting-started/creating-project', title: 'Creating a Project' }
]

definePageMeta({
  layout: 'docs'
})
</script>
