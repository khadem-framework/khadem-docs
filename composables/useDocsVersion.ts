import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getDocsNavigation } from '~/config/docs-navigation'
import { docsVersions, latestDocsVersion, type DocsVersion } from '~/config/versions'

const stripLocalePrefix = (path: string): string => {
  return path.replace(/^\/(en|ar)(?=\/|$)/, '') || '/'
}

const normalizeTrailingSlash = (path: string): string => {
  if (path.length > 1 && path.endsWith('/')) {
    return path.slice(0, -1)
  }
  return path
}

export const useDocsVersion = () => {
  const route = useRoute()

  /**
   * Detects the active documentation version from the current route path.
   * Versioned tracks live under `/docs/vX.Y/...`, while the latest release lives under `/docs/...`.
   */
  const currentVersion = computed<DocsVersion>(() => {
    const cleanPath = stripLocalePrefix(route.path)

    const matchedTrack = docsVersions.find(
      (v) =>
        v.basePath !== '/docs' &&
        (cleanPath === v.basePath || cleanPath.startsWith(`${v.basePath}/`))
    )

    return matchedTrack ?? latestDocsVersion
  })

  const isLegacyVersion = computed(() => currentVersion.value.status !== 'latest')

  /**
   * Maps a canonical `/docs/...` path to the active (or target) version's basePath.
   */
  const versionedPath = (canonicalDocsPath: string, targetVersion?: DocsVersion): string => {
    const version = targetVersion ?? currentVersion.value
    const normalized = canonicalDocsPath.startsWith('/docs')
      ? canonicalDocsPath
      : `/docs${canonicalDocsPath.startsWith('/') ? '' : '/'}${canonicalDocsPath}`

    if (version.basePath === '/docs') {
      return normalized
    }

    const suffix = normalized.slice('/docs'.length)
    return `${version.basePath}${suffix}`
  }

  /**
   * Given the current route, returns the equivalent path in `targetVersion`,
   * falling back to `targetVersion.basePath` if that page does not exist in `targetVersion`.
   */
  const switchVersionPath = (targetVersion: DocsVersion): string => {
    const cleanPath = normalizeTrailingSlash(stripLocalePrefix(route.path))
    const active = currentVersion.value

    if (!cleanPath.startsWith('/docs')) {
      return targetVersion.basePath
    }

    const relativeSubpath =
      active.basePath === '/docs'
        ? cleanPath.slice('/docs'.length)
        : cleanPath.slice(active.basePath.length)

    const canonicalCandidate = normalizeTrailingSlash(`/docs${relativeSubpath}`)
    const targetNavItems = getDocsNavigation(targetVersion.id).flatMap((s) => s.items)
    const existsInTarget = targetNavItems.some(
      (item) => normalizeTrailingSlash(item.path) === canonicalCandidate
    )

    if (!existsInTarget && canonicalCandidate !== '/docs') {
      return targetVersion.basePath
    }

    if (targetVersion.basePath === '/docs') {
      return canonicalCandidate || '/docs'
    }

    return `${targetVersion.basePath}${relativeSubpath}` || targetVersion.basePath
  }

  return {
    versions: docsVersions,
    latestVersion: latestDocsVersion,
    currentVersion,
    isLegacyVersion,
    versionedPath,
    switchVersionPath
  }
}
