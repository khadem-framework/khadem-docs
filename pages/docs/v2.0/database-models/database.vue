<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Database:
                Getting Started</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem makes interacting with databases extremely simple across a variety of supported backends.
            </p>
        </header>

        <section>
            <h2 id="config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The database configuration is located in <code>lib/config/database.dart</code>. You can define multiple
                connections and specify the default one.
            </p>
            <CodeBlock :code="configExample" language="dart" />
        </section>

        <section>
            <h2 id="query-builder" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Running Queries</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You may access the query builder using the <code>DB</code> facade.
            </p>
            <CodeBlock :code="queryExample" language="dart" />
        </section>

        <section>
            <h2 id="raw-sql" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Raw SQL and Connections
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use raw SQL helpers and named connections when needed.
            </p>
            <CodeBlock :code="rawSqlExample" language="dart" />
        </section>

        <section>
            <h2 id="transactions" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Transactions</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Execute a set of operations within a database transaction.
            </p>
            <CodeBlock :code="transactionExample" language="dart" />
        </section>

        <section>
            <h2 id="schema" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Schema Builder</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The schema builder is also available from the facade.
            </p>
            <CodeBlock :code="schemaExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const configExample = `import 'package:khadem/khadem.dart' show Khadem;

class DatabaseConfig {
    static final env = Khadem.env;

    static Map<String, dynamic> get config => {
        'driver': env.getOrDefault('DB_CONNECTION', 'mysql'),
        'host': env.getOrDefault('DB_HOST', 'localhost'),
        'port': env.getInt('DB_PORT'),
        'database': env.get('DB_DATABASE'),
        'username': env.get('DB_USER'),
        'password': env.get('DB_PASSWORD'),
        'run_migrations': true,
        'run_seeders': false,
    };
}`

const queryExample = `import 'package:khadem/support.dart' show DB;

final users = await DB
    .table('users')
        .where('active', '=', true)
    .get();

await DB
    .table('posts')
    .insert({'title': 'New Post', 'body': '...'});`

const rawSqlExample = `// Raw SQL
final result = await DB.select(
    'SELECT * FROM users WHERE active = ?',
    [true],
);

// Named connection (if configured)
final analytics = DB.connection('analytics');
await analytics.execute('SELECT 1');`

const transactionExample = `await DB.transaction(() async {
    await DB.table('users')
            .where('id', '=', 1)
            .update({'votes': 1});

    await DB.table('posts')
            .where('id', '=', 10)
            .delete();
});`

const schemaExample = `final schema = DB.schema;

// Create table
schema.create('users', (table) {
  table.id();
  table.string('name');
  table.string('email').unique();
});

// Alter existing table
schema.table('users', (table) {
  table.string('phone').nullable();
  table.string('name', 150).change();
  table.dropColumn('temporary_token');
});`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/core-concepts/service-providers', title: 'Service Providers' },
    { label: 'Next', path: '/docs/v2.0/database-models/models', title: 'Models' }
]

definePageMeta({
    layout: 'docs'
})
</script>