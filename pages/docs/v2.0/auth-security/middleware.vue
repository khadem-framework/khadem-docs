<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Auth Middleware
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Middleware provide a convenient mechanism for inspecting and filtering HTTP requests entering your
                application.
            </p>
        </header>

        <section>
            <h2 id="using" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Using Auth Middleware</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem provides several middleware factories for common authentication patterns.
                You can attach them directly to routes.
            </p>
            <CodeBlock :code="middlewareExample" language="dart" />
        </section>

        <section>
            <h2 id="global" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Global Middleware</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Add middleware to <code>Kernel.middleware</code> to run it for every request.
            </p>
            <CodeBlock :code="globalMiddlewareExample" language="dart" />
        </section>

        <section>
            <h2 id="custom" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom Middleware Options</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can configure auth middleware for roles, permissions, and custom guard usage.
            </p>
            <CodeBlock :code="customMiddlewareExample" language="dart" />
        </section>

        <section>
            <h2 id="roles-permissions" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Roles & Permissions
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Auth middleware checks role/permission values from the authenticated user payload.
                The default implementation expects the user to include a <code>role</code> string and a
                <code>permissions</code> list in the auth payload (from <code>toAuthArray()</code>).
            </p>
            <CodeBlock :code="rolesPermissionsExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const middlewareExample = `import 'package:khadem/modules/auth.dart';

// Bearer-token (JWT) authentication
router.get('/profile', ProfileController.show, middleware: [
  AuthMiddleware.bearer(),
]);

// API key authentication
router.get('/internal', InternalController.index, middleware: [
  AuthMiddleware.apiKey('X-API-KEY'),
]);
`;

const globalMiddlewareExample = `import 'package:khadem/bootstrap/kernel.dart';
import 'package:khadem/modules/auth.dart';

// Add authentication middleware to every request
Kernel.middleware.add(AuthMiddleware.bearer());
`;

const customMiddlewareExample = `import 'package:khadem/modules/auth.dart';

// Require role/permission checks
final adminOnly = AuthMiddleware.bearer()
    .withRoles(['admin'])
    .withPermissions(['users.manage']);

router.get('/admin', AdminController.index, middleware: [adminOnly]);

// Use a specific guard (for example, web sessions)
router.get('/dashboard', DashboardController.index, middleware: [
  AuthMiddleware.bearer(guard: 'web'),
]);
`;

const rolesPermissionsExample = `// Expected shape of authenticated user payload
// (what toAuthArray() should return)
final userPayload = {
  'id': 123,
  'email': 'user@example.com',
  'role': 'admin',
  'permissions': ['users.manage', 'reports.view'],
};

// AuthMiddleware checks these fields when you call:
//   .withRoles(['admin'])
//   .withPermissions(['users.manage'])
`;
const pagination = [
    { label: 'Previous', path: '/docs/v2.0/auth-security/tokens', title: 'Tokens' },
    { label: 'Next', path: '/docs/v2.0/auth-security/security', title: 'Security' }
]

definePageMeta({
    layout: 'docs'
})
</script>