<template>
  <header
    class="sticky top-0 z-40 w-full backdrop-blur-lg flex-none transition-colors duration-500 lg:z-50 lg:border-b lg:border-gray-900/10 dark:border-gray-50/[0.06] bg-white/95 supports-backdrop-blur:bg-white/60 dark:bg-gray-900/75 h-[60px]">
    <div class="max-w-8xl mx-auto h-full">
      <div class="h-full border-b border-gray-900/10 lg:px-8 lg:border-0 dark:border-gray-300/10 px-4">
        <div class="h-full relative flex items-center justify-between">
          <!-- Logo -->
          <NuxtLink :to="localePath('/')"
            class="mr-3 flex-none w-[2.0625rem] overflow-hidden md:w-auto flex items-center gap-2">
            <span class="sr-only">Khadem Home page</span>
            <AppLogo :animated="false" containerSize="w-8 h-8" :withWrapper="false" class="text-primary-500" />
            <span
              class="text-xl font-bold text-gray-900 dark:text-white hidden md:inline-block tracking-tight">Khadem</span>

            <!-- Version Badge / Dropdown -->
            <div class="relative hidden sm:inline-flex items-center ml-2 group">
              <button
                class="flex items-center rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700 ring-1 ring-inset ring-primary-700/10 dark:bg-primary-400/10 dark:text-primary-400 dark:ring-primary-400/20 hover:bg-primary-100 dark:hover:bg-primary-400/20 transition-colors cursor-pointer">
                v2.0.x
                <!-- <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg> -->
              </button>
              <!-- <div
                class="absolute left-0 top-full mt-1 hidden group-hover:block w-32 rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black/5 focus:outline-none">
                <div class="py-1">
                  <a href="#"
                    class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">v2.0.x
                    (Current)</a>
                  <a href="#"
                    class="block px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">v1.x
                    (Legacy)</a>
                </div>
              </div> -->
            </div>
          </NuxtLink>

          <!-- Right Side Actions -->
          <div class="relative flex items-center ml-auto space-x-6">
            <!-- Navigation Links (Desktop) -->
            <nav
              class="hidden lg:flex items-center space-x-6 text-sm leading-6 font-semibold text-gray-700 dark:text-gray-200">
              <NuxtLink :to="localePath('/docs')"
                class="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">Documentation</NuxtLink>
              <a href="https://github.com/khedrmahmoud/khadem" target="_blank"
                class="block text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors">
                <span class="sr-only">GitHub</span>
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill-rule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clip-rule="evenodd" />
                </svg>
              </a>
            </nav>

            <div class="flex items-center pl-6 border-l border-gray-200 dark:border-gray-800 space-x-4">
              <ClientOnly>
                <button @click="toggleTheme" class="group p-1 -m-1" aria-label="Toggle dark mode">
                  <SunIcon v-if="colorMode.value === 'dark'"
                    class="w-5 h-5 text-gray-400 group-hover:text-primary-400 transition-colors" />
                  <MoonIcon v-else class="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                </button>
              </ClientOnly>
            </div>

            <!-- Mobile Menu Toggle -->
            <button @click="toggleMobileMenu"
              class="lg:hidden p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-200">
              <Bars3Icon v-if="!mobileMenuOpen" class="w-6 h-6" />
              <XMarkIcon v-else class="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Menu -->
    <div v-if="mobileMenuOpen"
      class="lg:hidden border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl absolute w-full z-50 shadow-lg">
      <nav class="flex flex-col p-4 space-y-4">
        <NuxtLink :to="localePath('/docs')"
          class="block py-2 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400"
          @click="mobileMenuOpen = false">Documentation</NuxtLink>
        <a href="https://github.com/khedrmahmoud/khadem" target="_blank"
          class="block py-2 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400">GitHub</a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'

const colorMode = useColorMode()
const mobileMenuOpen = ref(false)
const localePath = useLocalePath()

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}
</script>
