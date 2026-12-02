<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Request</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                The request object provides typed access to query parameters, body input, files, cookies, and metadata.
            </p>
        </header>

        <section>
            <h2 id="query-body" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Query + Body</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use typed getters for query and body data with safe defaults.
            </p>
            <CodeBlock :code="queryBody" language="dart" />
        </section>

        <section>
            <h2 id="input" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Input Helpers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Combine body and query using <code>req.get</code>, <code>req.only</code>, and <code>req.except</code>.
            </p>
            <CodeBlock :code="inputHelpers" language="dart" />
        </section>

        <section>
            <h2 id="files" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">File Uploads</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                File access is provided via the body parser helpers.
            </p>
            <CodeBlock :code="filesExample" language="dart" />
        </section>

        <section>
            <h2 id="params" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Route Parameters</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Access route params with typed helpers like <code>req.paramInt</code> and fallback helpers like
                <code>req.paramOr</code>.
            </p>
            <CodeBlock :code="paramsExample" language="dart" />
        </section>

        <section>
            <h2 id="headers-cookies" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Headers + Cookies
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Read headers and cookies directly from the request object.
            </p>
            <CodeBlock :code="headersCookiesExample" language="dart" />
        </section>

        <section>
            <h2 id="metadata-session" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Metadata + Session
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Request metadata and session helpers are available for common server-side flows.
            </p>
            <CodeBlock :code="metadataSessionExample" language="dart" />
        </section>

        <section>
            <h2 id="validation" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Inline Validation</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Validate data using rule strings or arrays.
            </p>
            <CodeBlock :code="validationExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const queryBody = `final page = req.queryInt('page', defaultValue: 1);
final search = req.queryString('q');
final payload = await req.body;`

const inputHelpers = `final email = req.getString('email');
final data = req.only(['name', 'email']);
final clean = req.except(['password']);`

const filesExample = `if (req.hasFile('avatar')) {
  final file = req.file('avatar')!;
    final tempPath = file.tempPath; // Temporary path (may be null for in-memory files)
  // Move it (implementation depends on your utilities)
    // await file.copyTo('storage/app/public/avatar.png');
}`

const paramsExample = `final userId = req.paramInt('id');
final slug = req.paramOr('slug', 'default-slug');

if (req.hasParam('id')) {
    // Route included :id
}`

const headersCookiesExample = `final authHeader = req.header('authorization');
final token = req.bearerToken;
final contentType = req.contentType;

final locale = req.cookie('locale');
final allCookies = req.cookies;

if (req.hasHeader('x-request-id')) {
    final requestId = req.header('x-request-id');
}`

const metadataSessionExample = `final method = req.method;
final path = req.path;
final ip = req.ip;
final isJson = req.isJson;

// Session helpers
req.setSessionValue('last_path', path);
final lastPath = req.getSessionValue('last_path');
final hasAuth = req.hasSessionValue('auth_user_id');`

const validationExample = `await req.validate({
  'email': 'required|email',
  'attachments': 'nullable|array',
  'attachments.*': 'file|max:5120'
});`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/core-concepts/middleware', title: 'Middleware' },
    { label: 'Next', path: '/docs/v2.0/core-concepts/response', title: 'Response System' }
]

definePageMeta({
    layout: 'docs'
})
</script>