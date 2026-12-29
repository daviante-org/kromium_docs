# KromiumLoadError

```kotlin
data class KromiumLoadError(
    val errorCode: Int,
    val errorText: String,
    val failedUrl: String
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.navigation`
- **Category:** Navigation & Lifecycle
- **Since Version:** v1.0.0.150-b11

## Description

Represents a failure that occurred during page navigation or loading.

## Constructors

```kotlin
KromiumLoadError(errorCode: Int, errorText: String, failedUrl: String)
```

Constructs a load error descriptor.

- `errorCode: Int` — Numeric error code indicating the cause of the failure.
- `errorText: String` — Human-readable description of the error.
- `failedUrl: String` — The URL that failed to load.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`errorCode`** | `Int` | Numeric error code indicating the cause of the failure. |
| **`errorText`** | `String` | Human-readable description of the error. |
| **`failedUrl`** | `String` | The URL that failed to load. |

