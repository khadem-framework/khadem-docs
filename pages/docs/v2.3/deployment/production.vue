<template>
  <div class="space-y-10">
    <header
      class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Deployment</p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Production</h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">Run Khadem with production
        environment settings, compiled binaries, and persistent storage.</p>
    </header>

    <section>
      <h2 id="env">Environment setup</h2>
      <CodeBlock :code="envExample" language="bash" />
    </section>

    <section>
      <h2 id="config-overrides">Environment-specific config overrides</h2>
      <p>Khadem loads base config from <code>config/*.json</code> and applies overrides from
        <code>config/production/*.json</code> when <code>APP_ENV=production</code>.
      </p>
      <CodeBlock :code="configOverrideExample" language="json" />
    </section>

    <section>
      <h2 id="process">Build and process management</h2>
      <p>Khadem includes a build command out-of-the-box that scaffolds a production-ready Dockerfile and
        docker-compose.yml tailored for your specific services dependencies.</p>
      <CodeBlock :code="processExample" language="bash" />
    </section>

    <section>
      <h2 id="storage">Persistent storage</h2>
      <CodeBlock :code="storageExample" language="bash" />
    </section>

    <section>
      <h2 id="tls-and-compression">Native TLS, Compression &amp; Zero-Downtime Rolling Restarts (v2.3)</h2>
      <p>Configure native HTTPS with ALPN via <code>TlsConfig</code>, enable negotiated <code>gzip</code>/<code>deflate</code> streaming compression via <code>CompressionMiddleware</code>, and replace worker isolates without dropping in-flight requests using <code>ServerCluster.rollingRestart()</code>.</p>
      <CodeBlock :code="clusterExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const envExample = `export APP_ENV=production
export APP_DEBUG=false
export APP_URL=https://example.com
export APP_PORT=9000
export SOCKET_PORT=8080`

const configOverrideExample = `{
  "default": "daily",
  "channels": {
    "daily": {
      "driver": "daily",
      "path": "storage/logs/khadem.log",
      "level": "info",
      "days": 14
    },
    "console": {
      "driver": "console",
      "level": "error",
      "colorize": false
    }
  }
}`

const processExample = `# For a basic native build:
dart pub get
dart compile exe lib/main.dart -o bin/server
./bin/server --port=9000 --socket-port=8080

# Recommended Docker setup:
khadem build --services=mysql,redis
docker compose up -d --build`

const storageExample = `# Public files symlink (run once per release)
khadem storage:link

# Persist important runtime directories
storage/logs/
storage/database/
storage/app/public/`

const clusterExample = `import 'package:khadem/http.dart';
import 'package:khadem/support.dart';

void configureWorker(Server server) {
  server.applyMiddleware([
    CompressionMiddleware(minLength: 1024),
  ]);
}

Future<void> main() async {
  final cluster = ServerCluster(
    port: 443,
    instances: 4,
    tls: TlsConfig.fromFiles(
      certificateChainPath: '/etc/ssl/certs/fullchain.pem',
      privateKeyPath: '/etc/ssl/private/privkey.pem',
    ),
    drainTimeout: const Duration(seconds: 15),
    onInit: configureWorker,
  );

  await cluster.start();
  // Later, perform zero-downtime sequential worker replacement:
  // await cluster.rollingRestart();
}`

const pagination = [
  { label: 'Previous', path: '/docs/v2.3/dev-tools/logging', title: 'Logging' },
  { label: 'Next', path: '/docs/v2.3/deployment/monitoring', title: 'Monitoring' }
]

definePageMeta({
  layout: 'docs'
})
</script>
