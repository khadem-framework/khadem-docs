<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">WebSockets</h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem includes a built-in WebSocket server for real-time messaging, room broadcasts,
                and event-driven broadcasting.
            </p>
        </header>

        <section>
            <h2 id="server" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Starting the socket server
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Create a <code>SocketServer</code> with <code>SocketConfig</code>, register routes,
                then call <code>start()</code>.
            </p>
            <CodeBlock :code="serverExample" language="dart" />
        </section>

        <section>
            <h2 id="events" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Registering socket events</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can register handlers globally with <code>server.on</code> or by channel using
                <code>server.routes</code> and <code>router.channel(...).on(...)</code>.
            </p>
            <CodeBlock :code="routesExample" language="dart" />
        </section>

        <section>
            <h2 id="rooms" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Rooms</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Room APIs are available from <code>SocketContext</code> to join, leave, and broadcast
                to specific groups of clients.
            </p>
            <CodeBlock :code="roomsExample" language="dart" />
        </section>

        <section>
            <h2 id="broadcasting" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Broadcasting framework
                events</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Implement <code>ShouldBroadcast</code> on your event class.
                When dispatched through the event dispatcher, Khadem broadcasts to the returned channels.
            </p>
            <CodeBlock :code="broadcastExample" language="dart" />
        </section>

        <section>
            <h2 id="socket-facade" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Using the Socket facade
            </h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Outside socket handlers (for example in jobs and services), use the <code>Socket</code>
                facade for direct broadcasts.
            </p>
            <CodeBlock :code="facadeExample" language="dart" />
        </section>

        <section>
            <h2 id="middleware" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Handshake middleware</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Run middleware before WebSocket upgrade to enforce auth, CORS, or rate limits.
            </p>
            <CodeBlock :code="middlewareExample" language="dart" />
        </section>

        <section>
            <h2 id="packet-format" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Packet format</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Incoming messages are JSON packets with an <code>event</code> field and optional
                <code>data</code>, <code>id</code>, and <code>namespace</code>.
                If <code>id</code> is provided, Khadem responds with an <code>ack</code> packet.
            </p>
            <CodeBlock :code="packetExample" language="json" />
        </section>

        <section>
            <h2 id="client-connect" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Client connection</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Khadem uses standard WebSocket protocol packets. You can connect with the browser
                <code>WebSocket</code> API without a custom client SDK.
            </p>
            <CodeBlock :code="clientConnectExample" language="javascript" />
        </section>

        <section>
            <h2 id="client-send" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Sending events from
                client</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Send JSON packets with <code>event</code> and <code>data</code>.
                Include <code>id</code> when you want acknowledgement tracking.
            </p>
            <CodeBlock :code="clientSendExample" language="javascript" />
        </section>

        <section>
            <h2 id="route-mapping" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Route mapping: server
                to client</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For handlers like <code>router.channel('/chat').on('message', ...)</code>, the client must send
                <code>namespace: '/chat'</code> and <code>event: 'message'</code>. The snippet below shows the complete
                flow including joining the room before broadcasting.
            </p>
            <CodeBlock :code="chatRouteServerExample" language="dart" />
            <CodeBlock :code="chatRouteClientExample" language="javascript" />
        </section>

        <section>
            <h2 id="client-receive" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Handling message types
                on client</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Inbound packets usually fall into three groups: domain events,
                <code>ack</code> packets, and <code>error</code> packets.
            </p>
            <CodeBlock :code="clientReceiveExample" language="javascript" />
        </section>

        <section>
            <h2 id="client-namespace" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Namespaces from
                client</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                To target a specific channel, send the packet with a matching
                <code>namespace</code> value.
            </p>
            <CodeBlock :code="namespaceExample" language="javascript" />
        </section>

        <section>
            <h2 id="client-room-flow" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Client room flow
                example</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                A common pattern is join room, send message, then leave when done.
            </p>
            <CodeBlock :code="clientRoomFlowExample" language="javascript" />
        </section>


    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const serverExample = `import 'package:khadem/khadem.dart';
import 'package:khadem/socket.dart';

final socketServer = SocketServer(
    SocketConfig(
        port: 8080,
        pingInterval: Duration(seconds: 30),
        maxMessageBytes: 1024 * 64,
    ),
    manager: Khadem.socket,
);

registerSocketRoutes(socketServer);
await socketServer.start();`

const routesExample = `void registerSocketRoutes(SocketServer server) {
    // Global event
    server.on('ping', (context) {
        context.emit('pong', {'message': 'pong'});
    });

    // Channel event
    server.routes((router) {
        router.channel('/chat').on('join', (context) {
            context.join('chat-room');
            context.emit('chat.joined', {'room': 'chat-room'});
        });

        router.channel('/chat').on('leave', (context) {
            context.leave('chat-room');
            context.emit('chat.left', {'room': 'chat-room'});
        });

        router.channel('/chat').on('message', (context) {
            final payload = context.payload<Map<String, dynamic>>();
            context.broadcastTo('chat-room', 'chat.message', {
                'text': payload['text'],
                'from': context.client.id,
            });
        });
    });
}`

const roomsExample = `server.on('join', (context) {
    final room = context.payload<Map<String, dynamic>>()['room'] as String;
    context.join(room);
    context.emit('joined', {'room': room});
});

server.on('leave', (context) {
    final room = context.payload<Map<String, dynamic>>()['room'] as String;
    context.leave(room);
    context.emit('left', {'room': room});
});`

