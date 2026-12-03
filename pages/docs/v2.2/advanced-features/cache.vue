<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Cache</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem provides an expressive, unified API for various caching backends.
            </p>
        </header>

        <section>
            <h2 id="config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Your application’s cache configuration lives in `lib/config/cache.dart`.
                Khadem supports multiple cache drivers (memory, file, redis) and lets you
                choose a default driver.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The cache config is loaded at boot and automatically registers the configured
                drivers. If no drivers are configured, the in-memory driver is registered by
                default.
            </p>
            <CodeBlock :code="configExample" language="dart" />
        </section>

        <section>
            <h2 id="usage" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Cache usage</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Access the cache via the `Cache` facade. The API is unified across drivers,
                so switching drivers requires no code changes other than configuration.
            </p>
            <CodeBlock :code="usageExample" language="dart" />
        </section>

        <section>
            <h2 id="remember" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Remember pattern</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The `remember` method tries to retrieve a value and, if not found, runs the
                callback, stores the result, and returns it.
            </p>
            <CodeBlock :code="rememberExample" language="dart" />
        </section>

        <section>
            <h2 id="tags" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Cache tags</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can tag cache items to invalidate related items together. Tags are stored
                separately from the cache entries, and `forgetByTag` clears all keys for a tag.
            </p>
            <CodeBlock :code="tagExample" language="dart" />
        </section>

        <section>
            <h2 id="stats" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Statistics</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Cache drivers keep basic statistics (hits, misses, expirations, etc.) that can
                help you tune eviction policies and TTLs.
            </p>
            <CodeBlock :code="statsExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const configExample = `// lib/config/cache.dart
import 'package:khadem/khadem.dart' show Khadem;

class CacheConfig {
  static final env = Khadem.env;

  static Map<String, dynamic> get config => {
        'default': 'memory',
        'drivers': {
          'memory': {
            'driver': 'memory',
          },
          'file': {
            'driver': 'file',
            'path': 'storage/cache',
          },
          'redis': {
            'driver': 'redis',
            'host': env.getOrDefault('REDIS_HOST', '127.0.0.1'),
            'port': env.getInt('REDIS_PORT', defaultValue: 6379),
            'password': env.get('REDIS_PASSWORD'),
          },
        },
      };
}
`;

const usageExample = `// Store data
await Cache.put('key', 'value', Duration(minutes: 10));

// Retrieve data
final value = await Cache.get('key');

// Check existence
if (await Cache.has('key')) {
  // ...
}

// Remove data
await Cache.forget('key');

// Work with a specific driver (e.g., Redis)
await Cache.driver('redis').put('counter', 1, Duration(minutes: 5));

// Increment / decrement counters
await Cache.increment('counter');
await Cache.decrement('counter', 2);

// Pull returns a value and removes it from cache
final pulled = await Cache.pull('key');

// Store multiple values
await Cache.putMany({'a': 1, 'b': 2}, Duration(minutes: 5));

// Retrieve multiple values
final batch = await Cache.many(['a', 'b']);
`;

const rememberExample = `final users = await Cache.remember('users', Duration(minutes: 5), () async {
  return await Khadem.db.table('users').get();
});`;

const tagExample = `// Tag a cache item
await Cache.tag('posts:latest', ['posts', 'homepage']);

// Invalidate all cache items tagged with 'posts'
await Cache.forgetByTag('posts');
`;

const statsExample = `final stats = Cache.stats;
print('Hits: \${stats.hits}, misses: \${stats.misses}, hit rate: \${stats.hitRate}%');

// View stats for all configured drivers
final allStats = Cache.allStats;
`;

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/advanced-features/queue', title: 'Queues' },
    { label: 'Next', path: '/docs/v2.2/advanced-features/storage', title: 'Storage' }
]

definePageMeta({
    layout: 'docs'
})
</script>