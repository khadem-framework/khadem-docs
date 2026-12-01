<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Authentication
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem makes implementing authentication incredibly simple. In fact, almost everything is configured for
                you out of the box.
            </p>
        </header>

        <section>
            <h2 id="configuration" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Authentication is configured in <code>config/auth.dart</code>. The default guard and provider are
                specified under <code>defaults</code>, while guards, drivers and providers are configured in
                <code>guards</code>, <code>drivers</code>, and <code>providers</code>.
            </p>
            <CodeBlock :code="configExample" language="dart" />
        </section>

        <section>
            <h2 id="quick-start" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quick Start</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem provides an <code>Auth</code> facade to access the authenticated user and helper properties.
            </p>
            <CodeBlock :code="retrievingExample" language="dart" />
        </section>

        <section>
            <h2 id="auth-manager" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">AuthManager</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For programmatic authentication you can use <code>AuthManager</code> directly. It supports multiple
                guards and providers.
            </p>
            <CodeBlock :code="authManagerExample" language="dart" />
        </section>

        <section>
            <h2 id="protecting-routes" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Protecting Routes
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use middleware to require authentication per route or controller.
            </p>
            <CodeBlock :code="routeExample" language="dart" />
        </section>

        <section>
            <h2 id="middleware" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Middleware Options</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem includes multiple middleware factories for bearer, basic, and API key authentication, and they
                can be configured with role/permission checks.
            </p>
            <CodeBlock :code="middlewareExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const configExample = `import 'package:khadem/khadem.dart' show Khadem;

class AuthConfig {
  static final env = Khadem.env;

  static Map<String, dynamic> get config => {
    'defaults': {
      'guard': env.getOrDefault('AUTH_GUARD', 'api'),
      'provider': env.getOrDefault('AUTH_PROVIDER', 'users'),
    },
    'guards': {
      'api': {
        'driver': 'jwt',
        'provider': 'users',
      }
    },
    'drivers': {
      'jwt': {
        'jwt_secret': env.getOrDefault('JWT_SECRET', 'secret'),
        'access_token_expiry': 3600,
        'refresh_token_expiry': 2592000,
      },
      'token': {
        'access_token_expiry': 3600,
        'refresh_token_expiry': 2592000,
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
  };
}`

const retrievingExample = `// Auth facade (typically used in controllers/middleware)
final user = Auth(request).user;
final id = Auth(request).id;

if (Auth(request).check) {
  // User is authenticated
}

// Request extension helpers
if (request.isAuthenticated) {
  final email = request.userEmail;
  final isAdmin = request.isAdmin;
}
`;

const authManagerExample = `import 'package:khadem/modules/auth.dart';

final auth = AuthManager();

// Attempt login (uses default guard/provider)
final result = await auth.attempt({
  'email': 'user@example.com',
  'password': 'secret',
});

// Verify token
final user = await auth.user(result.accessToken);

// Refresh tokens
final refreshed = await auth.refresh(result.refreshToken);

// Logout
await auth.logout(result.accessToken);

// Use custom guard
final adminAuth = AuthManager(guard: 'web');
await adminAuth.attempt({
  'email': 'admin@example.com',
  'password': 'secret',
});
`;

const routeExample = `router.get('/profile', ProfileController.show)
    .middleware(['auth']);

// Or apply middleware directly with an instance:
// router.get('/admin', AdminController.index)
//     .middleware([AuthMiddleware.bearer().withRoles(['admin'])]);
`;

const middlewareExample = `import 'package:khadem/modules/auth.dart';

// Bearer token auth
final authBearer = AuthMiddleware.bearer();

// API key auth
final apiKey = AuthMiddleware.apiKey('X-API-KEY');

// Basic auth
final basic = AuthMiddleware.basic(realm: 'My App');

// Role/permission checks
final adminOnly = AuthMiddleware.bearer()
    .withRoles(['admin'])
    .withPermissions(['users.manage']);
`;

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/advanced-features/exceptions', title: 'Exceptions' },
    { label: 'Next', path: '/docs/v2.0/auth-security/guards', title: 'Guards' }
]

definePageMeta({
    layout: 'docs'
})
</script>