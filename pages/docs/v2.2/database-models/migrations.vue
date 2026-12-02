<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Migrations</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Migrations are like version control for your database, allowing your team to define and share the
                application's database schema definition.
            </p>
        </header>

        <section>
            <h2 id="structure" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Migration Structure</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                A migration class extends <code>MigrationFile</code> and contains <code>up</code> and <code>down</code>
                methods.
            </p>
            <CodeBlock :code="migrationStructure" language="dart" />
        </section>

        <section>
            <h2 id="generate" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Generating Migrations</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use the migration generator to scaffold a migration file and automatically update the migration
                registry.
            </p>
            <CodeBlock :code="generatorExample" language="bash" />
        </section>

        <section>
            <h2 id="registry" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Migration Registry</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Migrations are discovered from <code>lib/database/migrations/migrations.dart</code> through the
                <code>migrationsFiles</code> list.
            </p>
            <CodeBlock :code="registryExample" language="dart" />
        </section>

        <section>
            <h2 id="columns" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Creating Columns</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The <code>Blueprint</code> object offers a variety of methods for creating columns.
            </p>
            <CodeBlock :code="columnsExample" language="dart" />
        </section>

        <section>
            <h2 id="indexes" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Indexes & Modifiers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can add indexes and modify columns with fluent methods.
            </p>
            <CodeBlock :code="indexExample" language="dart" />
        </section>

        <section>
            <h2 id="advanced-columns" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Advanced Column
                Helpers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Blueprint and column definitions include helper methods for enums, defaults, constraints,
                polymorphic keys, and foreign-key shortcuts.
            </p>
            <CodeBlock :code="advancedColumnsExample" language="dart" />
        </section>

        <section>
            <h2 id="table-ops" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Table Operations</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The schema builder provides methods to create and drop tables safely.
            </p>
            <CodeBlock :code="tableOpsExample" language="dart" />
        </section>

        <section>
            <h2 id="modifying-tables" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Modifying & Altering Tables</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>builder.table()</code> (or its alias <code>builder.alter()</code>) to update existing database tables. You can add new columns, modify column types and nullability using <code>.change()</code> or <code>.modify()</code>, rename columns, drop columns, or manage indexes.
            </p>
            <CodeBlock :code="modifyingTablesExample" language="dart" />
            <p class="text-gray-600 dark:text-gray-300 my-4">
                The <code>SchemaBuilder</code> also provides standalone shorthand methods for column operations:
            </p>
            <CodeBlock :code="shorthandAlterExample" language="dart" />
        </section>

        <section>
            <h2 id="smart-updates" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Smart Schema Discovery & Update Strategies</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem's Migrator includes built-in live schema introspection and delta calculation across MySQL and SQLite. It natively supports two powerful workflows for updating database schemas without losing data.
            </p>

            <div class="space-y-6">
                <div class="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <h3 id="in-place-updates" class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Approach 1: In-Place Migration Synchronization (Hot Schema Updates)
                    </h3>
                    <p class="text-gray-600 dark:text-gray-300 mb-4">
                        During rapid prototyping or active development, developers often prefer modifying the original migration file instead of creating numerous incremental migration files.
                        When you add or modify columns in an already-executed migration, Khadem's <code>upAll()</code> automatically detects the difference between the migration blueprint and the live database table, generating and executing the corresponding <code>ALTER TABLE</code> statements without recreating the table or dropping existing rows.
                    </p>
                    <CodeBlock :code="inPlaceSyncExample" language="dart" />
                </div>

                <div class="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <h3 id="new-migration-updates" class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Approach 2: New Migration File on Existing Table (with Auto-Conversion & Safe Rollback)
                    </h3>
                    <p class="text-gray-600 dark:text-gray-300 mb-3">
                        For production environments, you can create a new migration dedicated to altering an existing table using <code>builder.table()</code>.
                    </p>
                    <p class="text-gray-600 dark:text-gray-300 mb-3">
                        <strong>Automatic CREATE to ALTER Conversion:</strong> If a developer accidentally uses <code>builder.create()</code> for a table that already exists in the database, Khadem detects this automatically, inspects the table, and transparently converts the operation into an <code>ALTER TABLE</code> statement adding only the new columns—preventing fatal "Table already exists" SQL exceptions.
                    </p>
                    <p class="text-gray-600 dark:text-gray-300 mb-4">
                        <strong>Catastrophic Loss Prevention (Safe Rollback):</strong> In the <code>down()</code> method, even if the developer called <code>builder.drop('users')</code>, Khadem recognizes that this migration targeted a pre-existing table and <strong>safely drops only the columns added by this migration</strong>, leaving the table and all its original data completely intact!
                    </p>
                    <CodeBlock :code="safeRollbackExample" language="dart" />
                </div>
            </div>
        </section>

        <section>
            <h2 id="runtime" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Runtime Execution</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Migrations can run automatically at boot when <code>database.run_migrations</code> is enabled, or be
                managed programmatically through <code>Khadem.migrator</code>.
            </p>
            <CodeBlock :code="runtimeExample" language="dart" />
        </section>

        <section>
            <h2 id="lifecycle" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Migration Lifecycle
                Operations</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use lifecycle methods based on intent: migrate pending files, rollback a batch or specific steps,
                reset all, refresh, or rebuild from scratch.
            </p>
            <CodeBlock :code="lifecycleExample" language="dart" />
        </section>

        <section>
            <h2 id="safety" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Safety Guidelines</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Prefer reversible and idempotent patterns in migrations, and keep destructive operations explicit.
            </p>
            <CodeBlock :code="safetyExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const migrationStructure = `import 'package:khadem/contracts.dart' show MigrationFile, SchemaBuilder;

