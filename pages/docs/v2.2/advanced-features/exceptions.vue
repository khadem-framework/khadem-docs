<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Error Handling
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                When you start a new Khadem project, error and exception handling is already configured for you.
            </p>
        </header>

        <section>
            <h2 id="config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Exception verbosity is controlled by <code>APP_DEBUG</code> from your environment.
                During boot, Khadem configures the exception handler to include detailed messages and
                stack traces when debug is enabled.
            </p>
            <CodeBlock :code="configExample" language="dart" />
        </section>

        <section>
            <h2 id="handling" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">The Exception Handler</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                All route handlers are wrapped by the built-in <code>ExceptionHandler</code>.
                For HTTP, Khadem returns RFC 7807 Problem Details responses.
            </p>
            <CodeBlock :code="httpProblemExample" language="json" />
        </section>

        <section>
            <h2 id="built-in" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Built-in exceptions</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem includes common exception types with predefined status codes.
                Throwing one of these exceptions automatically maps to the correct response status.
            </p>
            <CodeBlock :code="builtInExceptionsExample" language="text" />
        </section>

        <section>
            <h2 id="choosing" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Which exception should I
                throw?</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use the guide below to keep your API semantics consistent.
            </p>
            <CodeBlock :code="decisionGuideExample" language="text" />
        </section>

        <section>
            <h2 id="throwing" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Throwing exceptions in
                handlers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can throw framework exceptions directly from controllers or services.
                The route wrapper catches them and serializes a problem response automatically.
            </p>
            <CodeBlock :code="throwingExample" language="dart" />
        </section>

        <section>
            <h2 id="custom" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom Exceptions</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Create custom exceptions by extending <code>AppException</code> and setting
                status, title, type, and optional details.
            </p>
            <CodeBlock :code="customExceptionExample" language="dart" />
        </section>

        <section>
            <h2 id="custom-handler" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Custom mapping
                handlers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can register custom mapping logic for non-<code>AppException</code> errors
                by using <code>ExceptionHandler.register&lt;T&gt;</code>.
            </p>
            <CodeBlock :code="customHandlerExample" language="dart" />
        </section>

        <section>
            <h2 id="debug-vs-prod" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Debug vs production
                behavior</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                In production, internal errors are sanitized to avoid leaking sensitive details.
                In debug mode, you get full error messages and optional stack traces.
            </p>
            <CodeBlock :code="debugVsProdExample" language="text" />
        </section>

        <section>
            <h2 id="reporting" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Exception reporting</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem reports exceptions through <code>ExceptionReporter</code> with request,
                user, and environment context. You can customize reporting behavior globally.
            </p>
            <CodeBlock :code="reportingExample" language="dart" />
        </section>

        <section>
            <h2 id="socket-behavior" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Socket behavior</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The same exception handler is reused in WebSocket handlers.
                Instead of RFC 7807 HTTP responses, socket clients receive an <code>error</code> packet.
            </p>
            <CodeBlock :code="socketErrorExample" language="json" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const configExample = `// CoreServiceProvider.boot(...)
final isDebug = envSystem.getBool(
    'APP_DEBUG',
    defaultValue: Khadem.isDevelopment,
);

final exceptionHandler =
        container.resolve<ExceptionHandlerContract>() as ExceptionHandler;

exceptionHandler.configure(
    showDetailedErrors: isDebug,
    includeStackTracesInResponse: isDebug,
);`

const httpProblemExample = `{
    "type": "not_found",
    "title": "Not Found",
    "status": 404,
    "detail": "User not found",
    "details": {
        "id": 42
    }
}`

const builtInExceptionsExample = `Common built-in mappings:

BadRequestException         -> 400
UnauthorizedException      -> 401
ForbiddenException         -> 403
NotFoundException          -> 404
PayloadTooLargeException   -> 413
ValidationException        -> 422
TooManyRequestsException   -> 429
DatabaseException          -> 500
StorageException           -> 500
QueueException             -> 500`

const decisionGuideExample = `Use this quick guide:

BadRequestException      -> malformed input shape, missing required parameters
ValidationException      -> rule-based field validation failed (includes field errors)
UnauthorizedException    -> user is not authenticated / invalid token
ForbiddenException       -> authenticated, but not allowed to perform this action
NotFoundException        -> requested resource does not exist
TooManyRequestsException -> request rate exceeded
DatabaseException        -> DB operation failed
Generic Exception        -> unexpected failure (mapped to 500)`

const throwingExample = `import 'package:khadem/support.dart';

Future<void> showUser(Request req, Response res) async {
    final id = req.getInt('id');
    if (id == null) {
        throw BadRequestException('Missing user id');
    }

    final user = await userRepo.find(id);
    if (user == null) {
        throw NotFoundException('User not found', details: {'id': id});
    }

    res.json({'data': user});
}`

const customExceptionExample = `import 'package:khadem/contracts.dart' show AppException;

class PlanLimitExceededException extends AppException {
    PlanLimitExceededException({required String plan, required int limit})
            : super(
                    'You reached the limit for your current plan.',
                    statusCode: 403,
                    title: 'Plan Limit Exceeded',
                    type: 'plan_limit_exceeded',
                    details: {'plan': plan, 'limit': limit},
                );
}`

const customHandlerExample = `final handler =
        Khadem.make<ExceptionHandlerContract>() as ExceptionHandler;

handler.register<FormatException>((error, stack) async {
    return ErrorResult(
        statusCode: 400,
        title: 'Invalid Format',
        message: error.message,
        type: 'invalid_format',
    );
});`

const debugVsProdExample = `APP_DEBUG=false (production):
- AppException with status >= 500: detail becomes "An internal error occurred."
- Generic Exception: detail becomes "An unexpected error occurred."
- Stack traces are not included

APP_DEBUG=true (debug):
- Original error messages are returned
- Stack traces can be included (includeStackTracesInResponse=true)
- Helpful for local development and troubleshooting`

const reportingExample = `ExceptionReporter.configure(
    includeStackTraces: true,
    includeUserContext: true,
    includeRequestContext: true,
    includeEnvironmentInfo: true,
    minimumReportLevel: 'error',
    globalContext: {
        'service': 'api',
        'team': 'backend',
    },
);

// Manual reporting when needed
try {
    await riskyOperation();
} catch (e, s) {
    ExceptionReporter.reportException(e, s, {
        'feature': 'billing',
        'operation': 'charge-customer',
    });
    rethrow;
}`

const socketErrorExample = `{
    "event": "error",
    "data": {
        "status": 422,
        "id": "req-12",
        "event": "submit",
        "message": "Validation Failed",
        "details": {
            "errors": {
                "email": ["The email field is required."]
            }
        },
        "timestamp": "2026-03-22T10:15:00.000Z"
    }
}`

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/advanced-features/localization', title: 'Localization' },
    { label: 'Next', path: '/docs/v2.2/advanced-features/scheduler', title: 'Task Scheduling' }
]

definePageMeta({
    layout: 'docs'
})
</script>