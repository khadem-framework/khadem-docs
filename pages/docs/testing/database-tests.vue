<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Database Tests
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem provides a variety of helpful tools to make it easier to test your database driven applications.
            </p>
        </header>

        <section>
            <h2 id="transaction-isolation" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Automatic Rollback &amp; In-Memory SQLite (v2.4)</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>DatabaseTestTransaction.sqliteMemory</code> and <code>DatabaseTestTransaction.isolated</code>
                from <code>package:khadem/testing.dart</code> to seed schemas in memory and roll back every test mutation automatically.
            </p>
            <CodeBlock :code="isolatedDbExample" language="dart" />
        </section>

        <section>
            <h2 id="resetting-database" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Resetting The
                Database</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For file-backed or external test databases, you can migrate and rollback in <code>setUp</code> and <code>tearDown</code>.
            </p>
            <CodeBlock :code="refreshExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const isolatedDbExample = `import 'package:test/test.dart';
import 'package:khadem/testing.dart';

void main() {
  test('rolls back database mutations automatically after each test', () async {
    final db = await DatabaseTestTransaction.sqliteMemory(
      migrate: (conn) async {
        await conn.execute(
          'CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)',
        );
      },
    );

    try {
      await DatabaseTestTransaction.isolated(db, () async {
        await db.execute('INSERT INTO users (name) VALUES (?)', ['Alice']);
      });

      final res = await db.execute('SELECT COUNT(*) AS cnt FROM users');
      final rows = res.data as List<dynamic>;
      expect((rows.first as Map<String, dynamic>)['cnt'], equals(0));
    } finally {
      await db.disconnect();
    }
  });
}`

const refreshExample = `import 'package:test/test.dart';
import 'package:khadem/khadem.dart';
import 'package:my_app/bootstrap/kernel.dart';

void main() {
  setUpAll(() async {
    await Kernel.bootstrap();
  });

  setUp(() async {
    await Khadem.migrator.migrate();
  });

  tearDown(() async {
    await Khadem.migrator.rollback();
  });

  tearDownAll(() async {
    await Khadem.shutdown();
  });

  test('basic example', () async {
    // Database is refreshed...
  });
}`

const pagination = [
    { label: 'Previous', path: '/docs/testing/http-tests', title: 'HTTP Tests' },
    { label: 'Next', path: '/docs/mail', title: 'Mail' }
]

definePageMeta({
    layout: 'docs'
})
</script>