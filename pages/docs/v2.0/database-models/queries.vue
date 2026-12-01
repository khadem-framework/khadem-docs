<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Query Builder
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem's database query builder provides a convenient, fluent interface to creating and running database
                queries.
            </p>
        </header>

        <section>
            <h2 id="retrieving" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Retrieving Results</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>get</code> to fetch all matching rows and <code>first</code> for a single row.
                You can query via a model instance (<code>User().query</code>) or directly from
                <code>DB.table(...)</code>.
            </p>
            <CodeBlock :code="retrievingExample" language="dart" />
        </section>

        <section>
            <h2 id="where" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Where Clauses</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The <code>where</code> method expects <code>(column, operator, value)</code>.
                Khadem also supports common helpers like <code>whereNull</code>, <code>whereBetween</code>, and
                <code>orWhere</code>.
            </p>
            <CodeBlock :code="whereExample" language="dart" />
        </section>

        <section>
            <h2 id="selects" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Selecting Columns</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>select</code> and <code>addSelect</code> to control projection, and
                <code>selectRaw</code> for SQL expressions.
            </p>
            <CodeBlock :code="selectExample" language="dart" />
        </section>

        <section>
            <h2 id="ordering" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Ordering & Limit</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>orderBy</code> accepts a named <code>direction</code> parameter.
            </p>
            <CodeBlock :code="orderingExample" language="dart" />
        </section>

        <section>
            <h2 id="inserts" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Inserts</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The <code>insert</code> method returns the inserted row ID.
            </p>
            <CodeBlock :code="insertExample" language="dart" />
        </section>

        <section>
            <h2 id="updates" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Updates & Deletes</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Apply filters before <code>update</code> or <code>delete</code> to avoid affecting unintended rows.
            </p>
            <CodeBlock :code="updateExample" language="dart" />
        </section>

        <section>
            <h2 id="joins-grouping" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Joins, Groups, and
                Having</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Build reporting-style queries using joins, grouping, and aggregate filters.
            </p>
            <CodeBlock :code="joinAndGroupExample" language="dart" />
        </section>

        <section>
            <h2 id="aggregates" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Aggregates</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The builder provides aggregate helpers such as <code>count</code>, <code>sum</code>,
                <code>avg</code>, <code>min</code>, and <code>max</code>.
            </p>
            <CodeBlock :code="aggregateExample" language="dart" />
        </section>

        <section>
            <h2 id="pagination" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Pagination & Chunking
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>paginate</code> or <code>simplePaginate</code> for API/list pages, and
                <code>chunk</code> for large batch processing.
            </p>
            <CodeBlock :code="paginationExample" language="dart" />
        </section>

        <section>
            <h2 id="exists-stream" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Exists, Cursors, and
                Streaming</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>exists</code> for cheap existence checks, <code>cursorPaginate</code> for large feeds, and
                <code>lazy</code>/<code>chunkById</code> for memory-friendly processing.
            </p>
            <CodeBlock :code="existsAndStreamingExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const retrievingExample = `import 'package:khadem/support.dart' show DB;

final users = await User().query.get();

final activeUsers = await DB.table('users')
    .where('active', '=', true)
    .get();

final user = await User().query
    .where('name', '=', 'John')
    .first();`

const whereExample = `final query = DB.table('users');

// Basic comparison
query.where('votes', '>=', 100);

// LIKE pattern
query.where('name', 'like', 'T%');

// IN list
query.whereIn('id', [1, 2, 3]);

// NULL checks
query.whereNull('deleted_at');`

const selectExample = `import 'package:khadem/support.dart' show DB;

final rows = await DB.table('users')
    .select(['id', 'name', 'email'])
    .addSelect(['created_at'])
    .where('active', '=', true)
    .get();

final ranking = await DB.table('users')
    .select(['id', 'name'])
    .selectRaw('ROW_NUMBER() OVER (ORDER BY votes DESC) as rank')
    .get();`

const orderingExample = `final users = await User().query
    .orderBy('name', direction: 'DESC')
    .limit(10)
    .offset(5)
    .get();`

const insertExample = `import 'package:khadem/support.dart' show DB;

final userId = await DB.table('users').insert({
    'email': 'john@example.com',
    'votes': 0
});`

const updateExample = `import 'package:khadem/support.dart' show DB;

await DB.table('users')
    .where('id', '=', 1)
    .update({'votes': 1});

await DB.table('users')
    .where('votes', '<', 100)
    .delete();`

const joinAndGroupExample = `import 'package:khadem/support.dart' show DB;

final topAuthors = await DB.table('users')
    .join('posts', 'users.id', '=', 'posts.user_id')
    .select(['users.id', 'users.name'])
    .selectRaw('COUNT(posts.id) as posts_count')
    .groupBy('users.id')
    .having('posts_count', '>=', 5)
    .orderBy('posts_count', direction: 'DESC')
    .get();`

const aggregateExample = `import 'package:khadem/support.dart' show DB;

final totalUsers = await DB.table('users').count();
final activeUsers = await DB.table('users')
    .where('active', '=', true)
    .count();

final averageVotes = await DB.table('users').avg('votes');
final maxVotes = await DB.table('users').max('votes');`

const paginationExample = `// Length-aware pagination
final page = await User().query.paginate(page: 1, perPage: 15);
print(page.total);
print(page.data.length);

// Lightweight pagination (no total count)
final simple = await User().query.simplePaginate(page: 2, perPage: 20);

// Process large datasets in chunks
await User().query.chunk(500, (items) async {
    // process each batch
});`

const existsAndStreamingExample = `// Existence check
final hasInactiveUsers = await User().query
    .where('active', '=', false)
    .exists();

// Cursor pagination for large datasets
final cursorPage = await User().query.cursorPaginate(perPage: 30, column: 'id');

// Lazy stream processing
await for (final user in User().query.lazy(200)) {
    // handle each user
}

// Chunk by id
await User().query.chunkById(1000, (items) async {
    // process chunk
}, column: 'id');`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/database-models/migrations', title: 'Migrations' },
    { label: 'Next', path: '/docs/v2.0/database-models/relationships', title: 'Relationships' }
]

definePageMeta({
    layout: 'docs'
})
</script>