class CreateUsersTable extends MigrationFile {
  @override
    Future<void> up(SchemaBuilder builder) async {
    builder.create('users', (table) {
      table.id();
      table.string('name');
      table.string('email').unique();
      table.timestamps();
    });
  }

  @override
  Future<void> down(SchemaBuilder builder) async {
    builder.dropIfExists('users');
  }
}`

const generatorExample = `# Create a migration and update migrations.dart
dart run khadem make:migration --name=users`

const registryExample = `import 'package:khadem/contracts.dart' show MigrationFile;

import '1710000000000_create_users_table.dart';

List<MigrationFile> migrationsFiles = <MigrationFile>[
        CreateUsersTable(),
];`

const columnsExample = `builder.create('flights', (table) {
  table.id();
  table.string('name');
  table.integer('votes');
  table.boolean('is_active');
  table.text('description');
  table.dateTime('departed_at');
  table.float('price');
    table.decimal('tax', total: 8, places: 2);
  table.json('meta_data');
    table.softDeletes();
    table.timestamps(useCurrent: true);
});`

const indexExample = `table.string('email').unique();
table.string('sku').nullable();
table.integer('votes').defaultsTo(0);
table.unsignedBigInteger('user_id');

// Foreign key via column modifier
table.unsignedBigInteger('author_id')
        .foreign('users', key: 'id')
        .cascadeOnDelete();

// Multi-column indexes
table.index(['user_id', 'created_at']);
table.unique(['sku', 'user_id']);`

const advancedColumnsExample = `builder.create('events', (table) {
    table.id();
    table.enumColumn('status', ['draft', 'published', 'archived'])
        .defaultsTo('draft');
    table.timestamp('published_at')
        .defaultNow()
        .useCurrentOnUpdate();
    table.json('payload').nullable();
    table.integer('priority').check('priority >= 0');
    table.string('source').comment('event source system');

    // Relation helpers
    table.foreignIdFor('users');
    table.foreignUuidFor('tenants', key: 'uuid');
    table.morphs('subject');
});`

const tableOpsExample = `builder.createIfNotExists('audit_logs', (table) {
    table.id();
    table.string('action');
    table.timestamps();
});

builder.dropIfExists('temporary_tokens');

