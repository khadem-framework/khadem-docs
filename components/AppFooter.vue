<template>
  <footer class="bg-gray-50 border-t border-gray-200 dark:bg-gray-900 dark:border-gray-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="md:flex md:items-center md:justify-between">
        <div class="flex justify-center md:justify-start space-x-6 md:order-2">
          <!-- GitHub -->
          <a href="https://github.com/khedrmahmoud/khadem" target="_blank"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
            <span class="sr-only">GitHub</span>
            <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clip-rule="evenodd" />
            </svg>
          </a>

          <!-- LinkedIn -->
          <a href="https://www.linkedin.com/company/khadem/" target="_blank" rel="noopener noreferrer"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
            <span class="sr-only">LinkedIn</span>
            <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.369-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 11.001-4.127 2.063 2.063 0 01-.001 4.127zM7.114 20.452H3.558V9h3.556v11.452z" />
            </svg>
          </a>

          <!-- pub.dev -->
          <a href="https://pub.dev/packages/khadem" target="_blank" rel="noopener noreferrer"
            class="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
            <span class="sr-only">pub.dev</span>
            <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"
              aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M21 8.25 12 3 3 8.25m18 0V15.75L12 21m9-12.75L12 13.5M3 8.25 12 13.5m0 0V21" />
            </svg>
          </a>
        </div>

        <div class="mt-8 md:mt-0 md:order-1">
          <div class="flex items-center justify-center md:justify-start">
            <AppLogo :animated="false" containerSize="w-6 h-6" :withWrapper="false" class="text-gray-400 mr-2" />
            <p class="text-center text-sm text-gray-500 dark:text-gray-400">
              &copy; {{ new Date().getFullYear() }} Khadem Framework.
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>