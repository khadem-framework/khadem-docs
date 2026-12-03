<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Relationships
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Define relationships between your models to easily query related data.
            </p>
        </header>

        <section>
            <h2 id="defining" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining Relationships</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Override the <code>definedRelations</code> getter in your model to register relationships.
                You can also apply default constraints to a relation via the optional <code>query</code> callback.
            </p>
            <CodeBlock :code="defineRelationsExample" language="dart" />
        </section>

        <section>
            <h2 id="keys" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom Keys and Naming</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                When your schema uses non-standard keys, pass explicit key options in relation definitions.
            </p>
            <CodeBlock :code="keyCustomizationExample" language="dart" />
        </section>

        <section>
            <h2 id="one-to-one" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">One To One</h2>
            <CodeBlock :code="hasOneExample" language="dart" />
        </section>

        <section>
            <h2 id="one-to-many" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">One To Many</h2>
            <CodeBlock :code="hasManyExample" language="dart" />
        </section>

        <section>
            <h2 id="inverse" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Belongs To (Inverse)</h2>
            <CodeBlock :code="belongsToExample" language="dart" />
        </section>

        <section>
            <h2 id="many-to-many" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Many To Many</h2>
            <CodeBlock :code="belongsToManyExample" language="dart" />
        </section>

        <section>
            <h2 id="loading" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Loading Relationships</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Load relations in queries using <code>withRelations</code>, or on an existing model using
                <code>load</code> and <code>loadMissing</code>.
            </p>
            <CodeBlock :code="loadingExample" language="dart" />
        </section>

        <section>
            <h2 id="accessing" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Accessing Loaded
                Relations</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use relation helpers to check whether data was loaded and safely access it.
            </p>
            <CodeBlock :code="accessingExample" language="dart" />
        </section>

        <section>
            <h2 id="constrained" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Constrained and Nested
                Eager Loading</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can eager load nested relations and provide query constraints per relation.
            </p>
            <CodeBlock :code="constrainedLoadingExample" language="dart" />
        </section>

        <section>
            <h2 id="defaults" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Default Relations and
                Counts</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Define defaults with <code>withRelations</code> and <code>withCount</code> on the model, then override
                per query using <code>without</code> or <code>withOnly</code>.
            </p>
            <CodeBlock :code="defaultLoadingExample" language="dart" />
        </section>

        <section>
            <h2 id="aggregates" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Relation Aggregates</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>withCount</code>, <code>withSum</code>, <code>withAvg</code>, <code>withMax</code>, and
                <code>withMin</code> to project relation metrics without loading full relation payloads.
            </p>
            <CodeBlock :code="aggregateExample" language="dart" />
        </section>

        <section>
            <h2 id="advanced-types" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Advanced Relation
                Types</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem also supports through and polymorphic relation definitions.
            </p>
            <CodeBlock :code="advancedTypesExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const defineRelationsExample = `class User extends KhademModel<User> {
    @override
    User newFactory(Map<String, dynamic> data) => User()..fromJson(data);

    @override
    Map<String, RelationDefinition> get definedRelations => {
        'phone': hasOne<Phone>(
            foreignKey: 'user_id',
            relatedTable: 'phones',
            factory: () => Phone(),
        ),
        'posts': hasMany<Post>(
            foreignKey: 'user_id',
            relatedTable: 'posts',
            factory: () => Post(),
            query: (q) => q.where('published', '=', true),
        ),
    };
}`

const keyCustomizationExample = `@override
Map<String, RelationDefinition> get definedRelations => {
    'author': belongsTo<User>(
        foreignKey: 'author_uuid',
        ownerKey: 'uuid',
        relatedTable: 'users',
        factory: () => User(),
    ),
    'posts': hasMany<Post>(
        foreignKey: 'writer_uuid',
        localKey: 'uuid',
        relatedTable: 'posts',
        factory: () => Post(),
    ),
    'roles': belongsToMany<Role>(
        pivotTable: 'user_roles',
        foreignPivotKey: 'user_uuid',
        relatedPivotKey: 'role_uuid',
        parentKey: 'uuid',
        relatedKey: 'uuid',
        relatedTable: 'roles',
        factory: () => Role(),
    ),
};`

const hasOneExample = `@override
Map<String, RelationDefinition> get definedRelations => {
  'phone': hasOne<Phone>(
     foreignKey: 'user_id',
     relatedTable: 'phones',
     factory: () => Phone(),
  ),
};`

const hasManyExample = `@override
Map<String, RelationDefinition> get definedRelations => {
  'posts': hasMany<Post>(
     foreignKey: 'user_id',
     relatedTable: 'posts',
     factory: () => Post(),
  ),
};`

const belongsToExample = `@override
Map<String, RelationDefinition> get definedRelations => {
  'user': belongsTo<User>(
     foreignKey: 'user_id',
     relatedTable: 'users',
     factory: () => User(),
  ),
};`

const belongsToManyExample = `@override
Map<String, RelationDefinition> get definedRelations => {
  'roles': belongsToMany<Role>(
     pivotTable: 'role_user',
     foreignPivotKey: 'user_id',
     relatedPivotKey: 'role_id',
     relatedTable: 'roles',
     factory: () => Role(),
  ),
};`

const loadingExample = `// Eager load in query
final users = await User().query
        .withRelations(['posts', 'phone'])
        .get();

