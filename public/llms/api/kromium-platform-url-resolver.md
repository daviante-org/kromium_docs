# KromiumPlatformUrlResolver

```kotlin
fun interface KromiumPlatformUrlResolver
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.bootstrap`
- **Category:** Bootstrap & Runtime
- **Since Version:** v1.0.0.150-b11

## Description

Resolves the download URL for a specific platform dynamically.

## Methods

### `resolveUrl()`

```kotlin
fun resolveUrl(platform: KromiumPlatformInfo): String?
```

Resolves the download URL for a specific platform dynamically.

- **Param** `platform: KromiumPlatformInfo` — The detected host operating system and CPU architecture.
- **Returns:** `String?`

