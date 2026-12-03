<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">ORM Models</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Define your data structure by creating model classes that extend <code>KhademModel</code>.
            </p>
        </header>

        <section>
            <h2 id="defining" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining Models</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Models live in <code>lib/app/models/</code>. They map typed properties to database columns using getters
                and setters, and must implement <code>newFactory</code> for query hydration.
            </p>
            <CodeBlock :code="modelDefinition" language="dart" />
        </section>

        <section>
            <h2 id="conventions" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Conventions</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                By default, Khadem assumes the table name is the plural snake_case version of the class name (e.g.,
                <code>UserProfile</code> -> <code>user_profiles</code>). You can override this.
            </p>
            <CodeBlock :code="conventionsExample" language="dart" />
        </section>

        <section>
            <h2 id="timestamps" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Timestamps</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use the <code>Timestamps</code> mixin to automatically manage <code>created_at</code> and
                <code>updated_at</code> columns during <code>save()</code>.
            </p>
            <CodeBlock :code="timestampsExample" language="dart" />
        </section>

        <section>
            <h2 id="mass-assignment" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Mass Assignment</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Define mass-assignable fields using <code>fillable</code> (or tune <code>guarded</code>).
                By default, all fields are guarded.
            </p>
            <CodeBlock :code="fillableExample" language="dart" />
        </section>

        <section>
            <h2 id="persisting" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Persisting Models</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Model instances provide built-in persistence helpers such as <code>save</code>, <code>update</code>,
                <code>delete</code>, <code>refresh</code>, and <code>fresh</code>.
            </p>
            <CodeBlock :code="persistingExample" language="dart" />
        </section>

        <section>
            <h2 id="querying" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Querying Through Models</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>model.query</code> to access the query builder with model hydration.
            </p>
            <CodeBlock :code="queryingExample" language="dart" />
        </section>

        <section>
            <h2 id="casts" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Attribute Casting</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use the <code>casts</code> map to convert attributes to Dart-native types when reading from the model.
            </p>
            <CodeBlock :code="castsExample" language="dart" />
        </section>

        <section>
            <h2 id="serialization" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Serialization &
                Visibility</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Control API output with <code>hidden</code>, <code>visible</code>, and <code>appends</code>, then
                serialize with <code>toMap</code> or <code>toJson</code>.
            </p>
            <CodeBlock :code="serializationExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const modelDefinition = `import 'package:khadem/orm.dart';

class User extends KhademModel<User> {
  // Constructor for easy instantiation
  User({String? name}) {
    if (name != null) this.name = name;
  }

  // Map properties to database columns
  String? get name => getAttribute('name');
  set name(String? value) => setAttribute('name', value);

    String? get email => getAttribute('email');
    set email(String? value) => setAttribute('email', value);

  // Factory for internal use
  @override
  User newFactory(Map<String, dynamic> data) => User()..fromJson(data);
}`

const conventionsExample = `class Flight extends KhademModel<Flight> {
  @override
  String get table => 'my_flights';

  @override
  String get primaryKey => 'flight_id';
}`

const timestampsExample = `class Post extends KhademModel<Post> with Timestamps {
    // created_at and updated_at are maintained automatically on save()
}`

const fillableExample = `@override
List<String> get fillable => ['name', 'email', 'password'];

@override
List<String> get guarded => ['is_admin'];`

const persistingExample = `final user = User(name: 'John');
user.email = 'john@example.com';

// Insert new record
await user.save();

// Update existing record
await user.update({'name': 'John Doe'});

// Reload attributes from DB
await user.refresh();

// Fresh copy (new instance)
final freshUser = await user.fresh();

// Delete
await user.delete();`

const queryingExample = `final first = await User().query
        .where('email', '=', 'john@example.com')
        .first();

final users = await User().query
        .where('active', '=', true)
        .orderBy('id', direction: 'DESC')
        .limit(20)
        .get();

final exists = await User().query
        .where('email', '=', 'john@example.com')
        .exists();`

const castsExample = `class User extends KhademModel<User> {
    @override
    Map<String, dynamic> get casts => {
        'id': int,
        'active': bool,
        'profile': Map<String, dynamic>,
        'tags': List<String>,
        'created_at': DateTime,
    };

    @override
    User newFactory(Map<String, dynamic> data) => User()..fromJson(data);
}`

const serializationExample = `@override
List<String> get hidden => ['password', 'remember_token'];

@override
Map<String, dynamic> get appends => {
    'display_name': () => (getAttribute('name') ?? '').toString().trim(),
};

final user = await User().query.first();
if (user != null) {
    user.makeVisible(['email']);
    final map = user.toMap();
    final json = user.toJson();
}`

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/database-models/database', title: 'Database' },
    { label: 'Next', path: '/docs/v2.1/database-models/orm', title: 'Usage' }
]

definePageMeta({
    layout: 'docs'
})
</script>