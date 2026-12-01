import fs from 'node:fs'
import path from 'node:path'

const version = process.argv[2]

if (!version || !/^v\d+\.\d+(\.\d+)?$/.test(version)) {
  console.error('Usage: node scripts/snapshot-docs-version.mjs <version> (e.g. v2.0 or v2.1)')
  process.exit(1)
}

const root = process.cwd()
const docsDir = path.join(root, 'pages', 'docs')
const targetDir = path.join(docsDir, version)

if (fs.existsSync(targetDir)) {
  fs.rmSync(targetDir, { recursive: true, force: true })
}

const isVersionDir = (name) => /^v\d+\.\d+(\.\d+)?$/.test(name)

const copyDir = (src, dest) => {
  fs.mkdirSync(dest, { recursive: true })
  const entries = fs.readdirSync(src, { withFileTypes: true })

  for (const entry of entries) {
    if (src === docsDir && (entry.name === 'versions.vue' || (entry.isDirectory() && isVersionDir(entry.name)))) {
      continue
    }

    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath)
    } else if (entry.isFile() && entry.name.endsWith('.vue')) {
      let content = fs.readFileSync(srcPath, 'utf8')
      // Rewrite internal /docs links to /docs/<version> (excluding /docs/versions and already-versioned paths)
      content = content.replace(
        /(["'`])\/docs(?!\/versions\b|\/v\d+\.\d+)(\/[^"'`]*|(?=["'`]))\1/g,
        (match, quote, subpath) => `${quote}/docs/${version}${subpath}${quote}`
      )
      fs.writeFileSync(destPath, content, 'utf8')
    }
  }
}

copyDir(docsDir, targetDir)
console.log(`Snapshot created for ${version} at ${path.relative(root, targetDir)}`)
