# KromiumEngineDownloadConfig

```kotlin
@ConsistentCopyVisibility
data class KromiumEngineDownloadConfig internal constructor(
    val installDir: File?,
    val source: KromiumEngineDownloadSource
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.bootstrap`
- **Category:** Bootstrap & Runtime
- **Since Version:** v1.0.0.150-b11

## Description

Configuration for downloading and installing the JCEF native engine binaries. Defaults to KromiumEngineDownloadSource.Default (version-pinned JetBrains Runtime CDN).

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`installDir`** | `File?` | Custom directory to install or load extracted JCEF engine binaries (or null to use Kromium's default user cache directory or -Dkromium.install.dir). |
| **`source`** | `KromiumEngineDownloadSource` | Download source strategy for acquiring binaries (defaults to KromiumEngineDownloadSource.Default). |

## Methods

### `builder()` *(companion)*

```kotlin
@JvmStatic fun builder(): Builder
```

Creates a new fluent builder initialized with installDir = null and source = KromiumEngineDownloadSource.Default.

- **Returns:** `Builder`

