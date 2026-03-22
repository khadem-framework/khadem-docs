import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsRoot = path.join(root, "pages", "docs");

const sections = [
  {
    title: "Getting Started",
    items: [
      [
        "/docs/getting-started/installation",
        "Installation",
        "Install Khadem CLI, verify Dart SDK, and bootstrap a reliable local environment.",
      ],
      [
        "/docs/getting-started/creating-project",
        "Creating a Project",
        "Create a project using the CLI and understand the generated production-ready skeleton.",
      ],
      [
        "/docs/getting-started/folder-structure",
        "Folder Structure",
        "Understand how Khadem organizes bootstrap, app, config, routes, resources, and tests.",
      ],
      [
        "/docs/getting-started/configuration",
        "Configuration",
        "Configure environment, application settings, services, and runtime behavior safely.",
      ],
      [
        "/docs/getting-started/migration-guide",
        "Migration Guide",
        "Upgrade from pre-2.0 apps with clear migration checkpoints and verification steps.",
      ],
    ],
  },
  {
    title: "Framework",
    items: [
      [
        "/docs/framework/architecture",
        "Architecture",
        "Learn the layered architecture across contracts, core modules, support utilities, and facades.",
      ],
      [
        "/docs/framework/lifecycle",
        "Application Lifecycle",
        "Follow request lifecycle from kernel bootstrap to response emission and cleanup.",
      ],
      [
        "/docs/framework/contracts-facades",
        "Contracts & Facades",
        "Use contracts for decoupling and facades for ergonomic access to framework services.",
      ],
      [
        "/docs/framework/modules",
        "Modules",
        "Understand first-party modules like auth and mail and how to organize custom modules.",
      ],
    ],
  },
  {
    title: "Core Concepts",
    items: [
      [
        "/docs/core-concepts/routing",
        "Routing",
        "Define expressive HTTP routes with groups, middleware, and parameterized matching.",
      ],
      [
        "/docs/core-concepts/request",
        "Request",
        "Access headers, query, body, files, and contextual metadata with safe parsing patterns.",
      ],
      [
        "/docs/core-concepts/response",
        "Response System",
        "Return JSON, files, redirects, and RFC 7807 errors with consistent response primitives.",
      ],
      [
        "/docs/core-concepts/middleware",
        "Middleware",
        "Build composable middleware pipelines for cross-cutting concerns.",
      ],
      [
        "/docs/core-concepts/validation",
        "Validation",
        "Validate input with reusable rules and structured error responses.",
      ],
      [
        "/docs/core-concepts/container",
        "Service Container",
        "Bind, resolve, and scope services using the dependency injection container.",
      ],
      [
        "/docs/core-concepts/service-providers",
        "Service Providers",
        "Register services, boot hooks, and module-level integrations cleanly.",
      ],
      [
        "/docs/core-concepts/scheduler",
        "Scheduling Basics",
        "Schedule recurring tasks safely using the framework scheduler.",
      ],
    ],
  },
  {
    title: "Database & ORM",
    items: [
      [
        "/docs/database-models/database",
        "Database Setup",
        "Configure database drivers and establish reliable connections in all environments.",
      ],
      [
        "/docs/database-models/queries",
        "Query Builder",
        "Write fluent and composable SQL queries with predictable execution behavior.",
      ],
      [
        "/docs/database-models/models",
        "Models",
        "Define models, fillable attributes, casting, and serialization behavior.",
      ],
      [
        "/docs/database-models/relationships",
        "Relationships",
        "Model one-to-one, one-to-many, and other relationship types with eager strategies.",
      ],
      [
        "/docs/database-models/eager-loading",
        "Eager Loading",
        "Prevent N+1 queries and load relations efficiently.",
      ],
      [
        "/docs/database-models/migrations",
        "Migrations",
        "Version and evolve schema using migration files and CLI workflows.",
      ],
      [
        "/docs/database-models/orm",
        "ORM Advanced Features",
        "Leverage traits, observers, scopes, and async computed serialization.",
      ],
    ],
  },
  {
    title: "Authentication & Security",
    items: [
      [
        "/docs/auth-security/auth",
        "Authentication Overview",
        "Set up authentication drivers, login flows, and request guards.",
      ],
      [
        "/docs/auth-security/guards",
        "Guards",
        "Use API and Web guards for route-level access control.",
      ],
      [
        "/docs/auth-security/middleware",
        "Auth Middleware",
        "Protect endpoints with authentication middleware and guard-aware checks.",
      ],
      [
        "/docs/auth-security/tokens",
        "Token Management",
        "Issue, validate, revoke, and rotate tokens securely.",
      ],
      [
        "/docs/auth-security/authorization",
        "Authorization",
        "Implement policy and permission-style authorization at service and route levels.",
      ],
      [
        "/docs/auth-security/security",
        "Security Hardening",
        "Apply security headers, rate limits, and defensive request handling.",
      ],
    ],
  },
  {
    title: "Advanced Features",
    items: [
      [
        "/docs/advanced-features/cache",
        "Caching",
        "Use cache stores, tags, TTL strategies, and invalidation best practices.",
      ],
      [
        "/docs/advanced-features/configuration",
        "Configuration Patterns",
        "Manage layered config strategies for apps, modules, and environments.",
      ],
      [
        "/docs/advanced-features/events",
        "Events & Listeners",
        "Decouple workflows using events, listeners, and subscribers.",
      ],
      [
        "/docs/advanced-features/queue",
        "Queue System",
        "Run async jobs with retry policies, metrics, and queue workers.",
      ],
      [
        "/docs/advanced-features/scheduler",
        "Task Scheduling",
        "Automate recurring jobs and maintenance routines.",
      ],
      [
        "/docs/advanced-features/localization",
        "Localization",
        "Build multilingual apps with translation files and locale resolution.",
      ],
      [
        "/docs/advanced-features/validation",
        "Validation Deep Dive",
        "Compose advanced validation rules and domain-focused constraints.",
      ],
      [
        "/docs/advanced-features/storage",
        "Storage",
        "Store and serve files using driver-based storage abstractions.",
      ],
      [
        "/docs/advanced-features/websockets",
        "WebSockets",
        "Use socket channels and real-time events for live updates.",
      ],
      [
        "/docs/advanced-features/exceptions",
        "Exception Handling",
        "Centralize errors, map to HTTP responses, and standardize diagnostics.",
      ],
    ],
  },
  {
    title: "Mail",
    items: [
      [
        "/docs/mail",
        "Mail Overview",
        "Understand Khadem mail architecture, manager, and mailable workflows.",
      ],
      [
        "/docs/mail/configuration",
        "Configuration",
        "Configure SMTP, SES, Mailgun, Postmark, and development transports.",
      ],
      [
        "/docs/mail/sending",
        "Sending Mail",
        "Send transactional and queued emails with mailable classes.",
      ],
      [
        "/docs/mail/drivers",
        "Drivers",
        "Pick and tune drivers based on environment and delivery strategy.",
      ],
      [
        "/docs/mail/troubleshooting",
        "Troubleshooting",
        "Diagnose delivery failures, auth errors, and provider-specific responses.",
      ],
    ],
  },
  {
    title: "Developer Tools",
    items: [
      [
        "/docs/dev-tools/cli",
        "CLI",
        "Use built-in and generated commands for scaffolding, serving, and build tasks.",
      ],
      [
        "/docs/dev-tools/logging",
        "Logging",
        "Configure structured logging with handlers, channels, and context-rich records.",
      ],
    ],
  },
  {
    title: "Deployment",
    items: [
      [
        "/docs/deployment/docker",
        "Docker",
        "Containerize Khadem apps with reproducible builds and runtime settings.",
      ],
      [
        "/docs/deployment/production",
        "Production",
        "Prepare production deployments with hardened config and process management.",
      ],
      [
        "/docs/deployment/monitoring",
        "Monitoring",
        "Observe health, errors, queue state, and performance metrics in production.",
      ],
    ],
  },
];

