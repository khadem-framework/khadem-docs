<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">Events</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem's events provide a simple observer implementation, allowing you to subscribe and listen for
                various events that occur in your application.
            </p>
        </header>

        <section>
            <h2 id="registering-events" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Registering events
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>EventServiceProvider</code> to map event classes to listener classes. This provider is
                bootstrapped
                during application startup and wires your listeners into the global event dispatcher.
            </p>
            <CodeBlock :code="registerExample" language="dart" />
        </section>

        <section>
            <h2 id="subscribers" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Subscribers</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can register subscriber classes via the <code>subscribe</code> property.
                Subscribers group multiple event handler methods in one class.
            </p>
            <CodeBlock :code="subscriberExample" language="dart" />
        </section>

        <section>
            <h2 id="defining-events" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining events</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Events are plain data objects that extend <code>Event</code>. You can also use
                <code>StoppableEvent</code> to stop propagation early, or implement
                <code>ShouldBroadcast</code> to broadcast events over sockets.
            </p>
            <CodeBlock :code="eventExample" language="dart" />
        </section>

        <section>
            <h2 id="defining-listeners" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Defining listeners
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Listeners should implement <code>Listener&lt;T&gt;</code> where <code>T</code> is your event type.
                The framework will call the listener's <code>handle</code> method when the event is dispatched.
            </p>
            <CodeBlock :code="listenerExample" language="dart" />
        </section>

        <!-- <section>
            <h2 id="queued-listeners" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Queued listeners
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                To offload slow work (emails, external API calls, etc.), make the listener
                implement <code>ShouldQueue</code>. The framework will push the job to the
                configured queue driver.
            </p>
            <CodeBlock :code="queuedListenerExample" language="dart" />
        </section> -->

        <section>
            <h2 id="dispatching" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Dispatching events</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Dispatch events through the <code>Dispatcher</code> service. For compatibility
                reasons, <code>Khadem.events.dispatch()</code> still works, but the preferred
                approach is to resolve the dispatcher from the container.
            </p>
            <CodeBlock :code="dispatchExample" language="dart" />
        </section>



    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const registerExample = `import 'package:khadem/support.dart' show EventServiceProvider;

class AppEventServiceProvider extends EventServiceProvider {
  @override
  Map<Type, List<Type>> get listen => {
    OrderShipped: [
      SendShipmentNotification,
    ],
  };
}`

const eventExample = `import 'package:khadem/events.dart';

class OrderShipped extends Event {
  final Order order;

  OrderShipped(this.order);
}

// Optionally stop propagation (listener order matters)
class CriticalOrderShipped extends StoppableEvent {
  final Order order;

  CriticalOrderShipped(this.order);
}

// Broadcast to Socket channels
class BroadcastOrderShipped extends Event implements ShouldBroadcast {
  final Order order;

  BroadcastOrderShipped(this.order);

  @override
  List<String> broadcastOn() => ['orders'];

  @override
  Map<String, dynamic> broadcastWith() => {
        'orderId': order.id,
        'status': order.status,
      };
}
`

const subscriberExample = `import 'package:khadem/events.dart';

class OrderSubscriber implements Subscriber {
  @override
  void subscribe(Dispatcher dispatcher) {
    dispatcher.listenType(OrderShipped, SendShipmentNotification);
    dispatcher.listenType(OrderShipped, LogOrderActivity);
  }
}
`;

const listenerExample = `import 'package:khadem/events.dart';

class SendShipmentNotification implements Listener<OrderShipped> {
  @override
  Future<void> handle(OrderShipped event) async {
    // Access the order using event.order...
  }
}`

const queuedListenerExample = `import 'package:khadem/events.dart';

class SendShipmentNotification implements Listener<OrderShipped>, ShouldQueue {
  // Optional queue configuration
  String? connection = 'sqs';
  String? queue = 'listeners';
  int? delay = 10; // seconds

  @override
  Future<void> handle(OrderShipped event) async {
    // This will be processed in the background
  }
}`

const dispatchExample = `import 'package:khadem/khadem.dart';
import 'package:khadem/events.dart';

final dispatcher = Khadem.make<Dispatcher>();
await dispatcher.dispatch(OrderShipped(order));

// (Optional) For legacy code, the older event system is accessible via Khadem.events:
// await Khadem.events.dispatch(OrderShipped(order));
`;

const pagination = [
    { label: 'Previous', path: '/docs/v2.0/database-models/eager-loading', title: 'Eager Loading' },
    { label: 'Next', path: '/docs/v2.0/advanced-features/queue', title: 'Queues' }
]

definePageMeta({
    layout: 'docs'
})
</script>