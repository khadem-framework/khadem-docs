<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
        Smart Database Seeding
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Orchestrate deterministic, dependency-ordered database seeding with cycle detection, <code>FakeData</code> generators, <code>ModelFactory</code> blueprints, and CLI tracking.
      </p>
    </header>

    <section>
      <h2 id="dependencies" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Dependency-Ordered Seeders</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Declare prerequisite seeders via <code>dependsOn</code>, environment scopes via <code>environments</code>, and idempotent behavior. <code>SeederDependencyResolver</code> topologically orders execution and rejects circular graphs.
      </p>
      <CodeBlock :code="seederExample" language="dart" />
    </section>

    <section>
      <h2 id="factories" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. FakeData &amp; ModelFactory</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Generate repeatable test and development datasets using seeded <code>FakeData</code> instances and fluent <code>ModelFactory</code> definitions with named states.
      </p>
      <CodeBlock :code="factoryExample" language="dart" />
    </section>

    <section>
      <h2 id="cli" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Running Seeders via CLI</h2>
      <CodeBlock :code="cliExample" language="bash" />
    </section>
  </div>
</template>

<script setup lang="ts">
const seederExample = `import 'package:khadem/database/seeding.dart';

class PostSeeder extends Seeder {
  @override
  List<Type> get dependsOn => const [UserSeeder];

  @override
  List<String> get environments => const ['local', 'development', 'testing'];

  @override
  Future<void> seed(SeederContext context) async {
    final userId = context.get<int>('default_admin_id');
    await context.insert('posts', {
      'user_id': userId,
      'title': context.fake.sentence(),
    });
  }
}`

const factoryExample = `final fake = FakeData(seed: 42);

final userFactory = ModelFactory<Map<String, dynamic>>(
  table: 'users',
  definition: (f, _) => {
    'name': f.fullName(),
    'email': f.email(),
    'role': 'member',
  },
  states: {
    'admin': (attrs) => {...attrs, 'role': 'admin'},
  },
);

await userFactory.state('admin').count(3).create(db);`

const cliExample = `# Run all registered seeders in dependency order
khadem db:seed

# Target a specific seeder with environment & force flags
khadem db:seed --class=UserSeeder --force`

const pagination = [
  { label: 'Previous', path: '/docs/v2.3/database-models/migrations', title: 'Migrations' },
  { label: 'Next', path: '/docs/v2.3/auth-security/auth', title: 'Authentication Overview' }
]

definePageMeta({
  layout: 'docs'
})
</script>
