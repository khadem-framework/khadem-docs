<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Service
                Providers</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Service providers are the central place of all Khadem application bootstrapping. Your own application,
                as well as all of Khadem's core services, are bootstrapped via providers.
            </p>
        </header>

        <section>
            <h2 id="define" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining Providers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                All service providers extend the <code>ServiceProvider</code> class. The <code>register</code> method
                is required, while <code>boot</code> is optional.
            </p>
            <CodeBlock :code="providerExample" language="dart" />
        </section>

        <section>
            <h2 id="lifecycle" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Provider Lifecycle</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Providers run in two phases: <code>register</code> first (bind services), then <code>boot</code>
                after all providers are registered.
            </p>
            <CodeBlock :code="lifecycleExample" language="dart" />
        </section>

        <section>
            <h2 id="register" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Registering Providers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                All service providers are registered in the <code>Kernel</code> class located in
                <code>lib/bootstrap/kernel.dart</code>.
            </p>
            <CodeBlock :code="registerExample" language="dart" />
        </section>

        <section>
            <h2 id="core-provider" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Core Provider Behavior
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The <code>CoreServiceProvider</code> registers foundational services like environment, config, router,
                logger, events, storage, and middleware pipeline. It is loaded through the kernel's
                <code>coreProviders</code> list.
            </p>
        </section>

        <section>
            <h2 id="deferred" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Deferred Providers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can defer provider loading by overriding <code>isDeferred</code> and declaring the provided service
                types in <code>provides</code>.
            </p>
            <CodeBlock :code="deferredExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const providerExample = `import 'package:khadem/support.dart' show Log;

class AppServiceProvider extends ServiceProvider {
  @override
  void register(ContainerInterface container) {
    // Bind services into the container
    container.singleton<UserService>((c) => UserService(c.resolve()));
  }

  @override
  Future<void> boot(ContainerInterface container) async {
    // Perform post-registration booting of services
        Log.info('App services booted');
  }
}`

const registerExample = `// lib/bootstrap/kernel.dart

static List<ServiceProvider> get applicationProviders => [
  AppServiceProvider(),
  AppEventServiceProvider(),
  // Add yours here
  PaymentServiceProvider(),
];`

const lifecycleExample = `// register(): bind dependencies only
@override
void register(ContainerInterface container) {
    container.lazySingleton<PaymentGateway>((c) => PaymentGateway());
}

// boot(): use services after all providers are registered
@override
Future<void> boot(ContainerInterface container) async {
    if (container.has<PaymentGateway>()) {
        container.resolve<PaymentGateway>();
    }
}`

const deferredExample = `class ReportProvider extends ServiceProvider {
    @override
    bool get isDeferred => true;

    @override
    List<Type> get provides => [ReportService];

    @override
    void register(ContainerInterface container) {
        container.singleton<ReportService>((c) => ReportService());
    }
}`

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/core-concepts/container', title: 'Service Container' },
    { label: 'Next', path: '/docs/v2.1/framework/architecture', title: 'Framework Architecture' }
]

definePageMeta({
    layout: 'docs'
})
</script>