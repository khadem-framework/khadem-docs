<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
        Typed APIs &amp; OpenAPI 3.1
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Define strongly-typed <code>RequestDto&lt;T&gt;</code> schemas that validate incoming requests at runtime and automatically emit OpenAPI 3.1 specifications and Swagger UI docs.
      </p>
    </header>

    <section>
      <h2 id="request-dto" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Defining a Request DTO</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        <code>RequestDto&lt;T&gt;</code> pairs Khadem validation rules (strings, <code>RuleBuilder</code>, nested dot notation, and wildcards) with a type-safe constructor and automatic JSON Schema 2020-12 mapping.
      </p>
      <CodeBlock :code="dtoExample" language="dart" />
    </section>

    <section>
      <h2 id="typed-routes" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Typed Routes &amp; Groups</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Register typed handlers with <code>router.typedGet</code>, <code>router.typedPost</code>, <code>typedPut</code>, <code>typedPatch</code>, or <code>typedDelete</code>. Invalid payloads fail automatically with RFC 7807 Problem Details (HTTP <code>422</code>).
      </p>
      <CodeBlock :code="typedRouteExample" language="dart" />
    </section>

    <section>
      <h2 id="openapi-endpoints" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Serving OpenAPI 3.1 &amp; Swagger UI</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Expose <code>/openapi.json</code> and <code>/docs</code> directly from your router using <code>serveOpenApi</code> and <code>serveSwaggerUi</code>, or generate specs offline with <code>OpenApiGenerator</code>.
      </p>
      <CodeBlock :code="openApiExample" language="dart" />
    </section>
  </div>
</template>

<script setup lang="ts">
const dtoExample = `import 'package:khadem/openapi.dart';

class CreateUserDto {
  final String name;
  final String email;
  final int age;

  const CreateUserDto({
    required this.name,
    required this.email,
    required this.age,
  });

  static final schema = RequestDto<CreateUserDto>(
    name: 'CreateUserDto',
    description: 'Payload for creating a user account',
    rules: {
      'name': 'required|string|min:2|max:80',
      'email': 'required|email',
      'age': 'required|integer|min:18|max:120',
    },
    fromMap: (data) => CreateUserDto(
      name: data['name'] as String,
      email: data['email'] as String,
      age: (data['age'] as num).toInt(),
    ),
  );
}`

const typedRouteExample = `import 'package:khadem/openapi.dart';
import 'package:khadem/routing.dart';

void registerApiRoutes(Router router) {
  router.group(
    prefix: '/api/v1',
    tags: const ['Users'],
    security: const [{'bearerAuth': []}],
    routes: (api) {
      api.typedPost<CreateUserDto>(
        '/users',
        name: 'users.store',
        dto: CreateUserDto.schema,
        handler: (req, res, body) async {
          res.status(201).sendJson({'name': body.name, 'email': body.email});
        },
        openApi: RouteOpenApiMetadata(
          summary: 'Create a new user',
          responses: {
            201: ApiResponseSpec.created(description: 'User created'),
          },
        ),
      );
    },
  );
}`

const openApiExample = `router.serveOpenApi(
  info: const OpenApiInfo(
    title: 'My Khadem API',
    version: '1.0.0',
  ),
  securitySchemes: [
    OpenApiSecurityScheme.bearerJwt(),
  ],
);

router.serveSwaggerUi(
  path: '/docs/v2.3',
  openApiPath: '/openapi.json',
  title: 'My Khadem API Docs',
);`

const pagination = [
  { label: 'Previous', path: '/docs/v2.3/core-concepts/validation', title: 'Validation' },
  { label: 'Next', path: '/docs/v2.3/core-concepts/container', title: 'Service Container' }
]

definePageMeta({
  layout: 'docs'
})
</script>
