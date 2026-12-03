<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Tokens</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                API authentication in Khadem is powered by JWT and database-backed tokens, now hardened in v2.2 with
                automatic refresh token rotation and reuse detection.
            </p>
        </header>

        <section>
            <h2 id="drivers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Drivers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem includes <code>jwt</code> and <code>token</code> drivers.
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-6 ml-4">
                <li><strong>JWT:</strong> Stateless access tokens paired with database-tracked, single-use refresh tokens.</li>
                <li><strong>Token:</strong> Stateful database-backed tokens for fully revocable API sessions.</li>
            </ul>
        </section>

        <section>
            <h2 id="jwt-usage" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">JWT Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Configure <code>jwt_secret</code>, <code>access_token_expiry</code>, and <code>refresh_token_expiry</code>
                in <code>lib/config/auth.dart</code>. Ensure <code>JWT_SECRET</code> is at least 32 characters of high-entropy randomness.
            </p>
            <CodeBlock :code="jwtExample" language="dart" />
        </section>

        <section>
            <h2 id="refresh" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Refresh Token Rotation &amp; Reuse Detection</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Refresh tokens follow the format <code>&lt;sessionId&gt;::&lt;token&gt;</code>. When
                <code>JWTDriver.refreshToken()</code> rotates a refresh token, the spent token is immediately deleted from
                active tokens and recorded in the token blacklist.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                If a previously rotated refresh token is ever replayed (for example, after token theft), Khadem detects the
                reuse, immediately calls <code>invalidateSession(sessionId)</code> to revoke the entire session family,
                and throws an <code>AuthException</code> &mdash; without affecting other device sessions for the same user.
            </p>
            <CodeBlock :code="refreshExample" language="dart" />
        </section>

        <section>
            <h2 id="invalidate" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Invalidation &amp; Logout</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Revoke either the current device session or all active sessions for a user.
            </p>
            <CodeBlock :code="invalidateExample" language="dart" />
        </section>
    </div>
</template>

<script setup lang="ts">
const jwtExample = `// lib/config/auth.dart
{
  'drivers': {
    'jwt': {
      'jwt_secret': env.getOrDefault('JWT_SECRET', ''),
      'access_token_expiry': env.getInt('JWT_ACCESS_EXPIRY_SECONDS', defaultValue: 3600),
      'refresh_token_expiry': env.getInt('JWT_REFRESH_EXPIRY_SECONDS', defaultValue: 2592000),
    },
  },
  'providers': {
    'users': {
      'model': 'User',
      'table': 'users',
      'primary_key': 'id',
      'fields': ['email'],
    },
  },
}`

const refreshExample = `import 'package:khadem/auth.dart';

final auth = AuthManager();

// Initial login / token issuance
final result = await auth.attempt({
  'email': 'user@example.com',
  'password': 'secret',
});

// Rotate refresh token (marks old token spent; detects & revokes on replay)
final refreshed = await auth.refresh(result.refreshToken!);
final newAccessToken = refreshed.accessToken;
final newRefreshToken = refreshed.refreshToken;`

const invalidateExample = `import 'package:khadem/auth.dart';

final auth = AuthManager();

// Invalidate current session (logout)
await auth.logout(accessToken);

// Or invalidate all sessions across all devices
await auth.logoutAll(userId);`

definePageMeta({
    layout: 'docs'
})
</script>
