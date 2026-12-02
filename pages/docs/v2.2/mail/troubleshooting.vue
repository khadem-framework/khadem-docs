<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Troubleshooting</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Having trouble sending mail? Khadem includes built-in diagnostic tools to help solve common issues.
      </p>
    </header>

    <section>
      <h2 id="smtp" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">SMTP Diagnostics</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        If you are encountering connection timeouts or authentication errors, check your application logs for detailed
        error messages. Ensure your SMTP credentials are correct and that your firewall allows outbound connections on
        the configured SMTP port (e.g., 587 or 465).
      </p>
      <CodeBlock :code="smtpDiagnosticsExample" language="dart" />
    </section>

    <section>
      <h2 id="transport-test" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Test transport configuration
      </h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        You can test connectivity for any registered transport before sending real emails.
      </p>
      <CodeBlock :code="transportTestExample" language="dart" />
    </section>

    <section>
      <h2 id="common-issues" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Common issues</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        These checks solve most mail delivery problems in local and production environments.
      </p>
      <CodeBlock :code="commonIssuesExample" language="text" />
    </section>

    <section>
      <h2 id="safe-debugging" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Safe debugging workflow</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Use the <code>log</code> driver first, validate message composition, then switch to SMTP/API transport.
      </p>
      <CodeBlock :code="safeDebuggingExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const smtpDiagnosticsExample = `final smtpConfig = SmtpConfig(
  host: 'smtp.gmail.com',
  port: 587,
  encryption: 'tls',
  timeout: 30,
);

final report = await SmtpDiagnostics.testConnection(smtpConfig);
print(SmtpDiagnostics.generateDiagnosticMessage(report));

if (!report.isHealthy) {
  // Handle connectivity issue before attempting sends
}`

const transportTestExample = `// Test default transport
final defaultOk = await Mail.test();

// Test specific transport
final smtpOk = await Mail.test('smtp');
final mailgunOk = await Mail.test('mailgun');

if (!smtpOk) {
  print('SMTP transport test failed');
}`

const commonIssuesExample = `Connection timeout:
- verify SMTP host and port
- check firewall egress rules
- increase SMTP_TIMEOUT

Authentication failed:
- verify username/password or API token
- use provider-specific app password (for providers that require it)

No recipient/content errors:
- ensure at least one recipient
- ensure subject is set
- ensure text or html body is present

Template rendering errors:
- verify view name exists
- await mailer.view(...) before send()`

const safeDebuggingExample = `// 1) Start with log transport
// mail.default = 'log'

await Mail.to('dev@example.com')
  .subject('Debug email')
  .text('Verifying mail flow')
  .send();

// 2) Switch to smtp or API driver only after payload looks correct
// mail.default = 'smtp'`

const pagination = [
  { label: 'Previous', path: '/docs/v2.2/mail/drivers', title: 'Drivers' },
  { label: 'Next', path: '/docs/v2.2/deployment/docker', title: 'Docker' }
]

definePageMeta({
  layout: 'docs'
})
</script>
