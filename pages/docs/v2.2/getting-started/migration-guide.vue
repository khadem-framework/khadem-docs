<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Migration Guide</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Upgrade instructions for Khadem v2.2 (from v2.1) as well as legacy 1.x to 2.0 notes.
      </p>
    </header>

    <section>
      <h2 id="v2-2-upgrade" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Upgrading from v2.1 to v2.2</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Khadem v2.2 focuses on zero-trust security hardening. Review the behavior changes below before upgrading:
      </p>

      <div class="grid grid-cols-1 gap-4 mt-4 mb-6">
        <div class="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <h3 class="font-bold text-amber-900 dark:text-amber-300 mb-2">Important Security Defaults</h3>
          <ul class="list-disc list-inside space-y-1.5 text-sm text-amber-800 dark:text-amber-300">
            <li>
              <strong>Fail-Closed Trusted Proxies:</strong> <code>req.ip</code>, <code>req.isSecure</code>, and
              <code>req.origin</code> no longer trust <code>X-Forwarded-*</code> or <code>X-Real-IP</code> headers by
              default. If running behind Nginx/Caddy/ALB, register <code>TrustedProxyMiddleware</code> or set
              <code>TrustedProxyConfig.global</code>.
            </li>
            <li>
              <strong>PBKDF2-HMAC-SHA256 Hashing:</strong> <code>HashHelper.hash()</code> now generates salted
              PBKDF2-HMAC-SHA256 hashes. Existing SHA-256 hashes still pass <code>HashHelper.verify()</code> and
              return <code>true</code> from <code>HashHelper.needsRehash()</code> so you can upgrade them on login.
            </li>
            <li>
              <strong>Modern OWASP Headers:</strong> <code>SecurityHeadersMiddleware</code> now sends
              <code>X-XSS-Protection: 0</code> along with <code>Permissions-Policy</code>,
              <code>Cross-Origin-Opener-Policy</code>, and <code>Cross-Origin-Resource-Policy</code>.
            </li>
            <li>
              <strong>UTC DateTimeCast Symmetry:</strong> <code>DateTimeCast.get()</code> now reconstructs
              bare stored timestamps (<code>YYYY-MM-DD HH:MM:SS</code>) as UTC while preserving explicit offsets.
            </li>
          </ul>
        </div>
        <div class="p-4 rounded-lg bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800">
          <h3 class="font-bold text-sky-900 dark:text-sky-300 mb-2">New Ecosystem & Runtime Capabilities</h3>
          <ul class="list-disc list-inside space-y-1.5 text-sm text-sky-800 dark:text-sky-300">
            <li>
              <strong>Smart Schema Alterations:</strong> <code>Migrator</code> detects column changes across MySQL and SQLite
              and converts existing-table creates into safe <code>ALTER TABLE</code> updates.
            </li>
            <li>
              <strong>Reactive Queue Worker & Isolates:</strong> <code>QueueWorker</code> wakes instantly on
              <code>onJobPushed</code>, supports <code>concurrency</code>, and runs <code>ShouldRunInIsolate</code> jobs via <code>Isolate.run()</code>.
            </li>
            <li>
              <strong>S3-Compatible Storage Package:</strong> Standalone <code>packages/s3_storage</code> client with SigV4,
              multipart stream uploads, and presigned URLs.
            </li>
            <li>
              <strong>Localization Improvements:</strong> Nested/array field fallback in <code>Lang.getField()</code>,
              regional base locale fallback, and <code>APP_FALLBACK_LOCALE</code> environment support.
            </li>
          </ul>
        </div>
      </div>

      <CodeBlock :code="v22UpgradeExample" language="dart" />
    </section>

    <section>
      <h2 id="v2-2-checklist" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">v2.2 Verification Checklist</h2>
      <CodeBlock :code="v22Verification" language="bash" />
    </section>

    <section>
      <h2 id="overview" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Legacy: Upgrading from 1.x to 2.0</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Khadem 2.0 introduced Dart-based configuration in <code>lib/config/</code>, simplified entrypoints in
        <code>lib/bootstrap/</code>, and split routing between <code>web.dart</code> and <code>socket.dart</code>.
      </p>
      <CodeBlock :code="pubspecChange" language="yaml" />
    </section>
  </div>
</template>

<script setup lang="ts">
const v22UpgradeExample = `import 'package:khadem/khadem.dart';
import 'package:khadem/support.dart';

// 1. Add TrustedProxyMiddleware if behind a reverse proxy:
server.applyMiddleware([
  TrustedProxyMiddleware.privateNetworks(),
  SecurityHeadersMiddleware(contentSecurityPolicy: "default-src 'self'"),
  CsrfMiddleware(),
]);

// 2. Enforce fail-closed production invariants at startup:
Khadem.verifyProductionSecurity();`

const v22Verification = `dart pub get
khadem security:audit --strict
dart test`

const pubspecChange = `dependencies:
  khadem: ^2.2.0`

definePageMeta({
  layout: 'docs'
})
</script>
