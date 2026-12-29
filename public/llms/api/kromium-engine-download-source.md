# KromiumEngineDownloadSource

```kotlin
sealed interface KromiumEngineDownloadSource
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.bootstrap`
- **Category:** Bootstrap & Runtime
- **Since Version:** v1.0.0.150-b11

## Description

Defines the strategy for acquiring the JCEF native engine binaries (pinned JetBrains CDN default, offline manual directory, custom direct URL mirror, or GitHub Releases API).

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`Default`** | `KromiumEngineDownloadSource.Default` | Default strategy (added in v1.0.1.150-b21). Resolves directly from the version-pinned JetBrains Runtime CDN matching this Kromium release with SHA-512 checksum verification and zero GitHub API calls. |
| **`Manual`** | `KromiumEngineDownloadSource.Manual` | Offline mode: do not attempt any network download. Extracted JCEF binaries must already exist in the configured installDir. |
| **`DirectUrl`** | `KromiumEngineDownloadSource.DirectUrl` | Download the engine archive (and optional checksum) from an explicit static URL or platform-aware URL resolver. |
| **`GitHubRelease`** | `KromiumEngineDownloadSource.GitHubRelease` | Resolve and download the engine bundle dynamically from a GitHub Releases API endpoint. |

## Methods

### `defaultSource()` *(companion)*

```kotlin
@JvmStatic fun defaultSource(): KromiumEngineDownloadSource
```

Returns the provider's default version-pinned JetBrains CDN download strategy (KromiumEngineDownloadSource.Default).

- **Returns:** `KromiumEngineDownloadSource`

### `manual()` *(companion)*

```kotlin
@JvmStatic fun manual(): KromiumEngineDownloadSource
```

Returns the offline manual installation strategy (zero outbound network calls).

- **Returns:** `KromiumEngineDownloadSource`

### `directUrl()` *(companion)*

```kotlin
@JvmStatic @JvmOverloads fun directUrl(bundleUrl: String, checksumUrl: String? = null): KromiumEngineDownloadSource
```

Uses a static URL regardless of host platform, optionally verifying integrity against a remote checksum file (SHA-512 / SHA-256).

- **Param** `bundleUrl: String` — Binary bundle download URL (.tar.gz or .zip).
- **Param** `checksumUrl: String?` (default: `null`) — Optional SHA-512 or SHA-256 checksum URL.
- **Returns:** `KromiumEngineDownloadSource`

### `directUrl()` *(companion)*

```kotlin
@JvmStatic @JvmOverloads fun directUrl(bundleResolver: KromiumPlatformUrlResolver, checksumResolver: KromiumPlatformUrlResolver? = null): KromiumEngineDownloadSource
```

Uses dynamic platform resolvers to select the bundle and checksum URLs based on OS and CPU architecture.

- **Param** `bundleResolver: KromiumPlatformUrlResolver` — Platform resolver for bundle URL.
- **Param** `checksumResolver: KromiumPlatformUrlResolver?` (default: `null`) — Optional platform resolver for checksum URL.
- **Returns:** `KromiumEngineDownloadSource`

### `githubRelease()` *(companion)*

```kotlin
@JvmStatic @JvmOverloads fun githubRelease(repoOwner: String = "JetBrains", repoName: String = "JetBrainsRuntime", releaseTag: String? = null, apiBaseUrl: String = "https://api.github.com"): KromiumEngineDownloadSource
```

Resolves engine release assets from a GitHub Releases API endpoint.

- **Param** `repoOwner: String` (default: `"JetBrains"`) — GitHub repository owner.
- **Param** `repoName: String` (default: `"JetBrainsRuntime"`) — GitHub repository name.
- **Param** `releaseTag: String?` (default: `null`) — Specific release tag or null for latest.
- **Param** `apiBaseUrl: String` (default: `"https://api.github.com"`) — GitHub API base URL.
- **Returns:** `KromiumEngineDownloadSource`

