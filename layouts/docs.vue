<template>
  <div
    class="min-h-screen bg-gray-50/50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <AppHeader />

    <div class="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row lg:gap-8 relative">

        <!-- Mobile Menu Overlay -->
        <Transition enter-active-class="transition-opacity ease-linear duration-300" enter-from-class="opacity-0"
          enter-to-class="opacity-100" leave-active-class="transition-opacity ease-linear duration-300"
          leave-from-class="opacity-100" leave-to-class="opacity-0">
          <div v-if="mobileMenuOpen" @click="closeMobileMenu"
            class="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-[65] lg:hidden"></div>
        </Transition>

        <!-- Sidebar Navigation -->
        <aside :class="[
          'fixed inset-y-0 left-0 z-[70] w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-30 lg:h-[calc(100vh-4rem)] lg:block lg:w-72 lg:border-r-0 lg:bg-transparent lg:sticky lg:top-16',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        ]">
          <div
            class="h-full overflow-y-auto px-4 py-6 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-700">
            <!-- Mobile Header version switcher + close button -->
            <div class="lg:hidden flex items-center justify-between mb-4">
              <div class="sm:hidden">
                <VersionSwitcher />
              </div>
              <button @click="closeMobileMenu"
                class="ml-auto p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
                <span class="sr-only">Close menu</span>
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav class="space-y-8">
              <div v-for="(section, index) in navigation" :key="index">
                <h3 class="font-semibold text-xs tracking-wider text-gray-500 dark:text-gray-400 uppercase mb-3 px-2">
                  {{ section.title }}
                </h3>
                <ul class="space-y-0.5">
                  <li v-for="item in section.items" :key="item.path">
                    <NuxtLink :to="localePath(versionedPath(item.path))" @click="closeMobileMenu"
                      class="group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 relative"
                      :class="[
                        isActive(item.path)
                          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200'
                      ]">
                      {{ item.title }}
                      <span v-if="isActive(item.path)"
                        class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-md bg-primary-500 dark:bg-primary-400 lg:hidden"></span>
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </aside>

        <!-- Main Content Area -->
        <main class="flex-1 min-w-0 py-8 lg:py-10">
          <!-- Non-Latest Version Banner (Next Preview or Archived Release) -->
          <div
            v-if="isLegacyVersion"
            class="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm"
            :class="currentVersion.status === 'next'
              ? 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800/60 dark:bg-sky-900/20 dark:text-sky-200'
              : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/60 dark:bg-amber-900/20 dark:text-amber-200'"
          >
            <div v-if="currentVersion.status === 'next'">
              You are viewing preview documentation for upcoming <strong>Khadem {{ currentVersion.releaseTag }}</strong> (unreleased <code>dev</code> branch).
            </div>
            <div v-else>
              You are viewing documentation for <strong>Khadem {{ currentVersion.releaseTag }}</strong> ({{ currentVersion.status }}).
            </div>
            <NuxtLink
              :to="localePath(switchVersionPath(latestVersion))"
              class="font-semibold underline underline-offset-2"
              :class="currentVersion.status === 'next'
                ? 'text-sky-900 hover:text-sky-700 dark:text-sky-200 dark:hover:text-sky-100'
                : 'text-amber-900 hover:text-amber-700 dark:text-amber-200 dark:hover:text-amber-100'"
            >
              Switch to {{ latestVersion.label }} &rarr;
            </NuxtLink>
          </div>

          <!-- Breadcrumbs -->
          <div class="mb-6 hidden sm:block">
            <DocsBreadcrumbs />
          </div>

          <!-- Mobile Menu Toggle -->
          <div class="lg:hidden mb-6 flex items-center justify-between">
            <DocsBreadcrumbs class="mb-0" />
            <button @click="toggleMobileMenu"
              class="ml-4 p-2 text-gray-500 hover:bg-gray-100 rounded-md dark:text-gray-400 dark:hover:bg-gray-800">
              <span class="sr-only">Open menu</span>
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <article class="prose prose-slate max-w-none dark:prose-invert 
              prose-headings:scroll-mt-24 
              prose-a:text-primary-600 hover:prose-a:text-primary-500
              prose-pre:bg-gray-900 prose-pre:text-gray-50
              prose-img:rounded-xl prose-img:shadow-lg dark:prose-img:shadow-none dark:prose-img:border dark:prose-img:border-gray-700
          ">
            <slot />
          </article>

          <!-- Page Navigation (Next/Prev) -->
          <div class="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NuxtLink v-if="prevPage" :to="localePath(versionedPath(prevPage.path))"
              class="group block p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all hover:shadow-sm">
              <span
                class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400">Previous</span>
              <div
                class="flex items-center text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                <svg class="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
                {{ prevPage.title }}
              </div>
            </NuxtLink>
            <div v-else></div>

            <NuxtLink v-if="nextPage" :to="localePath(versionedPath(nextPage.path))"
              class="group block p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all hover:shadow-sm text-right">
              <span
                class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400">Next</span>
              <div
                class="flex items-center justify-end text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400">
                {{ nextPage.title }}
                <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </NuxtLink>
          </div>
        </main>

        <!-- Right Sidebar (Table of Contents) -->
        <aside class="hidden xl:block w-64 flex-shrink-0">
          <div class="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pl-4">
            <h5 class="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">On this page</h5>
            <nav class="space-y-1 border-l border-gray-200 dark:border-gray-800">
              <a v-for="link in tocLinks" :key="link.id" :href="`#${link.id}`"
                class="block text-sm py-1.5 pl-4 -ml-px border-l-2 transition-colors duration-200" :class="[
                  activeTocId === link.id
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400 font-medium'
                    : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-700'
                ]" @click.prevent="scrollToHeading(link.id)">
                {{ link.text }}
              </a>
            </nav>
          </div>
        </aside>

      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { getDocsNavigation } from '~/config/docs-navigation'
