<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Mail Configuration
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Khadem mail is configured via the <code>lib/config/mail.dart</code> file.
      </p>
    </header>

    <section>
      <h2 id="base" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Base configuration</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Set your default transport in <code>mail.default</code> and a default sender in
        <code>mail.from</code>. The default in new projects is usually <code>log</code>.
      </p>
      <CodeBlock :code="baseConfigExample" language="dart" />
    </section>

    <section>
      <h2 id="smtp" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">SMTP configuration</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        SMTP supports <code>tls</code>, <code>ssl</code>, or <code>none</code> encryption.
        Typical ports are 587 for TLS and 465 for SSL.
      </p>
      <CodeBlock :code="smtpConfigExample" language="dart" />
    </section>

    <section>
      <h2 id="api-drivers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">API driver configuration</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Khadem supports Mailgun, SES, and Postmark. Use the exact keys expected by the service provider.
      </p>
      <CodeBlock :code="apiConfigExample" language="dart" />
    </section>

    <section>
      <h2 id="env" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Environment variables</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Keep credentials in environment variables and map them from your mail config file.
      </p>
      <CodeBlock :code="envExample" language="bash" />
    </section>

    <section>
      <h2 id="drivers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Driver prerequisites</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        API drivers (Mailgun, Postmark, SES) usually avoid SMTP networking issues and are often easier in production.
        For local development, <code>log</code> is usually the safest default.
      </p>
      <CodeBlock :code="driverNotesExample" language="text" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const baseConfigExample = `class MailConfig {
  static final env = Khadem.env;

  static Map<String, dynamic> get config => {
        'default': env.getOrDefault('MAIL_DRIVER', 'log'),
        'from': {
          'address': env.getOrDefault('MAIL_FROM_ADDRESS', 'noreply@example.com'),
          'name': env.getOrDefault('MAIL_FROM_NAME', 'Khadem Framework'),
        },
      };
}`

const smtpConfigExample = `'smtp': {
  'host': env.getOrDefault('SMTP_HOST', 'smtp.mailtrap.io'),
  'port': env.getInt('SMTP_PORT', defaultValue: 2525),
  'username': env.get('SMTP_USERNAME'),
  'password': env.get('SMTP_PASSWORD'),
  'encryption': env.getOrDefault('SMTP_ENCRYPTION', 'tls'),
  'timeout': env.getInt('SMTP_TIMEOUT', defaultValue: 30),
}`

const apiConfigExample = `'mailgun': {
  'domain': env.get('MAILGUN_DOMAIN'),
  'api_key': env.get('MAILGUN_API_KEY'),
  'endpoint': env.getOrDefault('MAILGUN_ENDPOINT', 'https://api.mailgun.net'),
},
'ses': {
  'access_key_id': env.get('SES_ACCESS_KEY_ID'),
  'secret_access_key': env.get('SES_SECRET_ACCESS_KEY'),
  'region': env.getOrDefault('SES_REGION', 'us-east-1'),
  'configuration_set': env.get('SES_CONFIGURATION_SET'),
},
'postmark': {
  'server_token': env.get('POSTMARK_SERVER_TOKEN'),
  'message_stream': env.getOrDefault('POSTMARK_MESSAGE_STREAM', 'outbound'),
}`

const envExample = `MAIL_DRIVER=log
MAIL_FROM_ADDRESS=noreply@example.com
MAIL_FROM_NAME="Khadem Framework"

SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USERNAME=
SMTP_PASSWORD=
SMTP_ENCRYPTION=tls
SMTP_TIMEOUT=30

MAILGUN_DOMAIN=
MAILGUN_API_KEY=
MAILGUN_ENDPOINT=https://api.mailgun.net

SES_ACCESS_KEY_ID=
SES_SECRET_ACCESS_KEY=
SES_REGION=us-east-1
SES_CONFIGURATION_SET=

POSTMARK_SERVER_TOKEN=
POSTMARK_MESSAGE_STREAM=outbound`

const driverNotesExample = `log      -> development, logs emails instead of sending
array    -> testing, stores sent mail in memory for assertions
smtp     -> classic SMTP server delivery
mailgun  -> Mailgun HTTP API transport
ses      -> Amazon SES API transport
postmark -> Postmark HTTP API transport`

const pagination = [
  { label: 'Previous', path: '/docs/v2.2/mail', title: 'Overview' },
  { label: 'Next', path: '/docs/v2.2/mail/sending', title: 'Sending Mail' }
]

definePageMeta({
  layout: 'docs'
})
</script>