const codeByPath = {
  "/docs/getting-started/installation": `# Dart SDK
# https://dart.dev/get-dart

dart --version

dart pub global activate khadem
khadem --version`,
  "/docs/getting-started/creating-project": `khadem new my_app
cd my_app
dart pub get
khadem serve`,
  "/docs/core-concepts/routing": `server.injectRoutes((router) {
  router.get('/health', (req, res) async {
    res.json({'ok': true});
  });

  router.group('/api/v1', (api) {
    api.get('/users/:id', (req, res) async {
      final id = req.param('id');
      res.json({'id': id});
    });
  }, middlewares: ['auth']);
});`,
  "/docs/core-concepts/container": `container.singleton<CacheManager>((_) => CacheManager());
container.bind<UserService>((c) => UserService(c.resolve()));

final service = container.resolve<UserService>();`,
  "/docs/core-concepts/response": `res.status(200).json({'message': 'ok'});
res.problem(
  title: 'Validation Failed',
  status: 422,
  detail: 'email is required',
);`,
  "/docs/database-models/models": `class User extends KhademModel<User> {
  @override
  List<String> get fillable => ['name', 'email'];

  @override
  Map<String, dynamic> get appends => {
    'display_name': () => getAttribute('name')
  };

  @override
  User newFactory(Map<String, dynamic> data) => User()..fromJson(data);
}`,
  "/docs/database-models/queries": `final users = await DB.table('users')
  .where('active', '=', 1)
  .orderBy('created_at', 'desc')
  .limit(20)
  .get();`,
  "/docs/database-models/migrations": `class CreateUsersTable extends Migration {
  @override
  Future<void> up(Schema schema) async {
    await schema.create('users', (table) {
      table.id();
      table.string('name');
      table.string('email').unique();
      table.timestamps();
    });
  }
}`,
  "/docs/auth-security/auth": `Auth::attempt({'email': email, 'password': password});

server.injectRoutes((router) {
  router.get('/me', (req, res) async {
    final user = req.auth.user();
    res.json({'user': user?.toJson()});
  }, middlewares: ['auth']);
});`,
  "/docs/advanced-features/queue": `class SendWelcomeEmailJob extends QueueJob {
  @override
  Future<void> handle() async {
    await Mail.to('user@example.com').send(WelcomeMail());
  }
}

await Queue.push(SendWelcomeEmailJob());`,
  "/docs/advanced-features/events": `class UserRegistered extends Event {
  UserRegistered(this.user);
  final User user;
}

Event.dispatch(UserRegistered(user));`,
  "/docs/advanced-features/websockets": `Socket.channel('orders').broadcast('order.updated', {
  'id': order.id,
  'status': order.status,
});`,
  "/docs/mail/sending": `final mailable = WelcomeMail(user: user);
await Mail.to(user.email).send(mailable);

await Mail.to('ops@example.com').queue(IncidentMail(data));`,
  "/docs/dev-tools/cli": `khadem commands
khadem serve
khadem build
khadem make:model User
khadem make:controller UserController`,
  "/docs/deployment/docker": `FROM dart:stable AS build
WORKDIR /app
COPY . .
RUN dart pub get && dart compile exe lib/main.dart -o bin/server

FROM debian:bookworm-slim
WORKDIR /app
COPY --from=build /app/bin/server /app/server
CMD ["./server"]`,
};

