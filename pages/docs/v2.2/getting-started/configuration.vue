<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Configuration</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem provides a flexible configuration system that combines environment variables, Dart configuration files,
        and runtime JSON overrides.
      </p>
    </header>

    <section>
      <h2 id="env" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Environment Variables</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Application secrets and environment-dependent values (like database credentials) should be stored in a
        <code>.env</code> file in the project root.
      </p>

      <CodeBlock :code="envExample" language="bash" />

      <div
        class="mt-4 p-4 rounded-lg border border-yellow-200 dark:border-yellow-900/50 bg-yellow-50 dark:bg-yellow-900/20 text-sm text-yellow-800 dark:text-yellow-200">
        <strong>Security Tip:</strong> Never commit your <code>.env</code> file to version control. Use
        <code>.env.example</code> for public templates.
      </div>
    </section>

    <section>
      <h2 id="dart-config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Dart Configuration</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The core configuration logic resides in <code>lib/config/</code>. These Dart files define the structure of your
        settings and map environment variables to application values.
      </p>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        For example, <code>lib/config/app.dart</code> might look like this:
      </p>
      <CodeBlock :code="dartConfigExample" language="dart" />
    </section>

    <section>
      <h2 id="accessing-config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Accessing Configuration
      </h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        You can access configuration values anywhere in your application using the <code>Config</code> facade.
      </p>
      <CodeBlock :code="accessExample" language="dart" />
    </section>

    <section>
      <h2 id="json-overrides" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">JSON Overrides</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        For runtime settings that might change without recompiling (like logging levels), Khadem looks for JSON files in
        the <code>config/</code> directory.
      </p>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Structure implies environment:
      </p>
      <CodeBlock :code="jsonStructure" language="bash" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const envExample = `APP_NAME=Khadem
APP_ENV=development
APP_DEBUG=true
APP_LOCALE=en
APP_PORT=9000
SOCKET_PORT=8080
# APP_URL=http://localhost:9000

DB_CONNECTION=sqlite
DB_DATABASE=storage/database/database.sqlite

# For MySQL
# DB_CONNECTION=mysql
# DB_HOST=localhost
# DB_PORT=3306
# DB_DATABASE=khadem_db
# DB_USER=khadem_user
DB_PASSWORD=`

const dartConfigExample = `import 'package:khadem/khadem.dart';

class AppConfig {
  static final env = Khadem.env;

  static Map<String, Map<String, dynamic>> get configs => {
    'app': {
      'url': env.getOrDefault('APP_URL', 'http://localhost:9000'),
      'env': env.getOrDefault('APP_ENV', 'production'),
      'locale': env.getOrDefault('APP_LOCALE', 'en'),
      'name': env.getOrDefault('APP_NAME', 'Khadem App'),
      'http_port': env.getInt('APP_PORT', defaultValue: 9000),
      'socket_port': env.getInt('SOCKET_PORT', defaultValue: 8080),
    },
  };
}`

const accessExample = `// explicit typing
final appName = Config.get<String>('app.name');

// with default value
final httpPort = Config.get<int>('app.http_port', 9000);

// checking existence
if (Config.has('mail.default')) {
  final defaultMailer = Config.get<String>('mail.default');
}`

const jsonStructure = `config/
  development/
    logging.json   # Loaded when APP_ENV=development
  production/
    logging.json   # Loaded when APP_ENV=production`

const pagination = [
  { label: 'Previous', path: '/docs/v2.2/getting-started/folder-structure', title: 'Folder Structure' },
  { label: 'Next', path: '/docs/v2.2/framework/architecture', title: 'Architecture' }
]

definePageMeta({
  layout: 'docs'
})
</script>
