<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
        Configuration
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem uses <code>ConfigInterface</code> and static Dart map configuration for fast, type-safe access.
      </p>
    </header>

    <section>
      <h2 id="system">Config system basics</h2>
      <p>
        Configuration is defined as static Dart maps under <code>lib/config/</code>.
        The bootstrap process loads these maps into the framework via
        <code>Khadem.loadConfigs()</code>.
      </p>
      <p>
        The configuration registry is a map of top-level sections (e.g. <code>app</code>,
        <code>database</code>, <code>cache</code>), and values can be read using dot
        notation (e.g. <code>app.name</code>).
      </p>
      <CodeBlock :code="systemExample" language="dart" />
    </section>

    <section>
      <h2 id="overrides">Environment variables</h2>
      <p>Use the <code>env</code> helper to load values from your <code>.env</code> file.</p>
      <CodeBlock :code="overrideExample" language="dart" />
    </section>

    <section>
      <h2 id="runtime">Runtime access</h2>
      <p>You can access configuration values anywhere using the <code>Config</code> facade.</p>
      <p>
        The facade supports dot notation keys and returns <code>null</code> when a key
        is missing (unless you use <code>Config.getOrFail</code>).
      </p>
      <CodeBlock :code="runtimeExample" language="dart" />
    </section>

    <section>
      <h2 id="overrides-runtime">Runtime overrides</h2>
      <p>
        Khadem supports changing configuration at runtime via <code>Config.set</code>,
        and also supports stacking overrides with <code>Config.push</code> /
        <code>Config.pop</code>.
      </p>
      <CodeBlock :code="overrideRuntimeExample" language="dart" />
    </section>

    <section>
      <h2 id="json-config">JSON config files (optional)</h2>
      <p>
        While Khadem defaults to Dart map configuration, you can also use the built-in
        <code>ConfigSystem</code> implementation to load JSON config files from a
        <code>config/</code> directory.
      </p>
      <CodeBlock :code="jsonConfigExample" language="dart" />
    </section>

  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const systemExample = `// lib/bootstrap/kernel.dart
class Kernel {
  static Map<String, Map<String, dynamic>> get configs => AppConfig.configs;

  static Future<void> bootstrap() async {
    Khadem.register(allProviders);

    // Load configurations into the framework
    Khadem.loadConfigs(configs);

    await Khadem.boot();
  }
}

// lib/config/app.dart
class AppConfig {
  static final env = Khadem.env;

  static Map<String, Map<String, dynamic>> get configs => {
        'app': {
          'name': env.getOrDefault('APP_NAME', 'Khadem App'),
          'debug': env.getBool('APP_DEBUG', defaultValue: false),
        },
        'database': DatabaseConfig.config,
      };
}
`
const overrideExample = `// .env
APP_NAME="My Awesome App"
APP_DEBUG=true`

const runtimeExample = `import 'package:khadem/support.dart' show Config;

// Get using dot notation
final appName = Config.get<String>('app.name');

// Provide a default when missing
final debug = Config.get<bool>('app.debug', false);

// Get a full section
final databaseConfig = Config.section('database');
`;

const overrideRuntimeExample = `import 'package:khadem/support.dart' show Config;

// Override a value at runtime
Config.set('app.name', 'My Temporary App');

// Push an override and later pop it
Config.push('app.name', 'Overridden App');
// ... use the value ...
Config.pop('app.name');
`;

const jsonConfigExample = `import 'package:khadem/core/config/config_system.dart';

// Load config from config/*.json and config/<env>/*.json
final config = ConfigSystem(
  configPath: 'config',
  environment: 'development',
  useCache: true,
  cacheTtl: const Duration(minutes: 5),
);

final appName = config.get<String>('app.name');
`;

const pagination = [
  { label: 'Previous', path: '/docs/v2.0/advanced-features/cache', title: 'Caching' },
  { label: 'Next', path: '/docs/v2.0/advanced-features/events', title: 'Events & Listeners' }
]
definePageMeta({
  layout: 'docs'
})
</script>