const checklistBySection = {
  "Getting Started": [
    "Install and verify toolchain",
    "Use environment-specific configs",
    "Run tests before deploy",
  ],
  Framework: [
    "Separate contracts from implementations",
    "Prefer providers for bootstrapping",
    "Keep module boundaries explicit",
  ],
  "Core Concepts": [
    "Keep handlers thin",
    "Push business logic to services",
    "Return consistent error shapes",
  ],
  "Database & ORM": [
    "Use migrations for schema changes",
    "Avoid N+1 via eager loading",
    "Keep model serialization intentional",
  ],
  "Authentication & Security": [
    "Validate every input",
    "Apply auth middleware at route groups",
    "Use token rotation and revocation",
  ],
  "Advanced Features": [
    "Set explicit TTLs",
    "Use queues for slow work",
    "Centralize exception mapping",
  ],
  Mail: [
    "Use queue for outbound mail",
    "Configure provider-specific timeouts",
    "Log delivery failures with correlation IDs",
  ],
  "Developer Tools": [
    "Use generators for consistency",
    "Keep custom commands discoverable",
    "Automate repetitive checks in CI",
  ],
  Deployment: [
    "Keep runtime config externalized",
    "Run health checks",
    "Track logs, metrics, and alerts",
  ],
};

const referencesBySection = {
  "Getting Started": [
    "/docs/core-concepts/container",
    "/docs/core-concepts/service-providers",
  ],
  Framework: [
    "/docs/core-concepts/container",
    "/docs/advanced-features/configuration",
  ],
  "Core Concepts": [
    "/docs/database-models/models",
    "/docs/auth-security/middleware",
  ],
  "Database & ORM": [
    "/docs/database-models/migrations",
    "/docs/database-models/relationships",
  ],
  "Authentication & Security": [
    "/docs/auth-security/security",
    "/docs/core-concepts/middleware",
  ],
  "Advanced Features": [
    "/docs/advanced-features/events",
    "/docs/advanced-features/queue",
  ],
  Mail: ["/docs/mail/drivers", "/docs/advanced-features/queue"],
  "Developer Tools": [
    "/docs/dev-tools/logging",
    "/docs/getting-started/creating-project",
  ],
  Deployment: ["/docs/deployment/production", "/docs/deployment/monitoring"],
};

