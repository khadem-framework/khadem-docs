<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Tokens</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                API authentication in Khadem is powered by tokens. Khadem supports JWT and database-backed tokens.
            </p>
        </header>

        <section>
            <h2 id="drivers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Drivers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem includes `jwt` and `token` drivers.
            </p>
            <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300 mb-6 ml-4">
                <li><strong>JWT:</strong> Stateless authentication useful for microservices. Requires a secret key.</li>
                <li><strong>Token:</strong> Stateful database-backed tokens. Good for revocable sessions.</li>
            </ul>
        </section>

        <section>
            <h2 id="jwt-usage" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">JWT Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Configure your `jwt_secret`, expiry, and refresh expiry in `lib/config/auth.dart`. Khadem stores
                refresh tokens in the database and embeds a session ID into each refresh token.
            </p>
            <CodeBlock :code="jwtExample" language="dart" />
        </section>

        <section>
            <h2 id="refresh" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Refresh Tokens</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                JWT refresh tokens are stored in the database and are formatted as
                <code>&lt;sessionId&gt;::&lt;token&gt;</code> so that refreshes and invalidation can be linked to
                a specific login session.
            </p>
            <CodeBlock :code="refreshExample" language="dart" />
        </section>

        <section>
            <h2 id="invalidate" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Invalidation & Logout</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The JWT driver supports invalidation via refresh-token blacklist; token drivers can also be
                revoked via the database token store.
            </p>
            <CodeBlock :code="invalidateExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const jwtExample = `// lib/config/auth.dart
{
  'drivers': {
    'jwt': {
      'jwt_secret': env.getOrDefault('JWT_SECRET', 'default-secret-key'),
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
      // Optional overrides
      // 'access_token_expiry': 1800,
      // 'refresh_token_expiry': 86400,
      // 'jwt_secret': env.get('JWT_SECRET'),
    },
  },
}`

const refreshExample = `import 'package:khadem/modules/auth.dart';

final auth = AuthManager();

// Initial login / token issuance
final result = await auth.attempt({
  'email': 'user@example.com',
  'password': 'secret',
});

// Access token (JWT)
final accessToken = result.accessToken;

// Refresh token (stored in DB)
final refreshToken = result.refreshToken;

// Refreshing tokens
final refreshed = await auth.refresh(refreshToken);
final newAccessToken = refreshed.accessToken;
`;

const invalidateExample = `import 'package:khadem/modules/auth.dart';

final auth = AuthManager();

// Invalidate a token (logout)
await auth.logout(accessToken);

// Or invalidate all tokens for a user
await auth.logoutAll(userId);
`;

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/auth-security/guards', title: 'Guards' },
    { label: 'Next', path: '/docs/v2.0/auth-security/middleware', title: 'Middleware' }
]

definePageMeta({
    layout: 'docs'
})
</script>