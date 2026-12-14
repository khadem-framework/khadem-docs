<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">HTTP Tests</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Test HTTP routes, typed DTOs, middleware, cookies, and sessions in-memory without binding TCP ports using
                <code>TestClient</code>, or test against a running server.
            </p>
        </header>

        <section>
            <h2 id="portless-test-client" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Portless In-Memory Testing (v2.4)</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Import <code>package:khadem/testing.dart</code> to dispatch synthetic requests directly through Khadem's
                full router, middleware pipeline, compression, cookies, and <code>HttpSession</code> with zero sockets.
            </p>
            <CodeBlock :code="testClientExample" language="dart" />
        </section>

        <section>
            <h2 id="making-requests" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Live Server Requests</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Start your application in the <code>setUpAll</code> block when you need end-to-end socket integration tests.
            </p>
            <CodeBlock :code="requestExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const testClientExample = `import 'package:test/test.dart';
import 'package:khadem/http.dart';
import 'package:khadem/routing.dart';
import 'package:khadem/testing.dart';

void main() {
  test('tests routes and assertions without opening a TCP port', () async {
    final client = TestClient.routes((Router router) {
      router.post('/login', (Request req, Response res) async {
        res.cookie('session_id', 'sess-42', httpOnly: true);
        res.sendJson({'logged_in': true});
      });

      router.get('/me', (Request req, Response res) async {
        res.sendJson({'session': req.cookie('session_id')});
      });
    }).withBearerToken('api-token');

    final login = await client.post('/login', json: {'email': 'dev@khadem.dev'});
    login
        .assertOk()
        .assertCookie('session_id', 'sess-42')
        .assertJsonContains({'logged_in': true});

    // Cookies persist automatically across requests on the same TestClient
    final me = await client.get('/me');
    me.assertOk().assertJsonPath('session', 'sess-42');
  });
}`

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
    { label: 'Previous', path: '/docs/testing/getting-started', title: 'Testing' },
    { label: 'Next', path: '/docs/testing/database-tests', title: 'Database Tests' }
]

definePageMeta({
    layout: 'docs'
})
</script>