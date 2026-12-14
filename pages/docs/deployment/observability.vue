<template>
  <div class="space-y-10">
    <header
      class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-sky-50 to-indigo-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8"
    >
      <p class="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
        Deployment &amp; Telemetry
      </p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
        Observability &amp; Telemetry (v2.4)
      </h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">
        Monitor production workloads with OpenTelemetry distributed tracing (OTLP/HTTP), correlation IDs across
        JSON logs, Prometheus <code>/metrics</code>, and Kubernetes-ready <code>/health</code> probes.
      </p>
    </header>

    <section>
      <h2 id="middleware-and-endpoints">Wiring Middleware, Metrics &amp; Health Probes</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Import <code>package:khadem/observability.dart</code> and <code>package:khadem/support.dart</code> to wire
        <code>RequestIdMiddleware</code>, <code>TracingMiddleware</code>, <code>MetricsMiddleware</code>, and built-in
        <code>serveMetrics</code> / <code>serveHealth</code> router extensions.
      </p>
      <CodeBlock :code="serverWiringExample" language="dart" />
    </section>

    <section>
      <h2 id="otlp-tracing">OpenTelemetry OTLP/HTTP Export &amp; Custom Spans</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Configure <code>OtlpHttpSpanExporter</code> to export W3C <code>traceparent</code> spans to any OpenTelemetry
        Collector, Jaeger, Grafana Tempo, or Honeycomb endpoint, and wrap critical operations in <code>tracer.trace</code>.
      </p>
      <CodeBlock :code="otlpExample" language="dart" />
    </section>

    <section>
      <h2 id="correlation-logging">Correlation Context &amp; Structured JSON Logs</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        When <code>RequestIdMiddleware</code> and <code>TracingMiddleware</code> run in the pipeline,
        <code>JsonLogFormatter</code> automatically enriches every structured log line with
        <code>request_id</code>, <code>trace_id</code>, and <code>span_id</code> from
        <code>CorrelationContext.current</code>.
      </p>
      <CodeBlock :code="loggingExample" language="dart" />
    </section>

    <section>
      <h2 id="prometheus-metrics">Custom Prometheus Counters, Gauges &amp; Histograms</h2>
      <CodeBlock :code="metricsExample" language="dart" />
    </section>

    <section>
      <h2 id="kubernetes-health">Kubernetes Liveness &amp; Readiness Probes</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        <code>router.serveHealth(manager: health)</code> registers <code>/health</code>,
        <code>/health/live</code>, and <code>/health/ready</code>, automatically returning HTTP <code>200</code> when
        healthy or <code>503</code> when any readiness check fails or times out.
      </p>
      <CodeBlock :code="healthExample" language="dart" />
    </section>
  </div>
</template>

<script setup lang="ts">
const serverWiringExample = `import 'package:khadem/khadem.dart';
import 'package:khadem/observability.dart';
import 'package:khadem/support.dart';

final exporter = OtlpHttpSpanExporter(
  endpoint: Uri.parse('http://otel-collector:4318/v1/traces'),
  serviceName: 'orders-api',
  serviceVersion: '2.4.0',
);
final tracer = Tracer(exporter: exporter);
final metrics = MetricsRegistry();
final health = HealthCheckManager()
  ..registerCallback(
    'loop',
    () => const HealthCheckResult.healthy(message: 'Event loop alive'),
    probe: HealthProbeKind.liveness,
  )
  ..register(DatabaseHealthCheck(connection: () => Khadem.db.connection()))
  ..register(CacheHealthCheck(cache: () => Khadem.cache));

final server = Server();
server.applyMiddleware([
  RequestIdMiddleware(),
  TracingMiddleware(
    tracer: tracer,
    excludedPrefixes: const ['/metrics', '/health'],
  ),
  MetricsMiddleware(registry: metrics),
]);

final router = server.router;
router.serveMetrics(registry: metrics);
router.serveHealth(manager: health);`

const otlpExample = `await tracer.trace('checkout.process', (span) async {
  span.setAttribute('cart.items', 3);
  span.setAttribute('currency', 'USD');
  await processOrder();
});

// Flush buffered spans gracefully on shutdown
await tracer.shutdown();`

const loggingExample = `import 'package:khadem/logging.dart';

final logger = Logger()
  ..addHandler(ConsoleLogHandler(formatter: const JsonLogFormatter()));

// Emits JSON with timestamp, level, message, request_id, trace_id, span_id, and context
logger.info('Order confirmed', context: {'order_id': 42});`

const metricsExample = `final jobsCounter = metrics.counter(
  'jobs_processed_total',
  help: 'Total background jobs processed',
);
jobsCounter.inc(1, {'queue': 'emails'});

final queueDepth = metrics.gauge('queue_depth', help: 'Pending jobs');
queueDepth.set(12, {'queue': 'emails'});

final latency = metrics.histogram(
  'job_duration_seconds',
  help: 'Job latency in seconds',
  buckets: [0.05, 0.25, 1.0, 5.0],
);
latency.observe(0.18, {'queue': 'emails'});`

const healthExample = `# Kubernetes pod probe configuration
livenessProbe:
  httpGet:
    path: /health/live
    port: 9000
readinessProbe:
  httpGet:
    path: /health/ready
    port: 9000`

const pagination = [
  { label: 'Previous', path: '/docs/deployment/production', title: 'Production' },
  { label: 'Next', path: '/docs/deployment/monitoring', title: 'Monitoring' }
]

definePageMeta({
  layout: 'docs'
})
</script>
