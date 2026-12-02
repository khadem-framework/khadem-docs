<template>
  <div class="space-y-8">
    <header class="mb-10">
      <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Sending Mail</h1>
      <p class="text-xl text-gray-600 dark:text-gray-300">
        Use the <code>Mail</code> facade or a named mailer to compose and send messages.
      </p>
    </header>

    <section>
      <h2 id="simple" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Simple message</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Compose a message with recipients, subject, and text or HTML body.
      </p>
      <CodeBlock :code="simpleExample" language="dart" />
    </section>

    <section>
      <h2 id="views" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Rendering views</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        <code>view(...)</code> is asynchronous because it renders templates. Await it before sending.
      </p>
      <CodeBlock :code="viewExample" language="dart" />
    </section>

    <section>
      <h2 id="attachments" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Attachments and embeds</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        You can attach files, attach raw bytes, and embed inline images with content IDs.
      </p>
      <CodeBlock :code="attachmentExample" language="dart" />
    </section>

    <section>
      <h2 id="mailables" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Using Mailables</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Each reusable email can be represented by a <code>Mailable</code> class.
      </p>
      <CodeBlock :code="mailableExample" language="dart" />
    </section>

    <section>
      <h2 id="queue" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Queueing mail</h2>
      <p class="text-gray-600 dark:text-gray-300 mb-4">
        Queue support is available when a queue manager is configured.
      </p>
      <CodeBlock :code="queueExample" language="dart" />
    </section>



  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const simpleExample = `await Mail.to('user@example.com')
  .cc('team@example.com')
  .subject('Welcome!')
  .text('Thanks for joining Khadem.')
  .send();`

const viewExample = `final mailer = await Mail.to('user@example.com')
  .subject('Order shipped')
  .view('emails/orders/shipped', {'orderId': 932});

await mailer.send();`

const attachmentExample = `await Mail.to('user@example.com')
  .subject('Monthly report')
  .html('<h1>Report</h1><img src="cid:logo">')
  .attach('storage/reports/march.pdf', name: 'report.pdf')
  .attachData([1, 2, 3], 'raw.bin', mimeType: 'application/octet-stream')
  .embed('public/assets/logo.png', 'logo')
  .send();`

const mailableExample = `class OrderShipped extends Mailable {
  final String email;
  final int orderId;

  OrderShipped(this.email, this.orderId);

  @override
  Future<void> build(MailerInterface mailer) async {
    final builtMailer = await mailer
      .to(email)
      .subject('Order #$orderId shipped')
      .view('emails/orders/shipped', {'orderId': orderId});

    builtMailer.header('X-Mail-Type', 'order-shipped');
  }

  @override
  Future<void> afterSend() async {
    // Optional post-send hook
  }
}

await Mail.send(OrderShipped('user@example.com', 932));`

const queueExample = `// Queue the currently built message
await Mail.to('user@example.com')
  .subject('Async digest')
  .text('This email will be sent by a queue worker')
  .queue(Duration(minutes: 1));

// Queue a mailable
await Mail.queue(
  OrderShipped('user@example.com', 932),
  Duration(minutes: 5),
);`

const pagination = [
  { label: 'Previous', path: '/docs/v2.0/mail/configuration', title: 'Configuration' },
  { label: 'Next', path: '/docs/v2.0/mail/drivers', title: 'Drivers' }
]

definePageMeta({
  layout: 'docs'
})
</script>
