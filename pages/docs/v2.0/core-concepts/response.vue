<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Response System
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Responses are composed via a modular status, headers, and body system. Use helpers for JSON, files,
                redirects, and RFC 7807 errors.
            </p>
        </header>

        <section>
            <h2 id="json" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">JSON Responses</h2>
            <CodeBlock :code="jsonExample" language="dart" />
        </section>

        <section>
            <h2 id="status-headers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Status + Headers
            </h2>
            <CodeBlock :code="statusHeadersExample" language="dart" />
        </section>

        <section>
            <h2 id="cookies" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Cookies</h2>
            <CodeBlock :code="cookiesExample" language="dart" />
        </section>

        <section>
            <h2 id="problem" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Problem Details (RFC 7807)
            </h2>
            <CodeBlock :code="problemExample" language="dart" />
        </section>

        <section>
            <h2 id="files" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Files and Redirects</h2>
            <CodeBlock :code="fileExample" language="dart" />
        </section>

        <section>
            <h2 id="html-stream" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">View + Stream + Empty
            </h2>
            <CodeBlock :code="htmlStreamExample" language="dart" />
        </section>

        <section>
            <h2 id="transport-safety" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">CORS, Security, and
                Cache</h2>
            <CodeBlock :code="transportSafetyExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const jsonExample = `res.created().json({'message': 'Created'});
res.withHeaders({'X-Request-Id': req.header('x-request-id') ?? '-'});

// Pretty JSON output
res.ok().jsonPretty({'status': 'ok'});`

const statusHeadersExample = `res
    .status(202)
    .header('X-Trace-Id', 'abc-123')
    .json({'accepted': true});

// Short status helpers
res.notFound().json({'error': 'Resource not found'});`

const cookiesExample = `res
    .cookie('locale', 'en', maxAge: const Duration(days: 30), httpOnly: true)
    .cookie('theme', 'light');`

const problemExample = `res.problem(
  title: 'Validation Failed',
  status: 422,
  detail: 'email is required',
);`

const fileExample = `await res.file(File('public/report.pdf'));
await res.download(File('storage/export.csv'), name: 'export.csv');
await res.redirect('/login');`

const htmlStreamExample = `await res.view('welcome', data: {'title': 'Khadem'});

await res.stream<String>(
    Stream.fromIterable(['line 1\n', 'line 2\n']),
    contentType: 'text/plain',
);

res.noContent().empty();`

const transportSafetyExample = `res
    .cors(allowOrigin: '*', allowMethods: 'GET,POST,PUT,DELETE,OPTIONS')
    .security(enableHsts: true, enableXFrameOptions: true)
    .cache('public, max-age=60');`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/core-concepts/request', title: 'Request' },
    { label: 'Next', path: '/docs/v2.0/core-concepts/validation', title: 'Validation' }
]

definePageMeta({
    layout: 'docs'
})
</script>