import { useDocsVersion } from '~/composables/useDocsVersion'
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'
import DocsBreadcrumbs from '~/components/DocsBreadcrumbs.vue'
import VersionSwitcher from '~/components/VersionSwitcher.vue'

const route = useRoute()
const localePath = useLocalePath()
const { currentVersion, latestVersion, isLegacyVersion, versionedPath, switchVersionPath } = useDocsVersion()
const mobileMenuOpen = ref(false)
const tocLinks = ref([])
const activeTocId = ref('')

// Navigation filtered for the active version
const navigation = computed(() => getDocsNavigation(currentVersion.value.id))

const toggleMobileMenu = () => mobileMenuOpen.value = !mobileMenuOpen.value
const closeMobileMenu = () => mobileMenuOpen.value = false

const normalizePath = (value) => {
  if (!value) return '/'
  const noHashOrQuery = value.split('#')[0].split('?')[0]
  if (noHashOrQuery.length > 1 && noHashOrQuery.endsWith('/')) {
    return noHashOrQuery.slice(0, -1)
  }
  return noHashOrQuery
}

const isActive = (path) => {
  const current = normalizePath(route.path)
  const localized = normalizePath(localePath(versionedPath(path)))
  return current === localized
}

// Flatten navigation for easy next/prev lookup
const flatNavigation = computed(() => {
  return navigation.value.reduce((acc, section) => {
    return [...acc, ...section.items]
  }, [])
})

const currentIndex = computed(() => {
  const current = normalizePath(route.path)
  return flatNavigation.value.findIndex(item => {
    return normalizePath(localePath(versionedPath(item.path))) === current
  })
})

const prevPage = computed(() => {
  if (currentIndex.value > 0) return flatNavigation.value[currentIndex.value - 1]
  return null
})

const nextPage = computed(() => {
  if (currentIndex.value < flatNavigation.value.length - 1 && currentIndex.value !== -1) return flatNavigation.value[currentIndex.value + 1]
  return null
})

// Table of Contents Logic
const updateToc = () => {
  // Small delay to ensure DOM is rendered after route change
  setTimeout(() => {
    // Select h2 and h3 from the article only to avoid picking up sidebar/footer headers
    const headings = Array.from(document.querySelectorAll('main article h2, main article h3'))

    // Ensure IDs exist
    headings.forEach((h, index) => {
      if (!h.id) {
        h.id = 'section-' + index
      }
    })

    tocLinks.value = headings.map(h => ({
      id: h.id,
      text: h.textContent,
      level: parseInt(h.tagName.charAt(1))
    }))

    // Setup Intersection Observer for active state
    if (headings.length > 0) {
      setupObserver(headings)
    }
  }, 300)
}

const scrollToHeading = (id) => {
  const el = document.getElementById(id)
  if (el) {
    const headerOffset = 100
    const elementPosition = el.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    })
    activeTocId.value = id
    // Update URL hash without jumping
    history.pushState(null, null, `#${id}`)
  }
}

let observer = null
const setupObserver = (headings) => {
  if (observer) observer.disconnect()

  const options = {
    root: null,
    rootMargin: '-100px 0px -60% 0px',
    threshold: 0.1
  }

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeTocId.value = entry.target.id
      }
    })
  }, options)

  headings.forEach(h => observer.observe(h))
}

// Watch for route changes to update TOC
watch(() => route.path, () => {
  updateToc()
  closeMobileMenu()
})

onMounted(() => {
  updateToc()
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>
