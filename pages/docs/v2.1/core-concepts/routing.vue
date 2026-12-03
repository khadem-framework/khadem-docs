<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Routing</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Define your application's HTTP endpoints. Routes map URLs to controller actions or closures.
      </p>
    </header>

    <section>
      <h2 id="basics" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Basic Routing</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Routes are defined in <code>lib/routes/web.dart</code>. The <code>registerRoutes</code> function receives a
        <code>Router</code> instance.
      </p>
      <CodeBlock :code="basicRouting" language="dart" />
    </section>

    <section>
      <h2 id="methods" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">HTTP Methods</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The router provides methods for all standard HTTP verbs:
      </p>
      <CodeBlock :code="methodsExample" language="dart" />
    </section>

    <section>
      <h2 id="parameters" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Route Parameters</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Capture segments of the URI using the <code>:param</code> syntax. You can access these in your controller.
      </p>
      <CodeBlock :code="paramsExample" language="dart" />
    </section>

    <section>
      <h2 id="groups" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Route Groups</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Groups allow you to share attributes like prefixes and middleware across a set of routes.
      </p>
      <CodeBlock :code="groupExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const basicRouting = `import 'package:khadem/routing.dart';
import '../app/http/controllers/home_controller.dart';

void registerRoutes(Router router) {
  // Using a controller method (static or instance)
  router.get('/', HomeController.home);

  // Using a closure
  router.get('/ping', (req, res) {
    return res.send('pong');
  });
}`

const methodsExample = `router.get('/posts', PostController.index);
router.post('/posts', PostController.store);
router.put('/posts/:id', PostController.update);
router.delete('/posts/:id', PostController.destroy);`

const paramsExample = `// Definition
router.get('/users/:id', UserController.show);

// In Controller
Future<void> show(Request req, Response res) async {
  final id = req.param('id'); // String?
  // or
  final userId = req.paramInt('id'); // int?
  
  res.json({'id': userId});
}`

const groupExample = `router.group(
  prefix: '/api/v1',
  middleware: [
    Middleware((req, res, next) async {
      await next();
    }, name: 'api'),
  ],
  routes: (router) {
    router.get('/users', UserController.index);
    router.get('/users/:id', UserController.show);
  }
);`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/framework/modules', title: 'Packages & Extensions' },
  { label: 'Next', path: '/docs/v2.1/core-concepts/middleware', title: 'Middleware' }
]

definePageMeta({
  layout: 'docs'
})
</script>
