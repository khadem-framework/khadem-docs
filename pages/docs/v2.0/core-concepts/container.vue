<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Service Container
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem provides a type-safe IoC container with singleton, lazy singleton, and contextual bindings.
      </p>
    </header>

    <section>
      <h2 id="binding" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Binding Services</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Bind abstract contracts to concrete implementations. The names below are illustrative examples.
      </p>
      <CodeBlock :code="bindingExample" language="dart" />
    </section>

    <section>
      <h2 id="resolve" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Resolving Services</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Resolve instances using the <code>resolve</code> method.
      </p>
      <CodeBlock :code="resolveExample" language="dart" />
    </section>

    <section>
      <h2 id="context" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Contextual Bindings</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Define different implementations based on the resolution context.
      </p>
      <CodeBlock :code="contextExample" language="dart" />
    </section>

    <section>
      <h2 id="instance" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Binding Existing Instances</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Register an already-created instance when you need full control over initialization.
      </p>
      <CodeBlock :code="instanceExample" language="dart" />
    </section>

    <section>
      <h2 id="safety" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Safety Helpers</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Check whether a binding exists before resolving, or use <code>Khadem.make</code> for convenient access.
      </p>
      <CodeBlock :code="safetyExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const bindingExample = `final container = Khadem.container;

// Transient binding (new instance every time)
container.bind<Notifier>((c) => EmailNotifier());

// Singleton binding (same instance)
container.singleton<OrderService>((c) => OrderService(c.resolve<Notifier>()));

// Lazy singleton (created on first use)
container.lazySingleton<ReportGenerator>((c) => ReportGenerator());`

const resolveExample = `final service = container.resolve<OrderService>();
final notifier = container.resolve<Notifier>();

// Convenience wrapper around container.resolve<T>()
final reports = Khadem.make<ReportGenerator>();`

const contextExample = `container.bindWhen<PaymentGateway>(
  'sandbox',
  (c) => SandboxGateway(),
);

container.bindWhen<PaymentGateway>(
  'production',
  (c) => LiveGateway(),
);

// Resolve specific implementation
final sandboxGateway = container.resolve<PaymentGateway>('sandbox');`

const instanceExample = `final settings = AppSettings(appName: 'Khadem Docs');
container.instance<AppSettings>(settings);

final sameSettings = container.resolve<AppSettings>();`

const safetyExample = `if (container.has<OrderService>()) {
  final service = container.resolve<OrderService>();
}

// Or directly through Khadem
final notifier = Khadem.make<Notifier>();`

const pagination = [
  { label: 'Previous', path: '/docs/v2.0/core-concepts/validation', title: 'Validation' },
  { label: 'Next', path: '/docs/v2.0/core-concepts/service-providers', title: 'Service Providers' }
]

definePageMeta({
  layout: 'docs'
})
</script>
