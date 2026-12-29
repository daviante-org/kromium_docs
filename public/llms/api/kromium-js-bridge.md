# KromiumJsBridge

```kotlin
interface KromiumJsBridge
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.automation`
- **Category:** Automation & DOM
- **Since Version:** v1.0.0.150-b11

## Description

Facade for JavaScript execution, DOM evaluation, and text extraction.

## Methods

### `executeJavaScript()`

```kotlin
fun executeJavaScript(code: String)
```

Executes arbitrary JavaScript in the context of the current page.

- **Param** `code: String` — The JavaScript code to execute.
- **Returns:** `Unit`

### `evaluateJavaScript()`

```kotlin
suspend fun evaluateJavaScript(expression: String, timeoutMs: Long? = null, bindingTimeoutMs: Long? = null, bindingIntervalMs: Long? = null): String?
```

Executes arbitrary JavaScript asynchronously and returns the stringified response.

- **Param** `expression: String` — JavaScript expression to execute.
- **Param** `timeoutMs: Long?` (default: `null`) — Maximum evaluation timeout in ms.
- **Param** `bindingTimeoutMs: Long?` (default: `null`) — Maximum time in ms to poll for the query router function.
- **Param** `bindingIntervalMs: Long?` (default: `null`) — Polling interval in ms between router binding checks.
- **Returns:** `String?`

### `getHtml()`

```kotlin
suspend fun getHtml(): String
```

Convenience function to fetch the complete HTML of the current document (document.documentElement.outerHTML).

- **Returns:** `String`

### `getHtmlAsync()`

```kotlin
fun getHtmlAsync(): CompletableFuture<String>
```

Asynchronously fetches the complete HTML of the current document.

- **Returns:** `CompletableFuture<String>`

### `getText()`

```kotlin
suspend fun getText(): String
```

Convenience function to fetch the visible text content of the current document (document.body.innerText).

- **Returns:** `String`

### `getTextAsync()`

```kotlin
fun getTextAsync(): CompletableFuture<String>
```

Asynchronously fetches the visible text content of the current document.

- **Returns:** `CompletableFuture<String>`

### `getFaviconUrl()`

```kotlin
suspend fun getFaviconUrl(): String?
```

Attempts to resolve the URL of the page's favicon using DOM inspection.

- **Returns:** `String?`

### `getFaviconUrlAsync()`

```kotlin
fun getFaviconUrlAsync(): CompletableFuture<String?>
```

Asynchronously resolves the favicon URL.

- **Returns:** `CompletableFuture<String?>`

