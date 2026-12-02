<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Security</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem provides a few tools to help you secure your application.
            </p>
        </header>

        <section>
            <h2 id="hashing" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Hashing</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem ships with a simple hashing utility for basic use-cases. The default
                implementation uses <code>SHA-256</code> (via <code>HashHelper</code>),
                which is fast but not ideal for password storage.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For production you should use a password hashing algorithm designed for
                password storage (e.g. <code>bcrypt</code> or <code>argon2</code>) by providing
                a custom <code>PasswordVerifier</code> implementation.
            </p>
            <CodeBlock :code="hashExample" language="dart" />
        </section>

        <section>
            <h2 id="password-strength" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Password strength
                &amp; rehashing</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The default <code>HashPasswordVerifier</code> includes a helper to validate
                password strength (length, character variety, etc.) and to determine if a
                stored hash should be rehashed when your hashing strategy changes.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use these helpers during user registration and password updates to keep your
                stored credentials secure over time.
            </p>
            <CodeBlock :code="passwordStrengthExample" language="dart" />
        </section>

        <section>
            <h2 id="jwt-and-tokens" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">JWT &amp; token
                configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem’s JWT driver relies on a secret key for signing tokens. The default
                config (`config/auth.dart`) exposes environment variables like
                <code>JWT_SECRET</code>, <code>JWT_ACCESS_EXPIRY_SECONDS</code> and
                <code>JWT_REFRESH_EXPIRY_SECONDS</code>.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                **Important:** The JWT secret must be kept out of version control and should
                never remain the default value (<code>default-secret-key</code>). A
                misconfigured secret will cause the driver to throw an exception at runtime.
            </p>
            <CodeBlock :code="jwtConfigExample" language="dart" />
        </section>

        <section>
            <h2 id="refresh-tokens" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Refresh tokens &amp;
                revocation</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem stores refresh tokens in the database and uses a “session ID + token”
                format (<code>sessionId::token</code>) to make it easy to invalidate tokens
                per session.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The default JWT driver supports:
            </p>
            <ul class="list-disc list-inside text-gray-600 dark:text-gray-300 mb-4">
                <li>Automatic refresh token rotation on refresh</li>
                <li>Invalidating refresh tokens when a user logs out</li>
                <li>Logout from a single device or all devices</li>
            </ul>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For secure applications, choose a short access token lifetime and rotate
                refresh tokens on each use.
            </p>
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const hashExample = `import 'package:khadem/support.dart';

// Basic hashing (SHA-256). This is fast, but not recommended for
// password storage in production.
final hashed = await HashHelper.hash('password');
final matches = await HashHelper.verify('password', hashed);

// Khadem uses a PasswordVerifier internally (default: HashPasswordVerifier).
// To use a stronger password hashing algorithm (bcrypt/argon2), provide your own
// implementation and bind it in your service provider.

// Example: Custom bcrypt verifier (requires a bcrypt package)
//
// class BcryptPasswordVerifier implements PasswordVerifier {
//   @override
//   Future<bool> verify(String password, String hash) async {
//     return bcrypt.checkpw(password, hash);
//   }
//
//   @override
//   Future<String> hash(String password) async {
//     return bcrypt.hashpw(password, bcrypt.gensalt());
//   }
//
//   @override
//   bool needsRehash(String hash) {
//     // Implement according to the hash format / cost factor you use.
//     return false;
//   }
// }

// In your app bootstrap (e.g. AppServiceProvider), bind your verifier:
// container.singleton<PasswordVerifier>((_) => BcryptPasswordVerifier());
`

const passwordStrengthExample = `import 'package:khadem/src/modules/auth/services/hash_password_verifier.dart';

final verifier = HashPasswordVerifier();

// Validate password strength before creating/updating an account
final validation = verifier.validatePasswordStrength('P@ssw0rd!');
if (!validation['isValid']) {
  // Show validation['issues'] to the user
}

// During login or token refresh, determine if a rehash is needed
final storedHash = user.passwordHash;
if (verifier.needsRehash(storedHash)) {
  // Re-hash the password and update the stored hash
}
`

const jwtConfigExample = `// config/auth.dart

Map<String, dynamic> get config => {
  'guards': {
    'api': {
      'driver': 'jwt',
      'provider': 'users',
    },
  },
  'drivers': {
    'jwt': {
      // IMPORTANT: Set a secure secret in your environment.
      'jwt_secret': env.getOrDefault('JWT_SECRET', 'default-secret-key'),
      'access_token_expiry': env.getInt('JWT_ACCESS_EXPIRY_SECONDS', defaultValue: 3600),
      'refresh_token_expiry': env.getInt('JWT_REFRESH_EXPIRY_SECONDS', defaultValue: 2592000),
    },
  },
};
`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/auth-security/middleware', title: 'Middleware' },
    // End of section
]

definePageMeta({
    layout: 'docs'
})
</script>