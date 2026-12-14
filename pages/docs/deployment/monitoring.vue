<template>
  <div class="space-y-10">
    <header
      class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Deployment</p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Monitoring</h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">Track logs, queue worker failures,
        and scheduler execution stats to keep production healthy.</p>
    </header>

    <section>
      <h2 id="logging">Logging and alerts</h2>
      <CodeBlock :code="loggingExample" language="dart" />
    </section>

    <section>
      <h2 id="queue">Queue worker hooks</h2>
      <CodeBlock :code="queueExample" language="dart" />
    </section>

    <section>
      <h2 id="scheduler">Scheduler stats</h2>
      <CodeBlock :code="schedulerExample" language="dart" />
    </section>

    <section>
      <h2 id="alerts">Practical alert triggers</h2>
      <CodeBlock :code="alertsExample" language="text" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const loggingExample = `import 'package:khadem/support.dart' show Log;

Log.info('Worker started', context: {'service': 'email'});
Log.warning('Retrying job', context: {'attempt': 2});
Log.channel('audit').info('Admin signed in', context: {'user_id': 7});`

const queueExample = `import 'package:khadem/khadem.dart' show Khadem;
import 'package:khadem/support.dart' show Log;

Khadem.queue.startWorker(
  maxJobs: 500,
  delay: Duration(seconds: 1),
  onError: (error, stack) {
    Log.error('Queue worker crash', context: {'error': error.toString()}, stackTrace: stack);
  },
  onJobError: (job, error, stack) {
    Log.warning('Job failed', context: {'job': job.runtimeType.toString(), 'error': error.toString()}, stackTrace: stack);
  },
);`

const schedulerExample = `import 'package:khadem/khadem.dart' show Khadem;
import 'package:khadem/support.dart' show Log;

final stats = Khadem.scheduler.getStats();

stats.forEach((name, info) {
  Log.info('Scheduler task status', context: {
    'task': name,
    'status': info.status.name,
    'successCount': info.successCount,
    'failureCount': info.failureCount,
    'lastRun': info.lastRun?.toIso8601String(),
    'nextRun': info.nextRun?.toIso8601String(),
  });
});`

const alertsExample = `- Trigger warning when queue job failures spike in a 5-minute window.
- Trigger critical alert when worker onError fires repeatedly.
- Trigger warning when scheduler failureCount increases for any task.
- Track stale scheduler tasks (nextRun missing or far behind expected cadence).`

const pagination = [
  { label: 'Previous', path: '/docs/deployment/observability', title: 'Observability & Telemetry' }
]

definePageMeta({
  layout: 'docs'
})
</script>
