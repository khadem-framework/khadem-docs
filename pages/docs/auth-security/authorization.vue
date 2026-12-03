<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                Authorization (Gate &amp; Policy)
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem v2.2 provides a fail-closed, AOT-compatible authorization layer with global ability gates,
                typed resource policies, and declarative route middleware.
            </p>
        </header>

        <section>
            <h2 id="gates" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining Abilities with Gate</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>Gate</code> fails closed by default: any undefined ability returns <code>false</code>.
                Register named abilities using <code>Gate.define()</code>, global pre-checks with <code>Gate.before()</code>,
                and normalize either an <code>Authenticatable</code> or a <code>Map&lt;String, dynamic&gt;</code> with
                <code>Gate.userMap(user)</code>.
            </p>
            <CodeBlock :code="gateExample" language="dart" />
        </section>

        <section>
            <h2 id="policies" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Resource Policies</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Extend <code>Policy&lt;T&gt;</code> to group authorization logic around a domain model without using
                runtime reflection (<code>dart:mirrors</code>), ensuring full compatibility with <code>khadem build</code>
                AOT binaries.
            </p>
            <CodeBlock :code="policyExample" language="dart" />
        </section>

        <section>
            <h2 id="middleware" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">AuthorizeMiddleware &amp; Controllers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Attach <code>AuthorizeMiddleware</code> directly to routes for automatic <code>401 Unauthorized</code>
                (for guests) and <code>403 Forbidden</code> responses, or call <code>await Gate.authorize(...)</code>
                inside a controller to throw a <code>ForbiddenException</code> handled as RFC 7807 Problem Details.
            </p>
            <CodeBlock :code="middlewareExample" language="dart" />
        </section>
    </div>
</template>

<script setup lang="ts">
const gateExample = `import 'package:khadem/auth.dart';

// Super-admin global bypass (return null to fall through to normal checks)
Gate.before((user, ability, [resource]) {
  final data = Gate.userMap(user);
  if (data?['role'] == 'super_admin') {
    return true;
  }
  return null;
});

// Named ability check
Gate.define('billing.view', (user, [_]) {
  final data = Gate.userMap(user);
  return data?['role'] == 'admin' || data?['role'] == 'finance';
});

final allowed = await Gate.allows(currentUser, 'billing.view');
final denied = await Gate.denies(currentUser, 'billing.view');`

const policyExample = `import 'package:khadem/auth.dart';
import 'package:khadem/contracts.dart';

class Article {
  final int id;
  final int ownerId;
  const Article(this.id, this.ownerId);
}

class ArticlePolicy extends Policy<Article> {
  @override
  Future<bool?> before(Object? user, String ability, Article? resource) async {
    if (Gate.userMap(user)?['role'] == 'admin') {
      return true;
    }
    return null;
  }

  @override
  Map<String, PolicyAbilityHandler<Article>> get abilities => {
    'create': (user, _) => Gate.userMap(user) != null,
    'update': (user, article) =>
        article != null && Gate.userMap(user)?['id'] == article.ownerId,
    'delete': (user, article) =>
        article != null && Gate.userMap(user)?['id'] == article.ownerId,
  };
}

// Register during bootstrap:
Gate.policy<Article>(ArticlePolicy());

// Class-level vs instance-level checks:
final canCreate = await Gate.allows(currentUser, 'create', Article);
final canUpdate = await Gate.allows(currentUser, 'update', article);`

const middlewareExample = `import 'package:khadem/auth.dart';

// 1. Route middleware protection
router.get(
  '/admin/billing',
  BillingController.index,
  middleware: [
    AuthMiddleware.bearer(),
    AuthorizeMiddleware('billing.view'),
  ],
);

// 2. Policy check with dynamic resource resolution
router.put(
  '/articles/:id',
  (req, res) async {
    res.sendJson({'updated': true});
  },
  middleware: [
    AuthMiddleware.bearer(),
    AuthorizeMiddleware(
      'update',
      resourceResolver: (req) => ArticleRepository.find(req.paramInt('id')!),
    ),
  ],
);

// 3. Imperative controller check (throws ForbiddenException -> HTTP 403)
router.delete('/articles/:id', (req, res) async {
  final article = await ArticleRepository.find(req.paramInt('id')!);
  await Gate.authorize(req.authenticatable, 'delete', article);
  res.sendJson({'deleted': true});
});`

definePageMeta({
    layout: 'docs'
})
</script>
