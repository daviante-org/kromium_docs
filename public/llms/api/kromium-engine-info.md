# KromiumEngineInfo

```kotlin
data class KromiumEngineInfo(
    val installDir: File,
    val isInstalled: Boolean,
    val engineVersion: String,
    val browserVersion: String,
    val providerMetadata: Map<String, String> = emptyMap()
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.core`
- **Category:** Core Architecture
- **Since Version:** v1.0.0.150-b11

## Description

Provides information about the installed Kromium Engine.

## Constructors

```kotlin
KromiumEngineInfo(installDir: File, isInstalled: Boolean, engineVersion: String, browserVersion: String, providerMetadata: Map<String, String> = emptyMap())
```

Constructs engine metadata instance.

- `installDir: File` — Directory where the Kromium engine binaries are installed.
- `isInstalled: Boolean` — Whether the engine is currently installed.
- `engineVersion: String` — Version string of the engine.
- `browserVersion: String` — Version string of the underlying browser.
- `providerMetadata: Map<String, String>` — Additional metadata provided by the engine provider.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`installDir`** | `File` | Directory where the Kromium engine binaries are installed. |
| **`isInstalled`** | `Boolean` | Whether the engine is currently installed. |
| **`engineVersion`** | `String` | Version string of the engine. |
| **`browserVersion`** | `String` | Version string of the underlying browser. |
| **`providerMetadata`** | `Map<String, String>` | Additional metadata provided by the engine provider. |

