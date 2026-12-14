<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Migration Guide</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Upgrade instructions for Khadem v2.4 (from v2.3), v2.3 (from v2.2), v2.2 (from v2.1), and legacy 1.x notes.
      </p>
    </header>

    <section>
      <h2 id="v2-4-upgrade" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Upgrading from v2.3 to v2.4</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Khadem v2.4 introduces full-stack OpenTelemetry observability, a portless testing harness,
        <code>khadem doctor</code> diagnostics, and hardened S3 presigned URL encoding with full backward compatibility:
      </p>

      <div class="grid grid-cols-1 gap-4 mt-4 mb-6">
        <div class="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
          <h3 class="font-bold text-emerald-900 dark:text-emerald-300 mb-2">New v2.4 Capabilities</h3>
          <ul class="list-disc list-inside space-y-1.5 text-sm text-emerald-800 dark:text-emerald-300">
            <li><strong>Observability (<code>package:khadem/observability.dart</code>):</strong> OTLP/HTTP distributed tracing, W3C <code>traceparent</code> propagation, correlation-enriched <code>JsonLogFormatter</code>, Prometheus <code>/metrics</code>, and Kubernetes <code>/health</code> probes.</li>
            <li><strong>Testing Harness (<code>package:khadem/testing.dart</code>):</strong> Portless in-memory <code>TestClient</code>, <code>TestResponse</code> assertions, <code>InMemoryHttpSession</code>, and <code>DatabaseTestTransaction</code> automatic rollback helpers.</li>
            <li><strong>CLI Diagnostics &amp; S3 Hardening:</strong> Added <code>khadem doctor</code> (<code>--check-connections</code>, <code>--json</code>, <code>--strict</code>) and RFC 3986 SigV4 query/path canonicalization fixes in <code>packages/s3_storage</code>.</li>
          </ul>
        </div>
      </div>

      <CodeBlock :code="v24UpgradeExample" language="yaml" />
    </section>

    <section>
      <h2 id="v2-3-upgrade" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Upgrading from v2.2 to v2.3</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Khadem v2.3 delivers first-party PostgreSQL, pooled read/write replicas, ORM integrity, OpenAPI 3.1 DTOs, native TLS/compression, and full AOT compatibility:
      </p>

      <div class="grid grid-cols-1 gap-4 mt-4 mb-6">
        <div class="p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <h3 class="font-bold text-amber-900 dark:text-amber-300 mb-2">SDK &amp; Dependency Requirements</h3>
          <ul class="list-disc list-inside space-y-1.5 text-sm text-amber-800 dark:text-amber-300">
            <li>
              <strong>Dart SDK &gt;=3.10.0:</strong> Update <code>environment.sdk</code> in your app's <code>pubspec.yaml</code> to
              <code>'&gt;=3.10.0 &lt;4.0.0'</code> and dependency constraint to <code>khadem: ^2.3.0</code>.
            </li>
            <li>
              <strong>No <code>dart:mirrors</code>:</strong> Project config loading, command discovery, and <code>db:seed</code> now run via
              <code>DartScriptRunner</code> (isolate + AOT subprocess fallback) with zero reflection dependency.
            </li>
          </ul>
        </div>
        <div class="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
          <h3 class="font-bold text-emerald-900 dark:text-emerald-300 mb-2">New v2.3 Highlights</h3>
          <ul class="list-disc list-inside space-y-1.5 text-sm text-emerald-800 dark:text-emerald-300">
            <li><strong>PostgreSQL &amp; Pooling:</strong> Native <code>postgres</code> driver, bounded <code>DatabaseConnectionPool</code>, and <code>readTable</code>/<code>writeTable</code> replica routing.</li>
            <li><strong>Typed DTOs &amp; OpenAPI 3.1:</strong> Strongly-typed <code>RequestDto&lt;T&gt;</code> routes and automatic <code>OpenApiGenerator</code> / Swagger UI endpoints.</li>
            <li><strong>Server Performance &amp; TLS:</strong> Native <code>TlsConfig</code> with ALPN, <code>CompressionMiddleware</code>, and zero-downtime <code>ServerCluster.rollingRestart()</code>.</li>
          </ul>
        </div>
      </div>

      <CodeBlock :code="v23UpgradeExample" language="yaml" />
    </section>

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
const v24UpgradeExample = `environment:
  sdk: '>=3.10.0 <4.0.0'

dependencies:
  khadem: ^2.4.0`

const v23UpgradeExample = `environment:
  sdk: '>=3.10.0 <4.0.0'

dependencies:
  khadem: ^2.3.0`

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