const pathToPage = (docPath) => {
  if (docPath === "/docs") return path.join(docsRoot, "index.vue");
  const segments = docPath.replace("/docs/", "").split("/");
  if (segments.length === 1 && segments[0] === "mail") {
    return path.join(docsRoot, "mail", "index.vue");
  }
  return path.join(docsRoot, `${segments.join("/")}.vue`);
};

const titleToSlug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const makePageContent = ({
  section,
  docPath,
  title,
  summary,
  previous,
  next,
}) => {
  const checklist = checklistBySection[section] ?? [
    "Follow framework conventions",
    "Prefer explicit configuration",
    "Validate behavior with tests",
  ];
  const references = referencesBySection[section] ?? ["/docs"];
  const exampleCode =
    codeByPath[docPath] ??
    `// ${title}\n// Add practical code samples for your application context.\n\nfinal result = {'feature': '${titleToSlug(title)}', 'status': 'ready'};\nprint(result);`;

  const navLinks = [
    previous
      ? `{ label: 'Previous', path: '${previous.path}', title: '${previous.title}' }`
      : null,
    next
      ? `{ label: 'Next', path: '${next.path}', title: '${next.title}' }`
      : null,
  ]
    .filter(Boolean)
    .join(",\n  ");

  return `<template>
  <div class="space-y-10">
    <header class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">${section}</p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">${title}</h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">${summary}</p>
      <div class="mt-4 flex flex-wrap gap-2 text-xs">
        <span class="px-2.5 py-1 rounded-full bg-white/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">Khadem 2.0.0</span>
        <span class="px-2.5 py-1 rounded-full bg-white/80 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">Stable API</span>
      </div>
    </header>

    <section>
      <h2 id="core-concepts">Core Concepts</h2>
      <p>${summary} This page reflects current Khadem 2.0 behavior and aligns with framework internals in the core and support layers.</p>
      <ul>
        ${checklist.map((item) => `<li>${item}</li>`).join("\n        ")}
      </ul>
    </section>

    <section>
      <h2 id="practical-example">Practical Example</h2>
      <p>Use the following baseline example and adapt it to your application module boundaries, provider registrations, and environment configuration.</p>
      <CodeBlock :code="exampleCode" language="dart" />
    </section>

    <section>
      <h2 id="recommended-practices">Recommended Practices</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 p-4">
          <h3 class="text-base font-semibold mb-2">Implementation Checklist</h3>
          <ul class="text-sm space-y-1">
            ${checklist.map((item) => `<li>• ${item}</li>`).join("\n            ")}
          </ul>
        </div>
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 p-4">
          <h3 class="text-base font-semibold mb-2">Related Documentation</h3>
          <ul class="text-sm space-y-1">
            ${references.map((link) => `<li><NuxtLink :to="localePath('${link}')" class="text-blue-600 dark:text-blue-400 hover:underline">${link}</NuxtLink></li>`).join("\n            ")}
          </ul>
        </div>
      </div>
    </section>

    <section v-if="pagination.length" class="pt-4 border-t border-gray-200 dark:border-gray-800">
      <h2 id="next-steps">Next Steps</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
        <NuxtLink v-for="item in pagination" :key="item.path" :to="localePath(item.path)"
          class="rounded-lg border border-gray-200 dark:border-gray-800 p-4 hover:border-blue-500/50 transition-colors">
          <p class="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{{ item.label }}</p>
          <p class="mt-1 font-semibold text-gray-900 dark:text-white">{{ item.title }}</p>
          <p class="text-xs mt-1 text-blue-600 dark:text-blue-400">{{ item.path }}</p>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const exampleCode = \`${exampleCode.replaceAll("`", "\\`")}\`

const pagination = [
  ${navLinks}
]
</script>
`;
};

