<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Localization
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem's localization features provide a convenient way to retrieve strings in various languages.
            </p>
        </header>

        <section>
            <h2 id="config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The default locale is typically set in <code>config/app.dart</code> under the
                <code>app.locale</code> key. Khadem loads locale configuration during boot.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                If a translation key is missing in the current locale, Khadem will attempt to
                resolve it using the configured <code>fallbackLocale</code>.
            </p>
            <CodeBlock :code="configExample" language="dart" />
        </section>

        <section>
            <h2 id="files" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Locale files</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Translations are stored as JSON files under a <code>lang/</code> directory.
                Each locale gets its own folder, and each file represents a translation namespace.
                If a file is named after the locale (e.g. <code>en.json</code>), it becomes the
                global (unnamed) namespace, meaning its keys can be retrieved without specifying a namespace.
            </p>
            <CodeBlock :code="filesExample" language="text" />
        </section>

        <section>
            <h2 id="retrieving" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Retrieving strings</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>Lang.t</code> to translate a key in the active locale.
            </p>
            <CodeBlock :code="retrievingExample" language="dart" />
        </section>

        <section>
            <h2 id="fields" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Field labels & Nested Fallback</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>Lang.getField</code> for translating field labels in forms and validation errors.
                When translating nested or array paths (for example <code>groups.0.name</code>), Khadem automatically
                strips numeric indices (<code>groups.name</code>) and falls back to the leaf key (<code>name</code>) if needed.
            </p>
            <CodeBlock :code="fieldExample" language="dart" />
        </section>

        <section>
            <h2 id="parameters" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Parameter replacement</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Placeholders in translation strings (e.g. <code>:name</code>) are replaced using the parameters map.
            </p>
            <CodeBlock :code="paramsExample" language="dart" />
        </section>

        <section>
            <h2 id="pluralization" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Pluralization</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>Lang.choice</code> to resolve singular/plural forms using a <code>|</code> separator.
            </p>
            <CodeBlock :code="choiceExample" language="dart" />
        </section>

        <section>
            <h2 id="locale-switching" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Locale switching
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can change the active locale globally or per-request. Regional tags such as
                <code>en-US</code> or <code>ar_EG</code> automatically fall back to their base locale (<code>en</code> or <code>ar</code>),
                and <code>SetLocaleMiddleware</code> parses incoming <code>Accept-Language</code> headers per request.
                You can also configure <code>APP_LOCALE</code> and <code>APP_FALLBACK_LOCALE</code> in <code>.env</code>.
            </p>
            <CodeBlock :code="localeExample" language="dart" />
        </section>

        <section>
            <h2 id="cache" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Caching</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Translation data is cached in memory by the provider. If you change translation
                files at runtime (e.g. during development), call <code>Lang.clearCache()</code>
                to reload them.
            </p>
            <CodeBlock :code="cacheExample" language="dart" />
        </section>

        <section>
            <h2 id="namespaces" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Namespaces</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Namespaces allow loading translations for specific packages or modules.
            </p>
            <CodeBlock :code="namespaceExample" language="dart" />
        </section>

        <section>
            <h2 id="custom-provider" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom providers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can swap out the translation backend by using a custom <code>LangProvider</code>.
            </p>
            <CodeBlock :code="customProviderExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const configExample = `// config/app.dart
final config = {
  'app': {
    'locale': 'en',
    'fallbackLocale': 'en',
  },
};`

const filesExample = `lang/
  en/
    en.json
    messages.json
    validation.json
  ar/
    ar.json
    messages.json

// lang/en/en.json (global namespace)
{
  "welcome": "Welcome, :name!",
  "apples": "One apple|:count apples"
}`

const retrievingExample = `// lang/en/messages.json
// {"welcome": "Welcome to our application!"}

final msg = Lang.t('messages.welcome');`

const fieldExample = `// lang/en/fields.json
// {"email": "Email address", "groups.name": "Group Name", "start_time": "Start Time"}

final label = Lang.getField('email'); // "Email address"
final indexed = Lang.getField('groups.0.name'); // "Group Name"
final leaf = Lang.getField('schedule_days.0.start_time'); // "Start Time"`

const paramsExample = `// lang/en/messages.json
// {"welcome": "Welcome, :name"}

final msg = Lang.t('messages.welcome', {'name': 'Dayle'});`

const choiceExample = `// lang/en/messages.json
// {"apples": "One apple|:count apples"}

final msg = Lang.choice('messages.apples', 10);`

const localeExample = `// Set global locale (affects everything)
Lang.setGlobalLocale('ar');
Lang.setFallbackLocale('en');

// Override for a single request
Lang.setRequestLocale('fr');

final msg = Lang.t('messages.welcome');`

const cacheExample = `// Reload translations from disk (clears in-memory cache)
Lang.clearCache();`

const namespaceExample = `// Load translations for a custom namespace
Lang.loadNamespace('admin', 'en', {
  'dashboard': 'Admin dashboard',
});

// Use the namespaced translation
final label = Lang.t('dashboard', namespace: 'admin');`

const customProviderExample = `// A minimal custom provider can be used for testing or advanced setups.
// It must implement LangProvider.
class MemoryLangProvider extends LangProvider {
  @override
  String t(String key, {Map<String, dynamic>? parameters, String? locale, String? namespace}) {
    return 'custom-$key';
  }

  // ... implement the rest of LangProvider methods ...
}

Lang.use(MemoryLangProvider());

final msg = Lang.t('messages.welcome');`

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/advanced-features/websockets', title: 'Websockets' },
    { label: 'Next', path: '/docs/v2.2/advanced-features/exceptions', title: 'Error Handling' }
]

definePageMeta({
    layout: 'docs'
})
</script>