<template>
  <div class="max-w-4xl mx-auto space-y-10">
    <div>
      <span
        class="inline-flex items-center rounded-full bg-primary-50 dark:bg-primary-900/30 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300 mb-3"
      >
        Release Documentation
      </span>
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
        Khadem Versions &amp; Releases
      </h1>
      <p class="mt-3 text-base text-gray-600 dark:text-gray-400">
        Each Khadem release has its own dedicated documentation snapshot so you can reference the exact APIs and guides for the version you run in production.
      </p>
    </div>

    <div class="space-y-4 not-prose">
      <div
        v-for="version in docsVersions"
        :key="version.id"
        class="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm"
      >
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">
              {{ version.label }}
            </h2>
            <span class="rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs font-mono text-gray-700 dark:text-gray-300">
              {{ version.releaseTag }}
            </span>
            <span
              class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize"
              :class="version.status === 'latest'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                : version.status === 'next'
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                  : 'bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300'"
            >
              {{ version.status }}
            </span>
          </div>

          <span class="text-xs text-gray-500 dark:text-gray-400">
            Released {{ version.releaseDate }}
          </span>
        </div>

        <p class="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {{ version.summary }}
        </p>

        <div class="mt-5 flex flex-wrap items-center gap-3">
          <NuxtLink
            :to="localePath(version.basePath)"
            class="inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-500 transition-colors"
          >
            Browse {{ version.id }} Docs &rarr;
          </NuxtLink>
          <a
            :href="`https://github.com/khedrmahmoud/khadem/releases/tag/${version.releaseTag}`"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            GitHub Release Notes
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { docsVersions } from '~/config/versions'

definePageMeta({
  layout: 'docs'
})

const localePath = useLocalePath()
</script>
