# KromiumCustomScheme

```kotlin
data class KromiumCustomScheme @JvmOverloads constructor(
    val schemeName: String,
    val isStandard: Boolean = true,
    val isLocal: Boolean = true,
    val isDisplayIsolated: Boolean = false,
    val isSecure: Boolean = true,
    val isCorsEnabled: Boolean = true,
    val isCspBypassing: Boolean = false,
    val isFetchEnabled: Boolean = true
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.scheme`
- **Category:** Custom Schemes
- **Since Version:** v1.0.0.150-b11

## Description

Configuration for registering a custom protocol scheme with the underlying Chromium engine.

## Constructors

```kotlin
KromiumCustomScheme(schemeName: String, isStandard: Boolean = true, isLocal: Boolean = true, isDisplayIsolated: Boolean = false, isSecure: Boolean = true, isCorsEnabled: Boolean = true, isCspBypassing: Boolean = false, isFetchEnabled: Boolean = true)
```

Constructs a custom protocol scheme registration configuration.

- `schemeName: String` — The name of the custom protocol scheme (e.g. 'app').
- `isStandard: Boolean` (default: `true`) — If true, the scheme will be treated as a standard scheme with authority/host component.
- `isLocal: Boolean` (default: `true`) — If true, the scheme will be treated as local, similar to file://.
- `isDisplayIsolated: Boolean` (default: `false`) — If true, the scheme can only be displayed from other origins with the same scheme.
- `isSecure: Boolean` (default: `true`) — If true, treated as secure (HTTPS-equivalent: Web Crypto, Service Workers, Storage).
- `isCorsEnabled: Boolean` (default: `true`) — If true, cross-origin requests (CORS) from/to this scheme are permitted.
- `isCspBypassing: Boolean` (default: `false`) — If true, Content Security Policy enforcements are bypassed.
- `isFetchEnabled: Boolean` (default: `true`) — If true, the Fetch API is allowed for this scheme.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`schemeName`** | `String` | The name of the custom protocol scheme. |
| **`isStandard`** | `Boolean` | If true, treated as a standard scheme with authority/host component. |
| **`isLocal`** | `Boolean` | If true, treated as local, similar to file://. |
| **`isDisplayIsolated`** | `Boolean` | If true, can only be displayed from other origins with the same scheme. |
| **`isSecure`** | `Boolean` | If true, treated as secure (HTTPS-equivalent). |
| **`isCorsEnabled`** | `Boolean` | If true, CORS from/to this scheme are permitted. |
| **`isCspBypassing`** | `Boolean` | If true, CSP enforcements are bypassed. |
| **`isFetchEnabled`** | `Boolean` | If true, Fetch API is allowed for this scheme. |

## Methods

### `secure()` *(companion)*

```kotlin
fun secure(schemeName: String): KromiumCustomScheme
```

Creates a secure, local custom scheme with CORS and standard URL handling enabled.

- **Param** `schemeName: String` — The name of the scheme.
- **Returns:** `KromiumCustomScheme`

### `standard()` *(companion)*

```kotlin
fun standard(schemeName: String): KromiumCustomScheme
```

Creates a standard custom scheme without local origin isolation.

- **Param** `schemeName: String` — The name of the scheme.
- **Returns:** `KromiumCustomScheme`

