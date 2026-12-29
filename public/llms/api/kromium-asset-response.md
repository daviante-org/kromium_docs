# KromiumAssetResponse

```kotlin
class KromiumAssetResponse @JvmOverloads constructor(
    val statusCode: Int = 200,
    val statusText: String = "OK",
    val mimeType: String = "application/octet-stream",
    val contentLength: Long? = null,
    val headers: Map<String, String> = emptyMap(),
    val openStream: () -> InputStream
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.scheme`
- **Category:** Custom Schemes
- **Since Version:** v1.0.0.150-b11

## Description

Represents a virtual HTTP response returned by a KromiumAssetHandler to fulfill a custom scheme request.

## Constructors

```kotlin
KromiumAssetResponse(statusCode: Int = 200, statusText: String = "OK", mimeType: String = "application/octet-stream", contentLength: Long? = null, headers: Map<String, String> = emptyMap(), openStream: () -> InputStream)
```

Constructs a virtual HTTP response.

- `statusCode: Int` (default: `200`) — HTTP response status code.
- `statusText: String` (default: `"OK"`) — HTTP status description.
- `mimeType: String` (default: `"application/octet-stream"`) — MIME content type.
- `contentLength: Long?` (default: `null`) — Total content length in bytes, or null.
- `headers: Map<String, String>` (default: `emptyMap()`) — Response headers map.
- `openStream: () -> InputStream` — Lambda returning an InputStream to stream data.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`statusCode`** | `Int` | HTTP response status code. |
| **`statusText`** | `String` | HTTP status line description. |
| **`mimeType`** | `String` | MIME Content-Type of payload. |
| **`contentLength`** | `Long?` | Total content length in bytes if known. |
| **`headers`** | `Map<String, String>` | HTTP response headers. |
| **`openStream`** | `() -> InputStream` | Lambda returning an InputStream to stream response data. |

## Methods

### `withHeader()`

```kotlin
fun withHeader(name: String, value: String): KromiumAssetResponse
```

Returns a new copy with the specified header added or replaced.

- **Param** `name: String` — Header name.
- **Param** `value: String` — Header value.
- **Returns:** `KromiumAssetResponse`

### `withHeaders()`

```kotlin
fun withHeaders(newHeaders: Map<String, String>): KromiumAssetResponse
```

Returns a new copy with multiple headers appended.

- **Param** `newHeaders: Map<String, String>` — Map of headers to append.
- **Returns:** `KromiumAssetResponse`

### `withCors()`

```kotlin
fun withCors(allowedOrigins: String = "*"): KromiumAssetResponse
```

Appends permissive CORS headers.

- **Param** `allowedOrigins: String` (default: `"*"`) — Origins permitted (default: '*').
- **Returns:** `KromiumAssetResponse`

### `withCacheControl()`

```kotlin
fun withCacheControl(maxAgeSeconds: Int): KromiumAssetResponse
```

Sets standard Cache-Control header with max-age in seconds.

- **Param** `maxAgeSeconds: Int` — Max age in seconds.
- **Returns:** `KromiumAssetResponse`

### `withNoCache()`

```kotlin
fun withNoCache(): KromiumAssetResponse
```

Sets Cache-Control: no-cache, no-store, must-revalidate.

- **Returns:** `KromiumAssetResponse`

### `ok()` *(companion)*

```kotlin
fun ok(bytes: ByteArray, mimeType: String): KromiumAssetResponse
```

Creates a 200 OK response from a byte array.

- **Param** `bytes: ByteArray` — Payload bytes.
- **Param** `mimeType: String` — MIME Content-Type.
- **Returns:** `KromiumAssetResponse`

### `stream()` *(companion)*

```kotlin
fun stream(mimeType: String, contentLength: Long? = null, streamProvider: () -> InputStream): KromiumAssetResponse
```

Creates a streaming response from an InputStream.

- **Param** `mimeType: String` — MIME Content-Type.
- **Param** `contentLength: Long?` (default: `null`) — Total length if known.
- **Param** `streamProvider: () -> InputStream` — Provider lambda yielding stream.
- **Returns:** `KromiumAssetResponse`

### `text()` *(companion)*

```kotlin
fun text(text: String, mimeType: String = "text/plain; charset=utf-8"): KromiumAssetResponse
```

Creates a 200 OK response from text with UTF-8 encoding.

- **Param** `text: String` — String text content.
- **Param** `mimeType: String` (default: `"text/plain; charset=utf-8"`) — MIME type.
- **Returns:** `KromiumAssetResponse`

### `json()` *(companion)*

```kotlin
fun json(json: String): KromiumAssetResponse
```

Creates a 200 OK JSON response.

- **Param** `json: String` — JSON string content.
- **Returns:** `KromiumAssetResponse`

### `html()` *(companion)*

```kotlin
fun html(html: String): KromiumAssetResponse
```

Creates a 200 OK HTML response.

- **Param** `html: String` — HTML string content.
- **Returns:** `KromiumAssetResponse`

### `notFound()` *(companion)*

```kotlin
fun notFound(message: String = "404 Not Found"): KromiumAssetResponse
```

Creates a 404 Not Found response.

- **Param** `message: String` (default: `"404 Not Found"`) — Error message.
- **Returns:** `KromiumAssetResponse`

### `forbidden()` *(companion)*

```kotlin
fun forbidden(message: String = "403 Forbidden"): KromiumAssetResponse
```

Creates a 403 Forbidden response.

- **Param** `message: String` (default: `"403 Forbidden"`) — Error message.
- **Returns:** `KromiumAssetResponse`

### `error()` *(companion)*

```kotlin
fun error(statusCode: Int, message: String): KromiumAssetResponse
```

Creates a generic error response with custom status code.

- **Param** `statusCode: Int` — HTTP status code.
- **Param** `message: String` — Error message.
- **Returns:** `KromiumAssetResponse`