// Use drop() when table existence is guaranteed
builder.drop('legacy_table');`

const modifyingTablesExample = `class UpdateUsersTable extends MigrationFile {
  @override
  String get name => '1710000000001_update_users_table';

  @override
  Future<void> up(SchemaBuilder builder) async {
    builder.table('users', (table) {
      // 1. Add new columns
      table.string('phone').nullable();
      table.boolean('is_active').defaultsTo(true);
      table.text('bio').nullable();

      // 2. Modify existing columns (using .change() or .modify())
      table.string('name', 200).change();

      // 3. Rename columns
      table.renameColumn('shipping_addr', 'address');

      // 4. Drop obsolete columns
      table.dropColumn('legacy_flag');

      // 5. Add or drop indexes
      table.index(['phone']);
      table.dropIndex('users_legacy_flag_index');
    });
  }

  @override
  Future<void> down(SchemaBuilder builder) async {
    builder.table('users', (table) {
      table.dropColumnsList(['phone', 'is_active', 'bio']);
      table.renameColumn('address', 'shipping_addr');
      table.string('name', 255).change();
      table.string('legacy_flag').nullable();
    });
  }
}`

const shorthandAlterExample = `// Shorthand column operations directly on SchemaBuilder:
builder.dropColumn('users', 'obsolete_col');
builder.dropColumns('users', ['temp_1', 'temp_2']);
builder.renameColumn('users', 'old_sku', 'sku');`

const inPlaceSyncExample = `// Step 1: Initial migration (already executed on the database)
class CreateUsersTable extends MigrationFile {
  @override
  Future<void> up(SchemaBuilder builder) async {
    builder.create('users', (table) {
      table.id();
      table.string('name');
      table.string('email').unique();
    });
  }
  ...
}

// Step 2: Developer edits the SAME migration file to add a new column:
class CreateUsersTable extends MigrationFile {
  @override
  Future<void> up(SchemaBuilder builder) async {
    builder.create('users', (table) {
      table.id();
      table.string('name');
      table.string('email').unique();
      table.string('phone').nullable(); // <- Added in-place!
    });
  }
  ...
}

// Step 3: Run migrations (or application boots)
await Khadem.migrator.upAll();
// Khadem detects the schema delta and executes:
// 🔄 In-place schema changes detected in [CreateUsersTable] for table "users"
// 📥 Executing: ALTER TABLE users ADD COLUMN phone VARCHAR(255) NULL
// ✅ Synchronized table with modified migration: CreateUsersTable`

const safeRollbackExample = `// New migration targeting an existing table:
class AddAgeToUsersTable extends MigrationFile {
  @override
  String get name => '1710000000002_add_age_to_users_table';

  @override
  Future<void> up(SchemaBuilder builder) async {
    // Even if builder.create() is mistakenly used on an existing table,
    // Khadem detects it and converts it to ALTER TABLE ADD COLUMN.
    builder.create('users', (table) {
      table.integer('age').defaultsTo(18);
    });
  }

  @override
  Future<void> down(SchemaBuilder builder) async {
    // Even if builder.drop('users') is called in down:
    // Khadem's Safe Rollback protects your data and drops ONLY the 'age' column!
    builder.drop('users');
  }
}`

const runtimeExample = `// config/database.dart
static Map<String, dynamic> get config => {
    'run_migrations': true,
    'run_seeders': false,
};

// Programmatic control
await Khadem.migrator.upAll();
await Khadem.migrator.rollback();
await Khadem.migrator.fresh();
await Khadem.migrator.status();`

const lifecycleExample = `// Run all pending migrations
await Khadem.migrator.upAll();

// Run only one pending migration (single step)
await Khadem.migrator.upAll(step: true);

// Rollback last batch
await Khadem.migrator.rollback();

// Rollback exact number of migrations
await Khadem.migrator.rollback(steps: 2);

// Reset all applied migrations
await Khadem.migrator.reset();

// Reset then re-run
await Khadem.migrator.refresh();

// Drop all tables then re-run
await Khadem.migrator.fresh();`

const safetyExample = `class CreateAuditLogsTable extends MigrationFile {
    @override
    Future<void> up(SchemaBuilder builder) async {
        builder.createIfNotExists('audit_logs', (table) {
            table.id();
            table.string('action');
            table.timestamps();
        });
    }

    @override
    Future<void> down(SchemaBuilder builder) async {
        // Prefer explicit and reversible cleanup
        builder.dropIfExists('audit_logs');
    }
}

// Tip: avoid destructive changes in frequently run environments
// unless rollback/restore behavior is fully planned.`

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/database-models/orm', title: 'ORM' },
    { label: 'Next', path: '/docs/v2.2/database-models/queries', title: 'Query Builder' }
]

definePageMeta({
    layout: 'docs'
})
</script>