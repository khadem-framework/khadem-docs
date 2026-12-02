<template>
    <nav class="flex text-sm text-gray-500 dark:text-gray-400 mb-6">
        <ol class="list-none p-0 inline-flex items-center">
            <li class="flex items-center">
                <NuxtLink :to="localePath('/')"
                    class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                </NuxtLink>
                <svg class="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
            </li>

            <li v-if="currentSection" class="flex items-center">
                <span class="font-medium text-gray-900 dark:text-gray-100">{{ currentSection.title }}</span>
                <svg v-if="currentPageTitle" class="w-4 h-4 mx-2 text-gray-400" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
            </li>

            <li v-if="currentPageTitle" class="flex items-center">
                <span class="text-primary-600 dark:text-primary-400 font-medium">{{ currentPageTitle }}</span>
            </li>
        </ol>
    </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getDocsNavigation } from '~/config/docs-navigation'
import { useDocsVersion } from '~/composables/useDocsVersion'

const route = useRoute()
const localePath = useLocalePath()
const { currentVersion, versionedPath } = useDocsVersion()

const normalizePath = (value) => {
    if (!value) return '/'
    const noHashOrQuery = value.split('#')[0].split('?')[0]
    if (noHashOrQuery.length > 1 && noHashOrQuery.endsWith('/')) {
        return noHashOrQuery.slice(0, -1)
    }
    return noHashOrQuery
}

const matchedEntry = computed(() => {
    const current = normalizePath(route.path)

    for (const section of getDocsNavigation(currentVersion.value.id)) {
        const item = section.items.find((navItem) => {
            return normalizePath(localePath(versionedPath(navItem.path))) === current
        })

        if (item) {
            return { section, item }
        }
    }

    return null
})

const currentSection = computed(() => {
    return matchedEntry.value?.section ?? null
})

const currentPageTitle = computed(() => {
    return matchedEntry.value?.item?.title ?? null
})
</script>