<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Testing:
                Getting Started</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem is built with testing in mind. Support for testing with Dart's `test` package is
                included out of the box.
            </p>
        </header>

        <section>
            <h2 id="creating-tests" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Creating Tests</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                To create a new test case, use the `make:test` command:
            </p>
            <CodeBlock code="khadem make:test --name=UserTest" language="bash" />
            <p class="text-gray-600 dark:text-gray-300 mt-4 mb-4">
                By default, this creates a feature test. To create a unit test, use the `--unit` flag:
            </p>
            <CodeBlock code="khadem make:test --name=UserTest --unit" language="bash" />
        </section>

        <section>
            <h2 id="running-tests" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Running Tests</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can run your tests using the standard Dart test runner:
            </p>
            <CodeBlock code="dart test" language="bash" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/advanced-features/scheduler', title: 'Task Scheduling' },
    { label: 'Next', path: '/docs/v2.0/testing/http-tests', title: 'HTTP Tests' }
]

definePageMeta({
    layout: 'docs'
})
</script>