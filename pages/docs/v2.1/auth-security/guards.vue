<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Guards</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Guards define how users are authenticated for each request. Khadem includes `web` and `api` guards.
            </p>
        </header>

        <section>
            <h2 id="web-guard" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Web Guard</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The `WebGuard` maintains state using sessions and cookies.
            </p>
        </section>

        <section>
            <h2 id="api-guard" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">API Guard</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The `ApiGuard` uses tokens to authenticate requests without maintaining session state.
            </p>
        </section>

        <section>
            <h2 id="custom-guards" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom Guards</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You may define your own authentication guards using the `extend` method on the Auth manager.
            </p>
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/auth-security/auth', title: 'Authentication' },
    { label: 'Next', path: '/docs/v2.1/auth-security/tokens', title: 'API Tokens' }
]

definePageMeta({
    layout: 'docs'
})
</script>