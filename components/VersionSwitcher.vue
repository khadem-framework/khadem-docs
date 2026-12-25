<template>
  <div class="relative inline-block text-left" ref="dropdownRef">
    <button
      type="button"
      @click="isOpen = !isOpen"
      class="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700 ring-1 ring-inset ring-primary-700/15 dark:bg-primary-400/10 dark:text-primary-300 dark:ring-primary-400/25 hover:bg-primary-100 dark:hover:bg-primary-400/20 transition-colors cursor-pointer"
      :aria-expanded="isOpen"
      aria-haspopup="true"
    >
      <span>{{ currentVersion.id }}</span>
      <span
        v-if="currentVersion.status === 'latest'"
        class="hidden md:inline-block rounded bg-primary-600/10 px-1 py-0.2 text-[10px] font-bold uppercase tracking-wide text-primary-700 dark:text-primary-300"
      >
        Latest
      </span>
      <svg
        class="w-3 h-3 transition-transform duration-150"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute left-0 mt-2 w-56 origin-top-left rounded-xl bg-white dark:bg-gray-900 shadow-lg ring-1 ring-black/10 dark:ring-white/10 focus:outline-none z-[80] overflow-hidden"
      >
        <div class="px-3 py-2 border-b border-gray-100 dark:border-gray-800">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Documentation Version
          </p>
        </div>

        <div class="py-1">
          <NuxtLink
            v-for="version in versions"
            :key="version.id"
            :to="localePath(switchVersionPath(version))"
            @click="isOpen = false"
            class="flex items-center justify-between px-3 py-2 text-sm transition-colors"
            :class="[
              version.id === currentVersion.id
                ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 font-semibold'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
            ]"
          >
            <div>
              <div>{{ version.label }}</div>
              <div class="text-xs text-gray-400 dark:text-gray-500">{{ version.releaseTag }}</div>
            </div>
            <span
              class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
              :class="statusBadgeClass(version.status)"
            >
              {{ version.status }}
            </span>
          </NuxtLink>
        </div>

        <div class="border-t border-gray-100 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-800/40">
          <NuxtLink
            :to="localePath('/docs/versions')"
            @click="isOpen = false"
            class="flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <span>All Versions &amp; Releases</span>
            <span>&rarr;</span>
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useDocsVersion } from '~/composables/useDocsVersion'
import type { VersionStatus } from '~/config/versions'

const localePath = useLocalePath()
const { versions, currentVersion, switchVersionPath } = useDocsVersion()

const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const statusBadgeClass = (status: VersionStatus): string => {
  switch (status) {
    case 'latest':
      return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
    case 'next':
      return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
    case 'maintained':
      return 'bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300'
    case 'legacy':
      return 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
    default:
      return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
  }
}

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
