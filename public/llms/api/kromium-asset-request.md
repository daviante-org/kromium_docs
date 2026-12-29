# KromiumAssetRequest

```kotlin
data class KromiumAssetRequest @JvmOverloads constructor(
    val url: String,
    val method: String = "GET",
    val scheme: String = "",
    val domain: String = "",
    val path: String = "/",
    val queryString: String? = null,
    val queryParameters: Map<String, String> = emptyMap(),
    val headers: Map<String, String> = emptyMap()
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.scheme`
- **Category:** Custom Schemes
- **Since Version:** v1.0.0.150-b11

## Description

Represents an incoming virtual HTTP request intercepted by a KromiumAssetHandler.

## Constructors

```kotlin
KromiumAssetRequest(url: String, method: String = "GET", scheme: String = "", domain: String = "", path: String = "/", queryString: String? = null, queryParameters: Map<String, String> = emptyMap(), headers: Map<String, String> = emptyMap())
```

Constructs an asset request descriptor.

- `url: String` — The full URL string of the intercepted request.
- `method: String` (default: `"GET"`) — The HTTP method (e.g. 'GET', 'POST').
- `scheme: String` (default: `""`) — The protocol scheme (e.g. 'app', 'https').
- `domain: String` (default: `""`) — The host or authority domain component.
- `path: String` (default: `"/"`) — The absolute request path without query strings.
- `queryString: String?` (default: `null`) — The raw URL query string (without the leading '?'), or null.
- `queryParameters: Map<String, String>` (default: `emptyMap()`) — Parsed query parameters map.
- `headers: Map<String, String>` (default: `emptyMap()`) — Request headers map.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`url`** | `String` | The full URL string of the intercepted request. |
| **`method`** | `String` | The HTTP method (e.g. 'GET', 'POST'). |
| **`scheme`** | `String` | The protocol scheme. |
| **`domain`** | `String` | The host or authority domain component. |
| **`path`** | `String` | The absolute request path without query strings. |
| **`queryString`** | `String?` | The raw URL query string, or null. |
| **`queryParameters`** | `Map<String, String>` | Parsed query parameters map. |
| **`headers`** | `Map<String, String>` | Request headers map. |

## Methods

### `getHeader()`

```kotlin
fun getHeader(name: String): String?
```

Retrieves the value of a specific HTTP header in a case-insensitive manner.

- **Param** `name: String` — The header name to lookup.
- **Returns:** `String?`

### `getQueryParam()`

```kotlin
fun getQueryParam(key: String): String?
```

Retrieves a query parameter by key.

- **Param** `key: String` — The query parameter name.
- **Returns:** `String?`

