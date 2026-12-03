<template>
  <div class="space-y-10">
    <header
      class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Developer Tools</p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Logging</h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">Configure channels and handlers
        for console and file logging.</p>
    </header>

    <section>
      <h2 id="usage">Basic usage</h2>
      <CodeBlock :code="usageExample" language="dart" />
    </section>

    <section>
      <h2 id="levels">Log levels</h2>
      <CodeBlock :code="levelsExample" language="text" />
    </section>

    <section>
      <h2 id="channels">Channels</h2>
      <p>Channels map to handlers. Use <code>stack</code> to combine existing channels.</p>
      <CodeBlock :code="channelsExample" language="json" />
    </section>

    <section>
      <h2 id="drivers">Supported drivers</h2>
      <CodeBlock :code="driversExample" language="text" />
    </section>

    <section>
      <h2 id="file-options">File channel options</h2>
      <CodeBlock :code="fileOptionsExample" language="json" />
    </section>

    <section>
      <h2 id="middleware">Request logging middleware</h2>
      <p>Add <code>LoggingMiddleware()</code> to your global middleware list.</p>
      <CodeBlock :code="middlewareExample" language="dart" />
    </section>

    <section>
      <h2 id="legacy">Legacy configuration</h2>
      <p>Khadem still supports legacy <code>logging.handlers</code> configuration for backward compatibility.</p>
      <CodeBlock :code="legacyExample" language="json" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const usageExample = `import 'package:khadem/support.dart' show Log;

Log.debug('Debugging payload', context: {'request_id': 'req_123'});
Log.info('Service started');
Log.warning('Cache miss spike detected');
Log.error('Failed to connect', context: {'host': 'db.internal'});
Log.critical('Payment webhook signature invalid');

Log.channel('audit').info('Profile updated', context: {'user_id': 42});`

const levelsExample = `debug < info < warning < error < critical`

const channelsExample = `{
  "minimum_level": "debug",
  "default": "app",
  "channels": {
    "app": {
      "driver": "stack",
      "channels": ["console", "file"]
    },
    "console": {
      "driver": "console",
      "level": "debug"
    },
    "file": {
      "driver": "daily",
      "path": "storage/logs/app.log",
      "max_backups": 5,
      "format_json": true,
      "rotate_on_size": true,
      "max_size": 5242880
    }
  }
}`

const driversExample = `stack: combine handlers from existing channels
console: write to stdout/stderr
single: write to a single file
daily: file writer with rotation support`

const fileOptionsExample = `{
  "driver": "daily",
  "path": "storage/logs/app.log",
  "level": "info",
  "format_json": true,
  "rotate_on_size": true,
  "rotate_daily": true,
  "max_size": 5242880,
  "max_backups": 5
}`

const middlewareExample = `import 'package:khadem/contracts.dart' show Middleware;
import 'package:khadem/support.dart' show LoggingMiddleware;

static List<Middleware> get middleware => [
  LoggingMiddleware(),
];`

const legacyExample = `{
  "minimum_level": "debug",
  "handlers": {
    "file": {
      "enabled": true,
      "driver": "single",
      "path": "storage/logs/app.log",
      "level": "debug"
    },
    "console": {
      "enabled": true,
      "driver": "console",
      "colorize": true,
      "level": "debug"
    }
  }
}`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/dev-tools/cli', title: 'CLI' },
  { label: 'Next', path: '/docs/v2.1/deployment/production', title: 'Production' }
]


definePageMeta({
  layout: 'docs'
})
</script>
