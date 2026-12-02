<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Security Hardening</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem v2.2 introduces zero-trust security defaults across password hashing, constant-time cryptography,
                OWASP response headers, CSRF protection, and fail-closed production verification.
            </p>
        </header>

        <section>
            <h2 id="hashing" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">PBKDF2-HMAC-SHA256 Password Hashing</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>HashHelper</code> uses <strong>PBKDF2-HMAC-SHA256</strong> with a unique 16-byte random salt from
                <code>Random.secure()</code>, <code>120,000</code> default iterations, and constant-time verification.
                It also remains backward-compatible with legacy 64-character SHA-256 hex hashes while flagging them via
                <code>HashHelper.needsRehash()</code> for seamless upgrade on login.
            </p>
            <CodeBlock :code="hashExample" language="dart" />
        </section>

        <section>
            <h2 id="security-utils" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Constant-Time Utilities &amp; Tokens</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>SecurityUtils</code> whenever comparing secrets, webhook signatures, or tokens, and when generating
                cryptographically random URL-safe tokens.
            </p>
            <CodeBlock :code="securityUtilsExample" language="dart" />
        </section>

        <section>
            <h2 id="security-headers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">OWASP Security Headers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>SecurityHeadersMiddleware</code> applies modern OWASP-recommended defaults on every response, including
                <code>X-Content-Type-Options: nosniff</code>, <code>X-Frame-Options: DENY</code>, <code>X-XSS-Protection: 0</code>,
                <code>Permissions-Policy</code>, <code>Cross-Origin-Opener-Policy</code>, <code>Cross-Origin-Resource-Policy</code>,
                <code>Strict-Transport-Security</code>, and optional <code>Content-Security-Policy</code>.
            </p>
            <CodeBlock :code="headersExample" language="dart" />
        </section>

        <section>
            <h2 id="csrf" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">CSRF Protection</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>CsrfMiddleware</code> implements double-submit cookie protection. On safe methods
                (<code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>TRACE</code>), it issues an
                <code>XSRF-TOKEN</code> cookie without overwriting other response cookies. On state-changing requests
                (<code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>), it verifies
                <code>X-CSRF-TOKEN</code> or <code>X-XSRF-TOKEN</code> against the cookie in constant time and returns
                <code>403 Forbidden</code> if missing or mismatched.
            </p>
            <CodeBlock :code="csrfExample" language="dart" />
        </section>

        <section>
            <h2 id="production-guard" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Fail-Closed Production Startup &amp; Audits</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Call <code>Khadem.verifyProductionSecurity()</code> after bootstrapping to enforce fail-closed invariants when
                <code>APP_ENV=production</code>. It throws a <code>ConfigException</code> if <code>APP_DEBUG=true</code> or if
                <code>JWT_SECRET</code> is missing, shorter than 32 characters, or left as a template placeholder.
                You can also run <code>SecurityAuditService</code> programmatically or via <code>khadem security:audit</code>.
            </p>
            <CodeBlock :code="auditExample" language="dart" />
        </section>
    </div>
</template>

<script setup lang="ts">
const hashExample = `import 'package:khadem/support.dart';

// Hash with PBKDF2-HMAC-SHA256 (120,000 iterations + 16-byte random salt)
final storedHash = HashHelper.hash('StrongPass!2026');

// Verify in constant time (also supports legacy SHA-256 hashes)
final isValid = HashHelper.verify('StrongPass!2026', storedHash);

// Upgrade legacy hashes transparently on successful login
if (isValid && HashHelper.needsRehash(storedHash)) {
  final upgradedHash = HashHelper.hash('StrongPass!2026');
  // Save upgradedHash to database...
}`

const securityUtilsExample = `import 'package:khadem/support.dart';

// Constant-time comparison prevents timing side-channel attacks
final matches = SecurityUtils.constantTimeEquals(expectedSig, providedSig);

// Generate a 256-bit URL-safe random token (no '=' padding)
final apiToken = SecurityUtils.generateSecureToken();`

const headersExample = `import 'package:khadem/support.dart';

server.applyMiddleware([
  SecurityHeadersMiddleware(
    contentSecurityPolicy: "default-src 'self'; frame-ancestors 'none'",
    frameOptions: 'DENY',
    permissionsPolicy: 'geolocation=(), microphone=(), camera=()',
    enableHsts: true,
  ),
]);`

const csrfExample = `import 'package:khadem/support.dart';

server.applyMiddleware([
  CsrfMiddleware(
    cookieName: 'XSRF-TOKEN',
    secureCookie: true, // set false only on plain local HTTP
    excludedPaths: ['/api/webhooks/*'],
  ),
]);`

const auditExample = `import 'package:khadem/khadem.dart';
import 'package:khadem/support.dart';

await Khadem.boot();

// Throws ConfigException if APP_ENV=production has critical flaws
Khadem.verifyProductionSecurity();

// Programmatic directory or env map audit
final report = SecurityAuditService.auditDirectory('.');
if (!report.isProductionSafe) {
  for (final finding in report.findings) {
    print('[\${finding.severity.name}] \${finding.title}: \${finding.remediation}');
  }
}`

definePageMeta({
    layout: 'docs'
})
</script>
