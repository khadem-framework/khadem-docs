<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                Rate Limiting &amp; Trusted Proxies
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Protect your API from IP spoofing, brute-force attacks, and boundary bursts with fail-closed proxy
                validation and distributed Redis-backed sliding-window rate limiting.
            </p>
        </header>

        <section>
            <h2 id="trusted-proxies" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Trusted Proxy Resolution</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Starting in v2.2, <code>req.ip</code>, <code>req.isSecure</code>, and <code>req.origin</code> are
                <strong>fail-closed by default</strong>: forwarded headers (<code>X-Forwarded-For</code>,
                <code>X-Real-IP</code>, <code>X-Forwarded-Proto</code>, <code>X-Forwarded-Host</code>) are ignored
                unless the direct TCP peer (<code>req.remoteIp</code>) matches a configured trusted proxy or CIDR range.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                When trusted, <code>TrustedProxyResolver</code> walks <code>X-Forwarded-For</code> from
                <strong>right to left</strong>, skipping trusted proxy hops to defeat client-spoofed prefixes.
                Register <code>TrustedProxyMiddleware</code> before rate-limiting middleware so downstream limiters
                key by the verified client IP.
            </p>
            <CodeBlock :code="trustedProxyExample" language="dart" />
        </section>

        <section>
            <h2 id="in-memory" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Single-Node Rate Limiting</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>RateLimitMiddleware</code> includes memory-bounded tracking (<code>maxTrackedKeys</code>, default
                <code>10,000</code>), custom <code>keyExtractor</code>, route <code>skip</code> predicates, and standard
                <code>Retry-After</code> / <code>X-RateLimit-*</code> headers.
            </p>
            <CodeBlock :code="inMemoryExample" language="dart" />
        </section>

        <section>
            <h2 id="distributed" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Distributed Rate Limiting (Redis / Cache)</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For multi-instance or multi-isolate (<code>ServerCluster</code>) deployments, use
                <code>DistributedRateLimitMiddleware</code> with <code>CacheRateLimitStore</code> backed by
                <code>RedisCacheDriver</code> or <code>ICacheManager</code>. It uses a dual-bucket sliding-window
                counter to eliminate window-boundary bursts and supports three outage resilience modes via
                <code>RateLimitFailureMode</code>: <code>fallbackToMemory</code>, <code>failClosed</code> (503), and
                <code>failOpen</code>.
            </p>
            <CodeBlock :code="distributedExample" language="dart" />
        </section>
    </div>
</template>

<script setup lang="ts">
const trustedProxyExample = `import 'package:khadem/http.dart';
import 'package:khadem/support.dart';

// Option 1: Register as global middleware (recommended)
server.applyMiddleware([
  // Trust loopback Nginx/Caddy or RFC 1918 private VPC subnets:
  TrustedProxyMiddleware.privateNetworks(),

  // Or specify exact proxy CIDRs (e.g. Cloudflare / internal ALB):
  // TrustedProxyMiddleware(
  //   TrustedProxyConfig(
  //     proxies: {'10.0.0.0/8', '172.16.0.0/12'},
  //     trustForwardedHost: false,
  //   ),
  // ),
]);

// Option 2: Or configure globally before starting:
TrustedProxyConfig.global = const TrustedProxyConfig.loopback();`

const inMemoryExample = `import 'package:khadem/support.dart';

server.applyMiddleware([
  RateLimitMiddleware(
    maxRequests: 60,
    window: const Duration(minutes: 1),
    maxTrackedKeys: 10000,
    skip: (req) => req.path == '/health',
  ),
]);`

const distributedExample = `import 'package:khadem/cache.dart';
import 'package:khadem/support.dart';

final redis = RedisCacheDriver(
  host: '127.0.0.1',
  port: 6379,
  password: 'strong-redis-password',
);

final rateStore = CacheRateLimitStore.driver(redis);

server.applyMiddleware([
  TrustedProxyMiddleware.privateNetworks(),
  DistributedRateLimitMiddleware(
    store: rateStore,
    maxRequests: 100,
    window: const Duration(minutes: 1),
    failureMode: RateLimitFailureMode.fallbackToMemory,
    keyExtractor: (req) => req.ip,
    skip: (req) => req.path == '/health',
  ),
]);`

definePageMeta({
    layout: 'docs'
})
</script>