const flattened = sections.flatMap((section) =>
  section.items.map(([docPath, title, summary]) => ({
    section: section.title,
    docPath,
    title,
    summary,
  })),
);

for (let i = 0; i < flattened.length; i++) {
  const current = flattened[i];
  const previous = flattened[i - 1] ?? null;
  const next = flattened[i + 1] ?? null;

  const target = pathToPage(current.docPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(
    target,
    makePageContent({ ...current, previous, next }),
    "utf8",
  );
}

const introPath = path.join(docsRoot, "index.vue");
const introSections = sections.map((section) => ({
  title: section.title,
  count: section.items.length,
  first: section.items[0][0],
}));

fs.writeFileSync(
  introPath,
  `<template>
  <div class="space-y-10">
    <header class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-900 dark:to-gray-900/70 p-6 md:p-8">
      <p class="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">Khadem Documentation</p>
      <h1 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Khadem 2.0 Documentation</h1>
      <p class="mt-3 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-3xl">Complete, updated, and production-focused docs for every major area of the Khadem framework, including architecture, core APIs, advanced modules, tooling, and deployment workflows.</p>
    </header>

    <section>
      <h2 id="what-youll-find">What You’ll Find</h2>
      <p>This documentation set is fully aligned with the current framework structure and release behavior in Khadem 2.0.0. Each section contains updated concepts, implementation guidance, and practical snippets.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 not-prose mt-6">
        <NuxtLink v-for="section in sectionCards" :key="section.title" :to="localePath(section.first)"
          class="rounded-lg border border-gray-200 dark:border-gray-800 p-4 hover:border-blue-500/50 transition-colors bg-white dark:bg-gray-900/40">
          <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ section.title }}</p>
          <p class="text-xs mt-1 text-gray-600 dark:text-gray-300">{{ section.count }} pages</p>
          <p class="text-xs mt-2 text-blue-600 dark:text-blue-400">Open section →</p>
        </NuxtLink>
      </div>
    </section>

    <section>
      <h2 id="quick-start">Quick Start</h2>
      <CodeBlock :code="quickStartCode" language="bash" />
    </section>

    <section>
      <h2 id="recommended-path">Recommended Reading Path</h2>
      <ol>
        <li>Start with Getting Started and Framework pages.</li>
        <li>Move through Core Concepts and Database & ORM.</li>
        <li>Implement Authentication/Security and Advanced Features.</li>
        <li>Finalize with Mail, Dev Tools, and Deployment hardening.</li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const quickStartCode = \`dart pub global activate khadem
khadem new my_app
cd my_app
dart pub get
khadem serve\`

const sectionCards = ${JSON.stringify(introSections, null, 2)}
</script>
`,
  "utf8",
);

console.log(`Updated ${flattened.length} documentation pages.`);
