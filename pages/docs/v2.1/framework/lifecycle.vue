<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Application Lifecycle
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        From the initial bootstrap to processing the final HTTP response, understand the journey of a Khadem
        application.
      </p>
    </header>

    <section>
      <h2 id="bootstrap" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Bootstrap</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Application startup begins at the entry point, typically in <code>lib/main.dart</code>. A custom
        <code>bin/server.dart</code> entrypoint is optional.
      </p>
      <CodeBlock :code="bootstrapCode" language="dart" />
      <p class="text-gray-600 dark:text-gray-300 mt-4">
        When <code>Kernel.bootstrap()</code> is called, the framework initializes the <strong>Service Container</strong>
        and loads the core configuration.
      </p>
    </section>

    <section>
      <h2 id="providers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Service Providers</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        This is the most critical phase. The kernel iterates through all configured providers (in
        <code>AppServiceProvider</code> and others) and performs two actions:
      </p>

      <div class="space-y-4">
        <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border-l-4 border-blue-500">
          <h3 class="font-bold text-gray-900 dark:text-white">Register Phase</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Providers register bindings in the container (e.g., "When I ask for <code>AuthService</code>, give me this
            instance"). Logic here should be lazy and side-effect free.
          </p>
        </div>
        <div class="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border-l-4 border-green-500">
          <h3 class="font-bold text-gray-900 dark:text-white">Boot Phase</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            After all providers are registered, the <code>boot()</code> method is called. This is where you can access
            other services (e.g., register event listeners now that the EventService is registered).
          </p>
        </div>
      </div>
    </section>

    <section>
      <h2 id="request-handling" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Request Handling</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Once the application is booted, it is ready to handle requests.
      </p>
      <ol class="relative border-l border-gray-200 dark:border-gray-800 ml-3 space-y-6">
        <li class="ml-6">
          <span
            class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 dark:bg-blue-900">
            <svg class="w-3 h-3 text-blue-800 dark:text-blue-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 16 12">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M1 5.917 5.724 10.5 15 1.5" />
            </svg>
          </span>
          <h3 class="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">Global Middleware</h3>
          <p class="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">The request passes through global
            middleware (e.g., Dynamic App URL, CORS, Logging, Locale).</p>
        </li>
        <li class="ml-6">
          <span
            class="absolute flex items-center justify-center w-6 h-6 bg-gray-200 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 dark:bg-gray-700">
            <svg class="w-3 h-3 text-gray-800 dark:text-gray-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 16 12">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M1 5.917 5.724 10.5 15 1.5" />
            </svg>
          </span>
          <h3 class="mb-1 text-lg font-semibold text-gray-900 dark:text-white">Routing</h3>
          <p class="text-base font-normal text-gray-500 dark:text-gray-400">The Router matches the URL to a defined
            route definition.</p>
        </li>
        <li class="ml-6">
          <span
            class="absolute flex items-center justify-center w-6 h-6 bg-gray-200 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 dark:bg-gray-700">
            <svg class="w-3 h-3 text-gray-800 dark:text-gray-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 16 12">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M1 5.917 5.724 10.5 15 1.5" />
            </svg>
          </span>
          <h3 class="mb-1 text-lg font-semibold text-gray-900 dark:text-white">Route Middleware</h3>
          <p class="text-base font-normal text-gray-500 dark:text-gray-400">Specific middleware attached to the route
            runs (for example, authentication middleware).
          </p>
        </li>
        <li class="ml-6">
          <span
            class="absolute flex items-center justify-center w-6 h-6 bg-gray-200 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 dark:bg-gray-700">
            <svg class="w-3 h-3 text-gray-800 dark:text-gray-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 16 12">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M1 5.917 5.724 10.5 15 1.5" />
            </svg>
          </span>
          <h3 class="mb-1 text-lg font-semibold text-gray-900 dark:text-white">Controller Action</h3>
          <p class="text-base font-normal text-gray-500 dark:text-gray-400">Your controller method is executed and
            returns a result.</p>
        </li>
      </ol>
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const bootstrapCode = `import 'bootstrap/server.dart' as app;

void main(List<String> args) => app.run(args);

// In lib/bootstrap/server.dart:
Future<void> run(List<String> args) async {
  // 1. Bootstrap Kernel (Registers Providers)
  await Kernel.bootstrap();

  // 2. Start HTTP & Socket Servers
  await Future.wait([
    _startHttpServer(httpPort),
    _startSocketServer(socketPort),
  ]);
}`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/framework/architecture', title: 'Architecture' },
  { label: 'Next', path: '/docs/v2.1/framework/modules', title: 'Modules & Packages' }
]

definePageMeta({
  layout: 'docs'
})
</script>
