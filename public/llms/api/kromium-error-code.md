# KromiumErrorCode

```kotlin
enum class KromiumErrorCode
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.error`
- **Category:** Error Handling
- **Since Version:** v1.0.0.150-b11

## Description

Standardized error codes for programmatic recovery and telemetry.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`INITIALIZATION_ERROR`** | `KromiumErrorCode.INITIALIZATION_ERROR` | Failed to initialize native engine. |
| **`UNSUPPORTED_PLATFORM`** | `KromiumErrorCode.UNSUPPORTED_PLATFORM` | The current OS/architecture is not supported. |
| **`INSTALLATION_FAILED`** | `KromiumErrorCode.INSTALLATION_FAILED` | Failed to unpack or install the engine binaries. |
| **`DOWNLOAD_DISABLED`** | `KromiumErrorCode.DOWNLOAD_DISABLED` | Engine download is disabled but binaries were not found. |
| **`NO_BUNDLE_AVAILABLE`** | `KromiumErrorCode.NO_BUNDLE_AVAILABLE` | No binary bundle available for this platform. |
| **`DOWNLOAD_FAILED`** | `KromiumErrorCode.DOWNLOAD_FAILED` | Failed to download engine binaries. |
| **`CHECKSUM_MISMATCH`** | `KromiumErrorCode.CHECKSUM_MISMATCH` | Downloaded bundle checksum does not match expected hash. |
| **`EXTRACTION_FAILED`** | `KromiumErrorCode.EXTRACTION_FAILED` | Failed to extract bundle archive. |
| **`MALICIOUS_ARCHIVE`** | `KromiumErrorCode.MALICIOUS_ARCHIVE` | Zip Slip or path traversal detected in archive. |
| **`BOOTSTRAP_FAILED`** | `KromiumErrorCode.BOOTSTRAP_FAILED` | Bootstrap sequence failed to locate or initialize engine. |
| **`INSTALLATION_CORRUPTED`** | `KromiumErrorCode.INSTALLATION_CORRUPTED` | Existing installation files are corrupt or incomplete. |
| **`JS_TIMEOUT`** | `KromiumErrorCode.JS_TIMEOUT` | JavaScript evaluation timed out. |
| **`INVALID_CONFIG`** | `KromiumErrorCode.INVALID_CONFIG` | Provided configuration is invalid or missing required fields. |
| **`PROXY_ERROR`** | `KromiumErrorCode.PROXY_ERROR` | Proxy configuration or authentication failed. |
| **`PDF_PRINT_FAILED`** | `KromiumErrorCode.PDF_PRINT_FAILED` | PDF export operation failed. |
| **`FRAMEWORK_REQUIRED`** | `KromiumErrorCode.FRAMEWORK_REQUIRED` | UI framework must be explicitly specified. |
| **`CANVAS_NOT_AVAILABLE`** | `KromiumErrorCode.CANVAS_NOT_AVAILABLE` | Rendering surface canvas is not yet ready or visible. |
| **`UNKNOWN`** | `KromiumErrorCode.UNKNOWN` | Unclassified error. |

