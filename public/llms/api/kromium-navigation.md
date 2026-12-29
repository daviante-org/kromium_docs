# KromiumNavigation

```kotlin
interface KromiumNavigation
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.navigation`
- **Category:** Navigation & Lifecycle
- **Since Version:** v1.0.0.150-b11

## Description

Facade for browser navigation operations. Provides URL loading with lifecycle stage awaiting, history traversal, HTML injection, network idle detection, and reload/stop controls.

### When to Use

Access via browser.navigation to load URLs, navigate history, wait for page lifecycle stages, or detect network idle state.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`navigationState`** | `StateFlow<KromiumNavigationState>` | Observable state stream of the browser's navigation and loading status. |

## Methods

### `loadUrl()`

```kotlin
suspend fun loadUrl(url: String, waitUntil: NavigationStage = NavigationStage.LOADED, timeoutMs: Long = 10_000L): Boolean
```

Loads a specific URL in the browser and suspends until the navigation reaches the requested stage.

- **Param** `url: String` — The URL to load.
- **Param** `waitUntil: NavigationStage` (default: `NavigationStage.LOADED`) — The lifecycle stage to await (default: LOADED).
- **Param** `timeoutMs: Long` (default: `10000L`) — Maximum time to wait in milliseconds.
- **Returns:** `Boolean`

### `loadUrl()`

```kotlin
fun loadUrl(url: String)
```

Loads a specific URL in the browser without suspending.

- **Param** `url: String` — The URL to load.
- **Returns:** `Unit`

### `loadUrlAsync()`

```kotlin
fun loadUrlAsync(url: String, waitUntil: NavigationStage = NavigationStage.LOADED, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Loads a specific URL and returns a CompletableFuture that completes when the requested stage is reached.

- **Param** `url: String` — The URL to load.
- **Param** `waitUntil: NavigationStage` (default: `NavigationStage.LOADED`) — The lifecycle stage to await (default: LOADED).
- **Param** `timeoutMs: Long` (default: `10000L`) — Maximum time to wait in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `waitForNavigation()`

```kotlin
suspend fun waitForNavigation(stage: NavigationStage = NavigationStage.LOADED, timeoutMs: Long = 10_000L): Boolean
```

Waits for the page navigation lifecycle to reach the specified stage.

- **Param** `stage: NavigationStage` (default: `NavigationStage.LOADED`) — The lifecycle stage to await.
- **Param** `timeoutMs: Long` (default: `10000L`) — Maximum time to wait in milliseconds.
- **Returns:** `Boolean`

### `waitForNavigationAsync()`

```kotlin
fun waitForNavigationAsync(stage: NavigationStage = NavigationStage.LOADED, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Waits for the page navigation lifecycle to reach the specified stage and returns a CompletableFuture.

- **Param** `stage: NavigationStage` (default: `NavigationStage.LOADED`) — The lifecycle stage to await.
- **Param** `timeoutMs: Long` (default: `10000L`) — Maximum time to wait in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `waitForNetworkIdle()`

```kotlin
suspend fun waitForNetworkIdle(idleTimeMs: Long = 500L, maxTimeoutMs: Long = 10_000L, pollIntervalMs: Long = 50L): Boolean
```

Waits until there are no active in-flight network requests for a specific duration.

- **Param** `idleTimeMs: Long` (default: `500L`) — The continuous duration (in ms) that network requests must be at zero.
- **Param** `maxTimeoutMs: Long` (default: `10000L`) — Maximum time to wait before giving up.
- **Param** `pollIntervalMs: Long` (default: `50L`) — The frequency to check the network state (in ms).
- **Returns:** `Boolean`

### `waitForNetworkIdleAsync()`

```kotlin
fun waitForNetworkIdleAsync(idleTimeMs: Long = 500L, maxTimeoutMs: Long = 10_000L, pollIntervalMs: Long = 50L): CompletableFuture<Boolean>
```

Waits until there are no active in-flight network requests and returns a CompletableFuture.

- **Param** `idleTimeMs: Long` (default: `500L`) — The continuous duration (in ms) that network requests must be at zero.
- **Param** `maxTimeoutMs: Long` (default: `10000L`) — Maximum time to wait before giving up.
- **Param** `pollIntervalMs: Long` (default: `50L`) — The frequency to check the network state (in ms).
- **Returns:** `CompletableFuture<Boolean>`

### `loadHtml()`

```kotlin
fun loadHtml(html: String, url: String = "http://kromium.local/")
```

Loads raw HTML content directly into the browser.

- **Param** `html: String` — The raw HTML string.
- **Param** `url: String` (default: `"http://kromium.local/"`) — A dummy URL to use as the origin/base (default is "http://kromium.local/").
- **Returns:** `Unit`

### `goBack()`

```kotlin
fun goBack()
```

Navigates backwards in the history, if possible.

- **Returns:** `Unit`

### `goForward()`

```kotlin
fun goForward()
```

Navigates forwards in the history, if possible.

- **Returns:** `Unit`

### `canGoBack()`

```kotlin
fun canGoBack(): Boolean
```

Returns true if the browser can navigate backwards.

- **Returns:** `Boolean`

### `canGoForward()`

```kotlin
fun canGoForward(): Boolean
```

Returns true if the browser can navigate forwards.

- **Returns:** `Boolean`

### `reload()`

```kotlin
fun reload(ignoreCache: Boolean = false)
```

Reloads the current page.

- **Param** `ignoreCache: Boolean` (default: `false`) — Whether to bypass the cache when reloading.
- **Returns:** `Unit`

### `stopLoad()`

```kotlin
fun stopLoad()
```

Stops any pending or current load operation.

- **Returns:** `Unit`

