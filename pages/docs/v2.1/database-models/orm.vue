<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Khadem ORM</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem includes a powerful Object-relational mapper (ORM) that makes working with your database
                enjoyable.
            </p>
        </header>

        <section>
            <h2 id="intro" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Introduction</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Each database table has a corresponding "Model" which is used to interact with that table. Models allow
                you to query for data in your tables, as well as insert new records into the table.
            </p>
        </section>

        <section>
            <h2 id="pattern" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Active Record Pattern</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem ORM implements the Active Record pattern. This means your models map directly to database tables,
                and instances of those models correspond to rows in the table.
            </p>
            <CodeBlock :code="activeRecordExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const activeRecordExample = `// Fetch a user
final user = await User().find(1);

// Update a property
user?.name = 'John Doe';
await user?.save();

// Create a new user
final newUser = User()
  ..name = 'Jane'
  ..email = 'jane@example.com';

await newUser.save();`

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/database-models/models', title: 'Models' },
    { label: 'Next', path: '/docs/v2.1/database-models/relationships', title: 'Relationships' } // Adjusted flow
]

definePageMeta({
    layout: 'docs'
})
</script>