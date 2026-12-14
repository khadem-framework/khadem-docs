<template>
  <div class="space-y-10">
    <header
      class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Developer Tools</p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">CLI</h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">The Khadem CLI streamlines project
        creation, serving, builds, and code generation.</p>
    </header>

    <section>
      <h2 id="core">Core commands</h2>
      <CodeBlock :code="coreCommands" language="bash" />
    </section>

    <section>
      <h2 id="doctor">Project &amp; Environment Diagnostics (v2.4)</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Run <code>khadem doctor</code> to verify Dart SDK compatibility (<code>&gt;=3.10.0</code>),
        <code>pubspec.yaml</code>, <code>config/</code>, writable <code>storage/</code> directories,
        <code>.env</code> security audit status, and optional live SQLite/DB/Redis reachability.
      </p>
      <CodeBlock :code="doctorCommands" language="bash" />
    </section>

    <section>
      <h2 id="security-audit">Security Audit (v2.2)</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Run <code>khadem security:audit</code> before deploying or inside CI/CD pipelines to detect weak or missing
        <code>JWT_SECRET</code> values, <code>APP_DEBUG=true</code> in production, plaintext <code>http://</code>
        <code>APP_URL</code>, missing <code>.gitignore</code> exclusions for <code>.env</code>, or unauthenticated
        Redis/log-mail configurations. Pass <code>--strict</code> to fail on high-severity findings as well as critical ones.
      </p>
      <CodeBlock :code="securityAuditCommands" language="bash" />
    </section>

    <section>
      <h2 id="discovery">Discover available commands</h2>
      <CodeBlock :code="discoveryCommands" language="bash" />
    </section>

    <section>
      <h2 id="generators">Generators</h2>
      <p>Generator commands use <code>--name</code>. Most support nested paths using <code>/</code>.</p>
      <CodeBlock :code="generatorCommands" language="bash" />
    </section>

    <section>
      <h2 id="naming">Naming and paths</h2>
      <CodeBlock :code="namingExamples" language="bash" />
    </section>

    <section>
      <h2 id="tips">Tips</h2>
      <ul>
        <li><code>khadem serve</code> supports hot reload and full restart commands while running: <code>r</code>
          (reload), <code>f</code> (restart), <code>q</code> (quit).</li>
        <li><code>khadem serve --watch</code> enables file watching for automatic reload on <code>.dart</code> changes.
        </li>
        <li><code>khadem storage:link</code> creates <code>public/storage</code> -&gt; <code>storage/app/public</code>.
          On Windows it may require Administrator privileges or Developer Mode.</li>
      </ul>
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const coreCommands = `khadem new --name=my_app
khadem serve
khadem serve --port=9001 --watch
khadem build --services=mysql,redis,sqlite
khadem storage:link
khadem security:audit
khadem doctor
khadem version
khadem --version`

const doctorCommands = `# Run local runtime, permissions, and security checks
khadem doctor

# Probe configured database and Redis TCP sockets
khadem doctor --check-connections

# Machine-readable JSON output + fail on warnings in CI
khadem doctor --json
khadem doctor --strict`

const securityAuditCommands = `# Audit current directory (.env and .gitignore)
khadem security:audit

# Audit a custom directory or env file
khadem security:audit --path=/srv/my_app --env-file=.env.production

# Fail CI build on both critical and high-severity findings
khadem security:audit --strict`

const discoveryCommands = `khadem commands`

const generatorCommands = `khadem make:model --name=Auth/User
khadem make:migration --name=CreateUsersTable
khadem make:controller --name=Api/UserController
khadem make:command --name=Maintenance/CleanupCommand
khadem make:middleware --name=Auth/EnsureAuthenticated
khadem make:provider --name=AppServiceProvider
khadem make:listener --name=User/SendWelcomeListener
khadem make:job --name=Notifications/SendDigest
khadem make:event --name=User/Registered
khadem make:observer --name=UserObserver
khadem make:seeder --name=UserSeeder
khadem make:view --name=emails/orders/shipped
khadem make:request --name=Auth/LoginRequest
khadem make:exception --name=Validation/InvalidTokenException
khadem make:mail --name=WelcomeEmail
khadem make:test --name=Auth/LoginTest
khadem make:rule --name=StrongPasswordRule`

const namingExamples = `# Creates: lib/app/models/auth/user.dart
khadem make:model --name=Auth/User

# Creates: resources/views/admin/dashboard.khdm.html
khadem make:view --name=admin/dashboard`

const pagination = [
  { label: 'Previous', path: '/docs/mail/troubleshooting', title: 'Troubleshooting' },
  { label: 'Next', path: '/docs/dev-tools/logging', title: 'Logging' }
]

definePageMeta({
  layout: 'docs'
})
</script>
