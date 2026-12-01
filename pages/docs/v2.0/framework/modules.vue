<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Modules & Packages
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Extend Khadem's functionality by organizing your code into modules or using third-party packages.
      </p>
    </header>

    <section>
      <h2 id="concept" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">The Modular Concept</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        In Khadem, a "Module" is essentially a collection of related services, configuration, and routes, bundled
        together by a <strong>Service Provider</strong>.
      </p>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The framework itself is composed of modules:
      </p>
      <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400 ml-4">
        <li><strong>Core</strong>: Routing, Container, Config.</li>
        <li><strong>Database</strong>: Eloquent-style ORM, Migrations, Seeders.</li>
        <li><strong>Auth</strong>: Authentication guards and providers.</li>
      </ul>
    </section>

    <section>
      <h2 id="creating-modules" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Creating a Module</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        To create a reusable module (e.g., specific billing logic), follow these steps:
      </p>
      <ol class="list-decimal list-inside space-y-4 text-gray-600 dark:text-gray-400 ml-4">
        <li>
          <strong>Create the structure</strong>: Group your logic in a dedicated folder or package.
        </li>
        <li>
          <strong>Define a Service Provider</strong>: This class will register your module's services with the main
          application container.
        </li>
        <li>
          <strong>Register the Provider</strong>: Add your provider to the <code>AppConfig</code> or main bootstrap
          logic.
        </li>
      </ol>

      <div class="mt-6">
        <CodeBlock :code="moduleExample" language="dart" />
      </div>
    </section>

    <section>
      <h2 id="packages" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Using Packages</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Since Khadem is built on Dart, you can use any package from <a href="https://pub.dev" target="_blank"
          class="text-blue-600 hover:underline">pub.dev</a>.
      </p>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        To integrate a third-party package into the Khadem lifecycle (e.g., a Redis client), simply wrap it in a Service
        Provider.
      </p>
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const moduleExample = `import 'package:khadem/khadem.dart';

class BillingServiceProvider extends ServiceProvider {
  @override
  void register(ContainerInterface container) {
    // Register the Billing service
    container.singleton<BillingService>((c) => StripeBillingService(
      apiKey: c.resolve<ConfigInterface>().get('billing.stripe_key'),
    ));
  }

  @override
  Future<void> boot(ContainerInterface container) async {
    // Perform boot actions like event listening
    Khadem.events.listen<OrderCreated>((event) {
        // ...
    });
  }
}`

const pagination = [
  { label: 'Previous', path: '/docs/v2.0/framework/lifecycle', title: 'Application Lifecycle' },
  { label: 'Next', path: '/docs/v2.0/core-concepts/routing', title: 'Routing' }
]

definePageMeta({
  layout: 'docs'
})
</script>
