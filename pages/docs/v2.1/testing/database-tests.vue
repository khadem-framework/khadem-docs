<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Database Tests
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem provides a variety of helpful tools to make it easier to test your database driven applications.
            </p>
        </header>

        <section>
            <h2 id="resetting-database" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Resetting The
                Database</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can use the `setUp` and `tearDown` blocks to migrate and rollback your database before and after
                each test.
            </p>
            <CodeBlock :code="refreshExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const refreshExample = `import 'package:test/test.dart';
import 'package:khadem/khadem.dart';
import 'package:my_app/bootstrap/kernel.dart';

void main() {
  setUpAll(() async {
    await Kernel.bootstrap();
  });

  setUp(() async {
    await Khadem.migrator.migrate();
  });

  tearDown(() async {
    await Khadem.migrator.rollback();
  });

  tearDownAll(() async {
    await Khadem.shutdown();
  });

  test('basic example', () async {
    // Database is refreshed...
  });
}`

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/testing/http-tests', title: 'HTTP Tests' },
    { label: 'Next', path: '/docs/v2.1/mail', title: 'Mail' }
]

definePageMeta({
    layout: 'docs'
})
</script>