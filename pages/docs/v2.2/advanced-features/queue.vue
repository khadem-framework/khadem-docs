<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Queues</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Queues allow you to defer the processing of a time consuming task, such as sending an email, until a
                later time.
            </p>
        </header>

        <section>
            <h2 id="drivers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Supported drivers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem supports multiple drivers out-of-the-box:
            </p>
            <ul class="list-disc list-inside text-gray-600 dark:text-gray-300 mb-4">
                <li><code>memory</code> (default) — in-memory queue for development/testing</li>
                <li><code>file</code> — persistent queue stored on disk</li>
                <li><code>redis</code> — Redis-backed queue for distributed systems</li>
                <li><code>sync</code> — executes jobs immediately (useful for testing)</li>
            </ul>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Queue drivers are configured in <code>lib/config/queue.dart</code>. The system
                automatically registers drivers during bootstrap.
            </p>
        </section>

        <section>
            <h2 id="creating-jobs" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Creating jobs</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Jobs are classes that extend <code>QueueJob</code> and implement a <code>handle()</code>
                method. For persistent drivers (file/redis), jobs must be serializable and registered
                via <code>QueueJobRegistry</code>.
            </p>
            <CodeBlock :code="jobExample" language="dart" />
        </section>

        <section>
            <h2 id="dispatching" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Dispatching jobs</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use the `Khadem.queue` manager to dispatch jobs. Dispatching is the same across drivers.
            </p>
            <CodeBlock :code="dispatchExample" language="dart" />
        </section>

        <section>
            <h2 id="configuration" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Queue configuration
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The queue system is configured via <code>lib/config/queue.dart</code>. You can
                choose the default driver, enable automatic worker startup, and tune worker options.
            </p>
            <CodeBlock :code="queueConfigExample" language="dart" />
        </section>

        <section>
            <h2 id="workers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Running workers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem provides a reactive, event-driven <code>QueueWorker</code> that wakes up immediately via
                <code>onJobPushed</code> without waiting for an idle polling interval, and can be started programmatically via
                <code>Khadem.queue.startWorker()</code> with configurable <code>concurrency</code>.
                You can also enable automatic in-process startup via configuration (<code>queue.auto_start</code>).
            </p>
            <CodeBlock :code="workerExample" language="dart" />
        </section>

        <section>
            <h2 id="isolates" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Dedicated Isolate Offloading</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For CPU-intensive workloads (such as PDF generation, image processing, or heavy cryptography), mix in
                <code>ShouldRunInIsolate</code> (or override <code>runInIsolate =&gt; true</code>) so the worker executes
                <code>handle()</code> inside a separate Dart Isolate via <code>Isolate.run()</code> without blocking the HTTP event loop.
            </p>
            <CodeBlock :code="isolateJobExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const queueConfigExample = `// lib/config/queue.dart
import 'package:khadem/khadem.dart' show Khadem;

class QueueConfig {
  static final env = Khadem.env;

  static Map<String, dynamic> get config => {
        'default': 'memory',
        'drivers': {
          'memory': {
            'driver': 'memory',
            'track_metrics': true,
            'use_dlq': true,
            'max_retries': 3,
          },
          'file': {
            'driver': 'file',
            'path': './storage/queue',
            'track_metrics': true,
            'use_dlq': true,
          },
          'redis': {
            'driver': 'redis',
            'host': env.getOrDefault('REDIS_HOST', '127.0.0.1'),
            'port': env.getInt('REDIS_PORT', defaultValue: 6379),
            'password': env.get('REDIS_PASSWORD'),
            'queue_name': 'default',
            'track_metrics': true,
            'use_dlq': true,
          },
        },
        // Optional worker settings
        'auto_start': env.getBool('QUEUE_AUTO_START', defaultValue: false),
        'concurrency': env.getInt('QUEUE_CONCURRENCY', defaultValue: 4),
        'max_jobs': env.getInt('QUEUE_MAX_JOBS', defaultValue: 100),
        'delay': env.getInt('QUEUE_DELAY', defaultValue: 1),
        'timeout': env.getInt('QUEUE_TIMEOUT'),
        'run_in_background': env.getBool('QUEUE_BACKGROUND', defaultValue: true),
      };
}
`;

const jobExample = `import 'package:khadem/queue.dart';

class ProcessPodcast extends QueueJob {
  final Podcast podcast;

  ProcessPodcast(this.podcast);

  @override
  Future<void> handle() async {
    // Process uploaded podcast...
  }
}

// For persistent drivers (file/redis), jobs must be serializable and registered:
// class ProcessPodcast extends QueueJob with SerializableJob {
//   // ...
//   @override
//   Map<String, dynamic> toJson() => { 'id': podcast.id };
// }
//
// QueueJobRegistry.register('ProcessPodcast', (json) => ProcessPodcast.fromJson(json));
`;

const dispatchExample = `// Dispatch immediately
await Khadem.queue.dispatch(ProcessPodcast(podcast));

// Dispatch with delay
await Khadem.queue.dispatch(ProcessPodcast(podcast), delay: Duration(minutes: 10));
`;

const workerExample = `// Programmatic reactive worker start with concurrency
await Khadem.queue.startWorker(
  maxJobs: 100,
  concurrency: 4,
  delay: const Duration(seconds: 1),
  timeout: const Duration(minutes: 5),
  runInBackground: false,
);
`;

const isolateJobExample = `import 'package:khadem/queue.dart';

class GenerateReportJob extends QueueJob with ShouldRunInIsolate {
  final int reportId;

  GenerateReportJob(this.reportId);

  @override
  Future<void> handle() async {
    // Runs inside Isolate.run() so main HTTP/WebSocket isolates stay responsive.
  }
}
`;

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/advanced-features/events', title: 'Events' },
    { label: 'Next', path: '/docs/v2.2/advanced-features/cache', title: 'Cache' }
]

definePageMeta({
    layout: 'docs'
})
</script>