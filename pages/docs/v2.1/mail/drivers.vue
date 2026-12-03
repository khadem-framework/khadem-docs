<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Mail Drivers</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem includes drivers for SMTP, Mailgun, Postmark, Amazon SES, and more.
      </p>
    </header>

    <section>
      <h2 id="smtp" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">SMTP Driver</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Use <code>smtp</code> for traditional SMTP servers. Configure host, port, credentials,
        encryption, and timeout.
      </p>
      <CodeBlock :code="smtpDriverExample" language="dart" />
    </section>

    <section>
      <h2 id="mailgun" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Mailgun Driver</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Use <code>mailgun</code> for Mailgun HTTP API delivery.
      </p>
      <CodeBlock :code="mailgunDriverExample" language="dart" />
    </section>

    <section>
      <h2 id="ses" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Amazon SES Driver</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Use <code>ses</code> for AWS-based sending.
      </p>
      <CodeBlock :code="sesDriverExample" language="dart" />
    </section>

    <section>
      <h2 id="postmark" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Postmark Driver</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Use <code>postmark</code> for transactional API-based email.
      </p>
      <CodeBlock :code="postmarkDriverExample" language="dart" />
    </section>

    <section>
      <h2 id="dev-test" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Development and test drivers</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        <code>log</code> logs outgoing mail without delivering, and <code>array</code>
        stores messages in memory for tests.
      </p>
      <CodeBlock :code="devTestExample" language="dart" />
    </section>

    <section>
      <h2 id="selecting" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Selecting a driver</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Set <code>mail.default</code> in config, or choose a transport at runtime with
        <code>Mail.mailer(name)</code>.
      </p>
      <CodeBlock :code="selectDriverExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const smtpDriverExample = `'default': 'smtp',
'smtp': {
  'host': env.getOrDefault('SMTP_HOST', 'smtp.mailtrap.io'),
  'port': env.getInt('SMTP_PORT', defaultValue: 2525),
  'username': env.get('SMTP_USERNAME'),
  'password': env.get('SMTP_PASSWORD'),
  'encryption': env.getOrDefault('SMTP_ENCRYPTION', 'tls'),
  'timeout': env.getInt('SMTP_TIMEOUT', defaultValue: 30),
}`

const mailgunDriverExample = `'default': 'mailgun',
'mailgun': {
  'domain': env.get('MAILGUN_DOMAIN'),
  'api_key': env.get('MAILGUN_API_KEY'),
  'endpoint': env.getOrDefault('MAILGUN_ENDPOINT', 'https://api.mailgun.net'),
}`

const sesDriverExample = `'default': 'ses',
'ses': {
  'access_key_id': env.get('SES_ACCESS_KEY_ID'),
  'secret_access_key': env.get('SES_SECRET_ACCESS_KEY'),
  'region': env.getOrDefault('SES_REGION', 'us-east-1'),
  'configuration_set': env.get('SES_CONFIGURATION_SET'),
}`

const postmarkDriverExample = `'default': 'postmark',
'postmark': {
  'server_token': env.get('POSTMARK_SERVER_TOKEN'),
  'message_stream': env.getOrDefault('POSTMARK_MESSAGE_STREAM', 'outbound'),
}`

const devTestExample = `// Development: write messages to logs
'default': 'log'

// Testing: keep messages in memory
'default': 'array'`

const selectDriverExample = `// Runtime selection
await Mail.mailer('smtp')
  .to('user@example.com')
  .subject('SMTP mail')
  .text('This message uses SMTP transport')
  .send();

await Mail.mailer('log')
  .to('dev@example.com')
  .subject('Logged mail')
  .text('This message is only logged')
  .send();`

const pagination = [
  { label: 'Previous', path: '/docs/v2.1/mail/sending', title: 'Sending Mail' },
  { label: 'Next', path: '/docs/v2.1/mail/troubleshooting', title: 'Troubleshooting' }
]

definePageMeta({
  layout: 'docs'
})
</script>
