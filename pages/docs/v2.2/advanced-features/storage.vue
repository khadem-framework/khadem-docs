<template>
    <div class="space-y-8">
        <header class="mb-10">
            <h1 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl mb-4">File Storage
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300">
                Khadem's storage system provides a unified API for working with files across multiple disks and drivers.
                Store and retrieve files, manage metadata, generate URLs, and more.
            </p>
        </header>

        <section>
            <h2 id="config" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Configuration</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Storage disks are configured in <code>lib/config/storage.dart</code> (or your app's equivalent).
                Khadem reads this config during boot and registers disks with the <code>StorageManager</code>.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The built-in driver is <code>local</code>. Additional drivers can be registered through
                <code>StorageManager.registerDriver</code> in application setup.
            </p>
            <CodeBlock :code="configExample" language="dart" />
        </section>

        <section>
            <h2 id="retrieving" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Retrieving Files</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                The <code>get</code> method returns file bytes, and <code>readString</code> returns text.
            </p>
            <CodeBlock :code="retrievingExample" language="dart" />
        </section>

        <section>
            <h2 id="storing" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Storing Files</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can store raw bytes, plain text, and uploaded files.
            </p>
            <CodeBlock :code="storingExample" language="dart" />
        </section>

        <section>
            <h2 id="streams" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Streams</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For large files, stream data instead of loading all bytes into memory.
            </p>
            <CodeBlock :code="streamExample" language="dart" />
        </section>

        <section>
            <h2 id="file-ops" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">File Operations</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Storage supports metadata and file management operations out of the box.
            </p>
            <CodeBlock :code="operationsExample" language="dart" />
        </section>

        <section>
            <h2 id="urls" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">URLs</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can generate paths/URLs directly from disks, including temporary URLs.
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For the local driver, <code>url</code> and <code>temporaryUrl</code> resolve to a file path.
                Remote drivers may return public/signed HTTP URLs.
            </p>
            <CodeBlock :code="urlExample" language="dart" />
        </section>

        <section>
            <h2 id="downloads" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">File Downloads</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                You can return a file download response using the `download` method on the response object.
            </p>
            <CodeBlock :code="downloadExample" language="dart" />
        </section>

        <section>
            <h2 id="public-access" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Public access</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                If you serve user-uploaded files from a public folder (e.g. <code>public/storage</code>),
                use the included <code>storage:link</code> command to create the necessary symbolic link.
            </p>
            <CodeBlock :code="linkExample" language="dart" />
        </section>

        <section>
            <h2 id="asset-facade" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Asset Facade</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                For public-facing assets and helper methods, you can also use the <code>Asset</code> facade.
            </p>
            <CodeBlock :code="assetExample" language="dart" />
        </section>

        <section>
            <h2 id="s3-storage" class="text-2xl font-bold text-gray-900 dark:text-white mb-4">S3-Compatible Object Storage (<code>s3_storage</code>)</h2>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
                Starting in v2.2, Khadem includes the standalone, framework-agnostic <code>s3_storage</code> package
                under <code>packages/s3_storage</code> for AWS S3, MinIO, Cloudflare R2, and Backblaze B2 using AWS Signature v4.
                It supports object CRUD, streaming multipart uploads, and presigned GET/PUT URLs.
            </p>
            <CodeBlock :code="s3Example" language="dart" />
        </section>

    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const configExample = `class StorageConfig {
  static Map<String, dynamic> get config => {
        'default': 'local',
        'disks': {
          'local': {
            'driver': 'local',
            'root': 'storage',
          },
          'public': {
            'driver': 'local',
            'root': 'public/assets',
          },
        },
      };
}`

const retrievingExample = `// Read bytes from the default disk (usually 'local')
final contents = await Storage.get('file.jpg');

// Or specify a disk explicitly
final publicContents = await Storage.disk('public').get('file.jpg');

// Read and write text
await Storage.writeString('logs/app.log', 'Boot completed');
final log = await Storage.readString('logs/app.log');

if (await Storage.disk('local').exists('file.jpg')) {
  // ...
}`

const storingExample = `// Store raw bytes on the default disk
await Storage.put('file.jpg', contents);

// Store an uploaded file
final upload = request.file('avatar');
if (upload != null) {
  await Storage.put('avatars/\${upload.filename}', upload.data);
}`

const streamExample = `// Stream out a large file
final stream = Storage.getStream('videos/big.mp4');

// Store from a stream
await Storage.putStream('videos/copy.mp4', stream);`

const operationsExample = `// Metadata
final size = await Storage.size('file.jpg');
final mime = await Storage.mimeType('file.jpg');
final modifiedAt = await Storage.lastModified('file.jpg');

// File and directory operations
await Storage.copy('file.jpg', 'archive/file.jpg');
await Storage.move('archive/file.jpg', 'archive/final-file.jpg');
await Storage.makeDirectory('reports/2026');
final files = await Storage.listFiles('reports');
await Storage.deleteDirectory('reports/tmp');`

const urlExample = `final publicDisk = Storage.disk('public');

// Physical URL/path provided by disk driver
final fileUrl = publicDisk.url('avatars/user.png');

// Temporary URL (driver-dependent)
final tempUrl = await Storage.temporaryUrl(
    'exports/report.csv',
    DateTime.now().add(Duration(minutes: 15)),
);`

const downloadExample = `// Return a download response (expects a File instance)
final file = File('storage/app/public/file.jpg');
return response.download(file);`

const linkExample = `// Create a symlink from public/storage to storage/app/public
// (requires admin privileges or Developer Mode on Windows)
await Process.run('dart', ['run', 'khadem', 'storage:link']);`

const assetExample = `// Generate public URLs
final logoUrl = Asset.image('images/logo.png');
final uploadedUrl = Asset.storage('avatars/user.png');

// Store a file through AssetService helpers (default disk: public)
final savedPath = await Asset.storeFile('avatars/user.png', bytes);

// Convenience utilities
final exists = await Asset.fileExists(savedPath);
final extension = Asset.getFileExtension('report.pdf');`

const s3Example = `import 'package:s3_storage/s3_storage.dart';

final s3 = S3Storage(
  endpoint: 'https://s3.us-east-1.amazonaws.com',
  region: 'us-east-1',
  accessKey: 'YOUR_ACCESS_KEY',
  secretKey: 'YOUR_SECRET_KEY',
  bucket: 'my-app-bucket',
);

// Upload object with custom metadata
await s3.putObject(
  key: 'exports/report.txt',
  body: 'Hello S3 from Khadem!',
  contentType: 'text/plain',
  options: const PutObjectOptions(metadata: {'env': 'production'}),
);

// Stream large files via automatic multipart upload
await s3.uploadStreamMultipart(
  key: 'backups/archive.tar.gz',
  stream: File('archive.tar.gz').openRead(),
);

// Generate presigned GET and PUT URLs
final downloadUrl = s3.presignGetObject(
  key: 'exports/report.txt',
  expiresIn: const Duration(minutes: 15),
);
final uploadUrl = s3.presignPutObject(
  key: 'uploads/avatar.png',
  contentType: 'image/png',
  expiresIn: const Duration(minutes: 10),
);

s3.close();`

const pagination = [
    { label: 'Previous', path: '/docs/v2.2/advanced-features/cache', title: 'Cache' },
    { label: 'Next', path: '/docs/v2.2/advanced-features/websockets', title: 'Websockets' }
]

definePageMeta({
    layout: 'docs'
})
</script>