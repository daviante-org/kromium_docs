# KromiumDownloadProgress

```kotlin
data class KromiumDownloadProgress(
    val bytesRead: Long,
    val totalBytes: Long?,
    val fraction: Float
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.download`
- **Category:** Downloads
- **Since Version:** v1.0.0.150-b11

## Description

Detailed download progress state.

## Constructors

```kotlin
KromiumDownloadProgress(bytesRead: Long, totalBytes: Long?, fraction: Float)
```

Constructs a download progress record.

- `bytesRead: Long` — Number of bytes downloaded so far.
- `totalBytes: Long?` — Expected total file size in bytes, or null if unknown.
- `fraction: Float` — Fraction of download completed from 0.0f to 1.0f.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`bytesRead`** | `Long` | Number of bytes downloaded so far. |
| **`totalBytes`** | `Long?` | Expected total file size in bytes, or null if unknown. |
| **`fraction`** | `Float` | Fraction of download completed from 0.0f to 1.0f. |
| **`percentage`** | `Int` | Calculated percentage (0 to 100). |
| `Initial` *(companion)* | `KromiumDownloadProgress` | Initial download progress instance with 0 bytes read and 0.0f fraction. |

