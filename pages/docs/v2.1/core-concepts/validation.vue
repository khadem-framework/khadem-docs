<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Validation</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Validate request data using rule strings, custom Rule objects, and nested field support.
            </p>
        </header>

        <section>
            <h2 id="request-validation" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Validate a Request
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Call <code>req.validate</code> with a map of rules. If validation fails, it throws a
                <code>ValidationException</code> which is automatically handled by the framework (returning 422
                Unprocessable Entity).
            </p>
            <CodeBlock :code="validateRequest" language="dart" />
        </section>

        <section>
            <h2 id="rules" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Rules and Bail</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>bail</code> to stop validation on the first failure. Nested collections are supported with dot
                notation.
            </p>
            <CodeBlock :code="rulesExample" language="dart" />
        </section>

        <section>
            <h2 id="validate-data" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Validate Specific
                Data</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>req.validateData</code> when you need to validate a specific payload map instead of the full
                parsed request body.
            </p>
            <CodeBlock :code="validateDataExample" language="dart" />
        </section>

        <section>
            <h2 id="messages" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom Messages</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can pass field-specific custom messages as the second argument to <code>req.validate</code>.
            </p>
            <CodeBlock :code="messagesExample" language="dart" />
        </section>

        <section>
            <h2 id="custom" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom Rule Classes</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Extend the <code>Rule</code> base class for domain-specific validations.
            </p>
            <CodeBlock :code="customRule" language="dart" />
        </section>

        <section>
            <h2 id="rule-builder" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Fluent RuleBuilder</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem also provides a fluent <code>RuleBuilder</code> for composing rules in Dart.
            </p>
            <CodeBlock :code="ruleBuilderExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const validateRequest = `await req.validate({
  'email': 'required|email',
  'password': 'required|min:8'
});`

const rulesExample = `await req.validate({
  'email': 'bail|required|email',
  'attachments': 'nullable|array',
  'attachments.*': 'file|max:5120'
});`

const validateDataExample = `final payload = {
    'email': req.getString('email'),
    'password': req.getString('password'),
};

await req.validateData(payload, {
    'email': 'required|email',
    'password': 'required|min:8',
});`

const messagesExample = `await req.validate(
    {
        'email': 'required|email',
        'password': 'required|min:8',
    },
    messages: {
        'email.required': 'Email is required.',
        'password.min': 'Password must be at least 8 characters.',
    },
);`

const customRule = `import 'dart:async';
import 'package:khadem/contracts.dart';

class IsEven extends Rule {
  @override
  String get signature => 'is_even';

  @override
  FutureOr<bool> passes(ValidationContext context) {
    if (context.value == null) return false;
    final intVal = int.tryParse(context.value.toString());
    return intVal != null && intVal % 2 == 0;
  }

  @override
  String message(ValidationContext context) => 'The :attribute must be even.';
}

// Usage
await req.validate({
  'count': ['required', IsEven()]
});`

const ruleBuilderExample = `import 'package:khadem/validation.dart';

await req.validate({
    'email': RuleBuilder().bail().required().email().build(),
    'age': RuleBuilder().required().integer().min(18).build(),
});`

const pagination = [
    { label: 'Previous', path: '/docs/v2.1/core-concepts/response', title: 'Response System' },
    { label: 'Next', path: '/docs/v2.1/core-concepts/container', title: 'Service Container' }
]

definePageMeta({
    layout: 'docs'
})
</script>