<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">
                Multi-Factor Authentication (TOTP MFA)
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem v2.2 ships with a zero-dependency RFC 6238 TOTP service, RFC 4648 Base32 codec,
                <code>otpauth://</code> provisioning URI generator, and hashed single-use recovery codes.
            </p>
        </header>

        <section>
            <h2 id="enrollment" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Enrollment &amp; Provisioning URI</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Use <code>TotpService</code> to generate a cryptographically random 160-bit Base32 secret and build a
                standard <code>otpauth://totp/...</code> URI compatible with Google Authenticator, Authy, and 1Password.
            </p>
            <CodeBlock :code="enrollmentExample" language="dart" />
        </section>

        <section>
            <h2 id="verification" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Constant-Time OTP Verification</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                <code>verifyCode()</code> validates user-entered codes across a configurable time-step skew window
                (default <code>window = 1</code>, i.e., &plusmn;30 seconds) using constant-time comparison.
                You can configure <code>digits</code> (6&ndash;8), <code>periodSeconds</code>, and
                <code>TotpAlgorithm</code> (<code>sha1</code>, <code>sha256</code>, <code>sha512</code>).
            </p>
            <CodeBlock :code="verifyExample" language="dart" />
        </section>

        <section>
            <h2 id="recovery-codes" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Single-Use Recovery Codes</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Generate backup recovery codes during MFA setup, store only their SHA-256 hashes via
                <code>hashRecoveryCode()</code>, and consume the matched index returned by
                <code>verifyRecoveryCode()</code>.
            </p>
            <CodeBlock :code="recoveryExample" language="dart" />
        </section>
    </div>
</template>

<script setup lang="ts">
const enrollmentExample = `import 'package:khadem/auth.dart';

const totp = TotpService(); // 6 digits, 30s period, SHA-1

// 1. Generate a 20-byte (160-bit) Base32 secret for the user
final secret = totp.generateSecret();

// 2. Build QR provisioning URI
final otpAuthUri = totp.buildProvisioningUri(
  secret: secret,
  accountName: 'user@example.com',
  issuer: 'Khadem App',
);`

const verifyExample = `import 'package:khadem/auth.dart';

const totp = TotpService(
  digits: 6,
  periodSeconds: 30,
  algorithm: TotpAlgorithm.sha1,
);

// Verify code submitted by the user (with +/- 1 time-step tolerance)
final isOtpValid = totp.verifyCode(userSecret, submittedOtp, window: 1);
if (!isOtpValid) {
  throw AuthException('Invalid or expired MFA code');
}`

const recoveryExample = `import 'package:khadem/auth.dart';

const totp = TotpService();

// Generate 8 backup codes to show once to the user
final plainCodes = totp.generateRecoveryCodes(count: 8);

// Persist only hashed codes in your database
final storedHashes = plainCodes.map(totp.hashRecoveryCode).toList();

// During recovery login:
final matchedIndex = totp.verifyRecoveryCode(userInputCode, storedHashes);
if (matchedIndex >= 0) {
  // Remove storedHashes[matchedIndex] so it cannot be reused
  storedHashes.removeAt(matchedIndex);
}`

definePageMeta({
    layout: 'docs'
})
</script>
