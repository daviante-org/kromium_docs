# KromiumStorage

```kotlin
interface KromiumStorage
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.storage`
- **Category:** Cookie & Storage
- **Since Version:** v1.0.0.150-b11

## Description

Facade for Cookie and Storage Management. Provides methods for clearing cache, reading cookies, and mutating storage state.

## Methods

### `getCookiesAsync()`

```kotlin
fun getCookiesAsync(): CompletableFuture<Map<String, String>>
```

Retrieves all cookies available to the current page.

- **Returns:** `CompletableFuture<Map<String, String>>`

### `getCookieAsync()`

```kotlin
fun getCookieAsync(name: String): CompletableFuture<String?>
```

Retrieves a specific cookie by name.

- **Param** `name: String` — The cookie name.
- **Returns:** `CompletableFuture<String?>`

### `setCookie()`

```kotlin
fun setCookie(name: String, value: String, domain: String? = null, path: String = "/", isSecure: Boolean = false, isHttpOnly: Boolean = false, expires: Date? = null): Boolean
```

Sets a cookie on the global cookie manager.

- **Param** `name: String` — Cookie name.
- **Param** `value: String` — Cookie value.
- **Param** `domain: String?` (default: `null`) — Cookie domain.
- **Param** `path: String` (default: `"/"`) — Cookie path.
- **Param** `isSecure: Boolean` (default: `false`) — Whether cookie is HTTPS only.
- **Param** `isHttpOnly: Boolean` (default: `false`) — Whether cookie is HttpOnly.
- **Param** `expires: Date?` (default: `null`) — Expiration date, or null for session cookie.
- **Returns:** `Boolean`

### `clearCookies()`

```kotlin
fun clearCookies(): Boolean
```

Clears all cookies from the global manager.

- **Returns:** `Boolean`

### `clearWebStorageAsync()`

```kotlin
fun clearWebStorageAsync(): CompletableFuture<Boolean>
```

Clears Local Storage and Session Storage for the current origin.

- **Returns:** `CompletableFuture<Boolean>`

### `clearBrowsingDataAsync()`

```kotlin
fun clearBrowsingDataAsync(clearCookies: Boolean = true, clearStorage: Boolean = true): CompletableFuture<Boolean>
```

Aggregates cookie and storage clearing.

- **Param** `clearCookies: Boolean` (default: `true`) — Whether to clear cookies.
- **Param** `clearStorage: Boolean` (default: `true`) — Whether to clear web storage.
- **Returns:** `CompletableFuture<Boolean>`

