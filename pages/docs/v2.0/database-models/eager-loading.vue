<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Eager Loading
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                When accessing model relationships as properties, the relationship data is "lazy loaded". Exacerbating
                the N+1 query problem. Eager loading alleviates this.
            </p>
        </header>

        <section>
            <h2 id="basic" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Eager Loading</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can eager load relationships using the <code>withRelations</code> method.
            </p>
            <CodeBlock :code="basicExample" language="dart" />
        </section>

        <section>
            <h2 id="nested" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Nested & Advanced Eager
                Loading</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can eager load nested relationships using dot notation or by using the <code>With</code> class,
                which allows for additional options such as pagination and applying query constraints directly.
            </p>
            <CodeBlock :code="nestedExample" language="dart" />
        </section>

        <section>
            <h2 id="lazy-eager" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Lazy Eager Loading</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Sometimes you may need to load a relationship after the model has already been retrieved. Use the
                <code>load</code> method.
            </p>
            <CodeBlock :code="loadExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const basicExample = `final books = await Book().query.withRelations(['author', 'publisher']).get();

for (final book in books) {
  // Author is already loaded, no extra query
  print(book.author?.name);
}`

const nestedExample = `// Using dot notation for simple nested relations
final posts = await Post().query.withRelations([
  'comments.author',    // Loads comments and the author of each comment
  'author.profile',     // Loads post author and their profile
]).get();

// Using the With class for more advanced configurations
final postsAdvanced = await Post().query.withRelations([
  With('author', nested: ['profile']),
  With('comments', 
    nested: [
      With('author', query: (query) {
        query.where('is_active', '=', true);
      })
    ],
    paginate: true,
    page: 1,
    perPage: 10
  ),
]).get();`

const loadExample = `final book = await Book().find(1);

if (shouldLoadAuthor) {
  await book?.load(['author']);
}

// Or load missing relations only
await book?.loadMissing(['author']);`

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/database-models/relationships', title: 'Relationships' },
    { label: 'Next', path: '/docs/v2.0/advanced-features/events', title: 'Events' } // Assuming this is next
]

definePageMeta({
    layout: 'docs'
})
</script>