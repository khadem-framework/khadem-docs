<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">HTTP Tests</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                You can test your HTTP endpoints using the standard Dart `http` package or any other HTTP client.
            </p>
        </header>

        <section>
            <h2 id="making-requests" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Making Requests</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Start your application in the `setUpAll` block and make requests to it.
            </p>
            <CodeBlock :code="requestExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const requestExample = `import 'package:test/test.dart';
import 'package:http/http.dart' as http;
import 'package:khadem/khadem.dart';
import 'package:my_app/bootstrap/kernel.dart';

void main() {
  setUpAll(() async {
    await Kernel.bootstrap();
  });

  tearDownAll(() async {
    await Khadem.shutdown();
  });

  test('basic example', () async {
    final response = await http.get(Uri.parse('http://localhost:9000/'));

    expect(response.statusCode, equals(200));
  });
}`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/testing/getting-started', title: 'Testing' },
    { label: 'Next', path: '/docs/v2.0/testing/database-tests', title: 'Database Tests' }
]

definePageMeta({
    layout: 'docs'
})
</script>