const broadcastExample = `class OrderCreated extends Event implements ShouldBroadcast {
  final Order order;

  OrderCreated(this.order);

  @override
    List<String> broadcastOn() => ['orders'];

    @override
    String broadcastAs() => 'orders.created';

    @override
    Map<String, dynamic> broadcastWith() => {
                'id': order.id,
                'status': order.status,
            };
}

await Khadem.make<Dispatcher>().dispatch(OrderCreated(order));`

const facadeExample = `// Broadcast to event subscribers
Socket.broadcast('system.maintenance', {
    'message': 'Maintenance starts in 10 minutes'
});

// Broadcast to a room
Socket.broadcastToRoom('orders', 'orders.refreshed', {'ok': true});

// Send to a user (when user-bound socket auth is enabled)
Socket.sendToUser(userId, 'notifications.new', {'count': 1});`

const middlewareExample = `socketServer.useHandshakeMiddleware([
    Middleware((request, response, next) async {
        // Browser WebSocket clients usually authenticate via query params.
        final token = request.query['token'];
        if (token == null || token.isEmpty) {
            response.status(401).json({'message': 'Unauthorized'});
            return;
        }
        await next();
    }, name: 'socket-auth'),
]);`

const packetExample = `{
    "event": "ping",
    "data": {"message": "hello"},
    "id": "req-1",
    "namespace": "/"
}`

const clientConnectExample = `const token = localStorage.getItem('token');
const ws = new WebSocket(
    'ws://localhost:8080?token=' + encodeURIComponent(token || '')
);

ws.addEventListener('open', () => {
    console.log('Connected to Khadem socket server');
});

ws.addEventListener('close', (event) => {
    console.log('Disconnected', event.code, event.reason);
});

ws.addEventListener('error', (event) => {
    console.error('Socket error', event);
});`

const clientSendExample = `function sendEvent(event, data, options = {}) {
    const packet = {
        event,
        data,
        ...(options.id ? { id: options.id } : {}),
        ...(options.namespace ? { namespace: options.namespace } : {}),
    };

    ws.send(JSON.stringify(packet));
}

// Fire-and-forget event
sendEvent('ping', { message: 'hello' });

// Event with acknowledgement tracking
sendEvent('join', { room: 'orders' }, { id: 'join-1' });`

const chatRouteServerExample = `server.routes((router) {
    router.channel('/chat').on('join', (context) {
        context.join('chat-room');
        context.emit('chat.joined', {'room': 'chat-room'});
    });

    router.channel('/chat').on('leave', (context) {
        context.leave('chat-room');
        context.emit('chat.left', {'room': 'chat-room'});
    });

    router.channel('/chat').on('message', (context) {
        final payload = context.payload<Map<String, dynamic>>();

        // Sends to everyone in chat-room except sender
        context.broadcastTo('chat-room', 'chat.message', {
            'text': payload['text'],
            'from': context.client.id,
        });
    });
});`

const chatRouteClientExample = `// 1) Join /chat namespace room
ws.send(JSON.stringify({
    event: 'join',
    namespace: '/chat',
    data: {},
    id: 'chat-join-1'
}));

// 2) Send chat message to /chat channel
ws.send(JSON.stringify({
    event: 'message',
    namespace: '/chat',
    data: { text: 'Hello team' },
    id: 'chat-msg-1'
}));

// 3) Handle server responses
ws.addEventListener('message', (messageEvent) => {
    const packet = JSON.parse(messageEvent.data);

    if (packet.event === 'chat.joined') {
        console.log('Joined room:', packet.data.room);
    }

    if (packet.event === 'chat.message') {
        console.log(packet.data.from + ': ' + packet.data.text);
    }
});`

const clientReceiveExample = `ws.addEventListener('message', (messageEvent) => {
    const packet = JSON.parse(messageEvent.data);

    switch (packet.event) {
        case 'ack': {
            // Khadem ack payload shape:
            // { id, event, status, data? }
            console.log('ACK', packet.data);
            break;
        }

        case 'error': {
            // Khadem error payload shape:
            // { status, id?, event?, message, details?, timestamp }
            console.error('Socket error', packet.data.message, packet.data);
            break;
        }

        default: {
            // Domain event (e.g. chat.message, orders.created, pong)
            console.log('Domain event:', packet.event, packet.data);
            break;
        }
    }
});`

const namespaceExample = `// Sends to handlers registered under router.channel('/chat')
ws.send(JSON.stringify({
    event: 'message',
    namespace: '/chat',
    data: { text: 'Hello room!' },
    id: 'chat-1',
}));`

const clientRoomFlowExample = `// 1) Join a room
ws.send(JSON.stringify({
    event: 'join',
    namespace: '/chat',
    data: {},
    id: 'join-chat-1'
}));

// 2) Send a message that server rebroadcasts to the room
ws.send(JSON.stringify({
    event: 'message',
    namespace: '/chat',
    data: { text: 'Order #932 created' },
    id: 'msg-chat-1'
}));

// 3) Leave when done
ws.send(JSON.stringify({
    event: 'leave',
    namespace: '/chat',
    data: { room: 'chat-room' },
    id: 'leave-chat-1'
}));`

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/advanced-features/storage', title: 'Storage' },
    { label: 'Next', path: '/docs/v2.2/advanced-features/localization', title: 'Localization' }
]

definePageMeta({
    layout: 'docs'
})
</script>