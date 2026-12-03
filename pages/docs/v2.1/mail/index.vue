<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Mail</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem provides a clean, simple API for sending email over SMTP, Mailgun, Postmark, Amazon SES, and more.
      </p>
    </header>

    <section>
      <h2 id="quick-usage" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quick Usage</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Sending an email is simple using the global <code>Mail</code> facade.
      </p>
      <CodeBlock :code="quickExample" language="dart" />
    </section>

    <section>
      <h2 id="fluent-api" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Fluent API</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        The mailer supports recipients, CC/BCC, reply-to, HTML/text bodies, attachments,
        headers, priority, and queueing.
      </p>
      <CodeBlock :code="fluentExample" language="dart" />
    </section>

    <section>
      <h2 id="transports" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Available transports</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Built-in transport names are <code>smtp</code>, <code>mailgun</code>, <code>ses</code>,
        <code>postmark</code>, <code>log</code>, and <code>array</code>. Use
        <code>Mail.mailer(name)</code> to target a specific transport.
      </p>
      <CodeBlock :code="transportExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const quickExample = `await Mail.to('user@example.com')
  .subject('Welcome!')
  .text('Thanks for joining Khadem.')
  .send();`

const fluentExample = `await Mail.to({'email': 'user@example.com', 'name': 'Dayle'})
  .cc('team@example.com')
  .replyTo('support@example.com', 'Support Team')
  .subject('Your weekly update')
  .html('<h1>Weekly update</h1><p>Latest news...</p>')
  .text('Weekly update\n\nLatest news...')
  .header('X-Campaign', 'weekly-update')
  .priority(2)
  .send();`

const transportExample = `// Use configured default transport
await Mail.to('default@example.com')
  .subject('Default transport')
  .text('Sent with default mail transport')
  .send();

// Use a specific transport explicitly
await Mail.mailer('log')
  .to('dev@example.com')
  .subject('Debug email')
  .text('This email is logged, not delivered')
  .send();`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/testing/database-tests', title: 'Database Tests' },
  { label: 'Next', path: '/docs/v2.1/mail/configuration', title: 'Configuration' }
]

definePageMeta({
  layout: 'docs'
})
</script>
