<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Task Scheduling</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Execute recurrent tasks using the robust scheduler engine. Define jobs as classes and schedule them with
        flexible intervals.
      </p>
    </header>

    <section>
      <h2 id="jobs" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining Jobs</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Implement the <code>ScheduledJob</code> contract to define the logic of a task.
      </p>
      <CodeBlock :code="jobExample" language="dart" />
    </section>

    <section>
      <h2 id="register" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Registering Tasks</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Register your scheduled tasks in the <code>SchedulerServiceProvider</code> or any other provider using the
        `startSchedulers` function.
      </p>
      <CodeBlock :code="registerExample" language="dart" />
    </section>

    <section>
      <h2 id="interval" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Intervals & options</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Tasks support retry mechanisms, running once, and custom timezones.
        Intervals are specified in seconds and are used to schedule the next run.
      </p>
      <CodeBlock :code="optionsExample" language="dart" />
    </section>

    <section>
      <h2 id="config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration-driven tasks</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        You can define scheduled tasks in <code>lib/config/scheduler.dart</code> using a
        simple JSON-like map. Tasks defined in configuration are automatically loaded
        when <code>startSchedulers()</code> runs.
      </p>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Note: Cron expressions are not supported; use a fixed interval in seconds.
      </p>
      <CodeBlock :code="configExample" language="dart" />
    </section>

    <section>
      <h2 id="job-registry" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Job registry</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The scheduler uses a job registry to resolve job names to job instances. The framework
        ships with a built-in <code>ttl_cleaner</code> job, and you can register your own jobs.
      </p>
      <CodeBlock :code="registryExample" language="dart" />
    </section>

    <section>
      <h2 id="control" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Controlling tasks</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The scheduler engine provides programmatic APIs to pause, resume, stop, and inspect
        scheduled tasks.
      </p>
      <CodeBlock :code="controlExample" language="dart" />
    </section>

  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const jobExample = `import 'package:khadem/scheduler.dart';

class CleanupJob extends ScheduledJob {
  @override
  String get name => 'cleanup_logs';

  @override
  Future<void> execute() async {
    // Perform cleanup logic
    print('Logs cleaned up!');
  }
}`

const registerExample = `// lib/app/providers/scheduler_service_provider.dart

@override
Future<void> boot(ContainerInterface container) async {
  startSchedulers(
    tasks: [
      ScheduledTask(
        name: 'Daily Cleanup',
        interval: Duration(hours: 24),
        job: CleanupJob(),
      ),
    ],
  );
}`

const optionsExample = `ScheduledTask(
  name: 'Sync Data',
  interval: Duration(minutes: 15),
  job: DataSyncJob(),
  retryOnFail: true,
  maxRetries: 5,
  runOnce: false, // Set to true for one-off tasks
)`

const configExample = `// lib/config/scheduler.dart
class SchedulerConfig {
  static Map<String, dynamic> get config => {
        'tasks': [
          {
            'name': 'cleanup_logs',
            'job': 'ttl_cleaner',
            'interval': 3600,
            'retryOnFail': true,
          },
          {
            'name': 'sync_data',
            'job': 'sync_data',
            'interval': 900,
            'runOnce': false,
          },
        ],
      };
}
`;

const registryExample = `import 'package:khadem/scheduler.dart';

// Register a custom job type so it can be referenced by name in configuration
SchedulerJobRegistry.register(
  JobDefinition(
    name: 'custom_cleanup',
    factory: (config) => CleanupJob(
      cleanupPath: config['cleanupPath'] as String? ?? 'storage/tmp',
    ),
  ),
);
`;

const controlExample = `import 'package:khadem/scheduler.dart';

// Pause a task
scheduler.pause('cleanup_logs');

// Resume a paused task
scheduler.resume('cleanup_logs');

// Stop a task permanently
scheduler.stop('cleanup_logs');

// Inspect task status and stats
final stats = scheduler.getStats()['cleanup_logs'];
print('Last run: \${stats?.lastRun}, status: \${stats?.status}');
`;

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/advanced-features/exceptions', title: 'Error Handling' },
  { label: 'Next', path: '/docs/v2.1/testing/getting-started', title: 'Testing' }
]

definePageMeta({
  layout: 'docs'
})
</script>