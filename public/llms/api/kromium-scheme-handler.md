# KromiumSchemeHandler

```kotlin
object KromiumSchemeHandler
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.scheme`
- **Category:** Custom Schemes
- **Since Version:** v1.0.0.150-b11

## Description

Factory utilities for creating turnkey KromiumAssetHandler instances to serve web assets from JVM classpath or local directories via custom protocols.

## Methods

### `fromClasspath()`

```kotlin
fun fromClasspath(resourcePath: String = "", classLoader: ClassLoader = KromiumSchemeHandler::class.java.classLoader, spaFallback: String? = null, defaultHeaders: Map<String, String> = emptyMap()): KromiumAssetHandler
```

Creates an asset handler that streams resources bundled inside the application JAR or classpath.

- **Param** `resourcePath: String` (default: `""`) — Base path within classpath (e.g. 'web').
- **Param** `classLoader: ClassLoader` (default: `KromiumSchemeHandler::class.java.classLoader`) — ClassLoader used to locate resources.
- **Param** `spaFallback: String?` (default: `null`) — Optional fallback file (e.g. 'index.html') served on extensionless GET routes for SPAs.
- **Param** `defaultHeaders: Map<String, String>` (default: `emptyMap()`) — Default headers appended to every response.
- **Returns:** `KromiumAssetHandler`

### `fromDirectory()`

```kotlin
fun fromDirectory(directory: File, spaFallback: String? = null, defaultHeaders: Map<String, String> = emptyMap()): KromiumAssetHandler
```

Creates an asset handler that serves files from a local directory on disk with directory traversal protection.

- **Param** `directory: File` — The local root directory containing web assets.
- **Param** `spaFallback: String?` (default: `null`) — Optional fallback file name served on extensionless GET routes.
- **Param** `defaultHeaders: Map<String, String>` (default: `emptyMap()`) — Default headers appended to every response.
- **Returns:** `KromiumAssetHandler`

### `create()`

```kotlin
fun create(handler: KromiumAssetHandler): KromiumAssetHandler
```

Creates a custom KromiumAssetHandler from a functional lambda.

- **Param** `handler: KromiumAssetHandler` — The functional handler implementation.
- **Returns:** `KromiumAssetHandler`

### `sanitizePath()`

```kotlin
fun sanitizePath(rawPath: String): String?
```

Sanitizes a requested URL path against directory traversal attempts. Returns null if path is malicious.

- **Param** `rawPath: String` — Raw requested URL path.
- **Returns:** `String?`