final user = await User().query.first();
if (user != null) {
    // Load after retrieval
    await user.load(['posts']);

    // Only load if not already loaded
    await user.loadMissing(['phone']);
}`

const accessingExample = `final user = await User().query.withRelations(['posts']).first();

if (user != null && user.relationLoaded('posts')) {
    final posts = user.getRelation('posts') as List<Post>;
    print(posts.length);
}

// Access relation object directly (for advanced usage)
final postsRelation = User().relation('posts');`

const constrainedLoadingExample = `final users = await User().query
        .withRelations([
            // Simple nested relation with dot notation
            'posts.comments',
            // Relation with custom query constraints
             {
                'posts': {
                    'query': (q) => q.where('published', '=', true),
                    'with': ['comments'],
                }
            }
            // Relation with custom query constraints and nested relations using With class
             With('posts', 
             query: (q) => q.where('published', '=', true),
             nested: ['comments']
            ),
             // More complex example with multiple levels of nesting and constraints
             With('posts', 
             query: (q) => q.where('published', '=', true),
             nested: [
                 With('comments', query: (q) => q.where('approved', '=', true)),
                 'tags'
             ]
            ), 
        ])
        .get();`

const defaultLoadingExample = `class User extends KhademModel<User> {
    @override
    List<dynamic> get withRelations => ['profile'];

    @override
    List<String> get withCount => ['posts'];

    @override
    User newFactory(Map<String, dynamic> data) => User()..fromJson(data);
}

// Uses model defaults: profile relation + posts_count aggregate
final users = await User().query.get();

// Disable one default relation
final light = await User().query.without(['profile']).get();

// Replace defaults entirely
final onlyRoles = await User().query.withOnly(['roles']).get();`

const aggregateExample = `final users = await User().query
    .withCount(['posts'])
    .withSum('orders', 'amount')
    .withAvg('reviews', 'rating')
    .withMax('posts', 'views')
    .withMin('posts', 'views')
    .get();

for (final user in users) {
    // Aggregate aliases are snake_case in the selected row
    final postsCount = user.getAttribute('posts_count');
    final ordersTotal = user.getAttribute('orders_sum_amount');
    final avgRating = user.getAttribute('reviews_avg_rating');
}`

const advancedTypesExample = `@override
Map<String, RelationDefinition> get definedRelations => {
    'latestInvoice': hasOneThrough<Invoice>(
        throughTable: 'subscriptions',
        throughForeignKey: 'user_id',
        relatedForeignKey: 'subscription_id',
        relatedTable: 'invoices',
        factory: () => Invoice(),
    ),
    'comments': morphMany<Comment>(
        morphName: 'commentable',
        relatedTable: 'comments',
        factory: () => Comment(),
    ),
    'tags': morphToMany<Tag>(
        morphName: 'taggable',
        pivotTable: 'taggables',
        foreignPivotKey: 'taggable_id',
        relatedPivotKey: 'tag_id',
        relatedTable: 'tags',
        factory: () => Tag(),
    ),
};`

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/database-models/queries', title: 'Query Builder' },
    { label: 'Next', path: '/docs/v2.1/database-models/eager-loading', title: 'Eager Loading' }
]

definePageMeta({
    layout: 'docs'
})
</script>