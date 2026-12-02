<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Middleware</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Middleware provides a convenient mechanism for inspecting and filtering HTTP requests entering your application.
      </p>
    </header>

    <section>
      <h2 id="concept" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">What is Middleware?</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Middleware "intercepts" requests. Common uses include:
      </p>
      <ul class="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400 ml-4 mb-4">
        <li>Verifying authentication tokens.</li>
        <li>Logging incoming requests.</li>
        <li>Adding CORS headers.</li>
        <li>Transforming request data.</li>
      </ul>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Each middleware can pass execution to the next layer or stop it (e.g., returning a 401 Unauthorized response).
      </p>
    </section>

    <section>
      <h2 id="defining" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining Middleware</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Create a class that implements the <code>Middleware</code> contract, or use inline middleware in routes.
      </p>
      <CodeBlock :code="definition" language="dart" />
    </section>

    <section>
      <h2 id="priority" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Execution Order</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Middleware is executed by priority. The pipeline order is:
        <code>global → routing → auth → preprocessing → business → terminating</code>.
      </p>
      <CodeBlock :code="priorityExample" language="dart" />
    </section>

    <section>
      <h2 id="global" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Global Middleware</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Middleware listed in the <code>Kernel</code> class in <code>lib/bootstrap/kernel.dart</code> run on
        <strong>every</strong> request.
      </p>
      <CodeBlock :code="kernelExample" language="dart" />
    </section>

    <section>
      <h2 id="route-specific" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Route Middleware</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        To assign middleware to specific routes, pass them to the route definition or group.
      </p>
      <CodeBlock :code="routeMiddleware" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const definition = `import 'package:khadem/contracts.dart';

class CheckUserAgeMiddleware implements Middleware {
  @override
  String get name => 'check-user-age';

  @override
  MiddlewarePriority get priority => MiddlewarePriority.auth;

  @override
  MiddlewareHandler get handler => (req, res, next) async {
    if ((req.getInt('age') ?? 0) < 18) {
      res.status(403).json({'message': 'Must be 18+'});
      return;
    }

    await next();
  };
}`

const kernelExample = `// lib/bootstrap/kernel.dart

static List<Middleware> get middleware => [
  DynamicAppUrlMiddleware(),
  CorsMiddleware(),
  LoggingMiddleware(),
  SetLocaleMiddleware(),
  // Add yours here
  CheckUserAgeMiddleware(),
];`

const routeMiddleware = `// In routes/web.dart

router.get(
  '/admin/profile', 
  AdminController.profile,
  middleware: [
    Middleware((req, res, next) async {
      if (req.bearerToken == null) {
        res.unauthorized().json({'message': 'Unauthorized'});
        return;
      }
      await next();
    }, name: 'auth', priority: MiddlewarePriority.auth),
  ]
);

// Or via Group
router.group(
  prefix: '/admin',
  middleware: [
    Middleware((req, res, next) async {
      await next();
    }, name: 'admin-group', priority: MiddlewarePriority.routing),
  ],
  routes: (admin) {
    admin.get('/dashboard', AdminController.dashboard);
  }
);`

const priorityExample = `Middleware((req, res, next) async {
  // runs early
  await next();
}, name: 'request-logger', priority: MiddlewarePriority.global);

Middleware((req, res, next) async {
  // runs later
  await next();
}, name: 'auth-check', priority: MiddlewarePriority.auth);`

const pagination = [
  { label: 'Previous', path: '/docs/v2.2/core-concepts/routing', title: 'Routing' },
  { label: 'Next', path: '/docs/v2.2/core-concepts/request', title: 'Request' }
]

definePageMeta({
  layout: 'docs'
})
</script>
