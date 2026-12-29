# KromiumAutomation

```kotlin
interface KromiumAutomation
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.automation`
- **Category:** Automation & DOM
- **Since Version:** v1.0.0.150-b11

## Description

Facade for DOM automation and browser interaction testing. Provides Playwright-style methods for automating interactions with the loaded page.

## Methods

### `emulateDesktopEnvironment()`

```kotlin
fun emulateDesktopEnvironment()
```

Injects JavaScript into the active page to normalize the headless environment and emulate a standard interactive desktop session.

- **Returns:** `Unit`

### `simulateClick()`

```kotlin
fun simulateClick(x: Int, y: Int)
```

Simulates a click event at the specified viewport coordinates.

- **Param** `x: Int` — Horizontal pixel coordinate.
- **Param** `y: Int` — Vertical pixel coordinate.
- **Returns:** `Unit`

### `waitForSelector()`

```kotlin
suspend fun waitForSelector(selector: String, timeoutMs: Long = 10_000L): Boolean
```

Suspends until an element matching the CSS selector is attached to the DOM.

- **Param** `selector: String` — CSS selector.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `Boolean`

### `waitForSelectorAsync()`

```kotlin
fun waitForSelectorAsync(selector: String, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Asynchronously awaits an element matching the CSS selector.

- **Param** `selector: String` — CSS selector.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `waitForUrl()`

```kotlin
suspend fun waitForUrl(pattern: String, isRegex: Boolean = false, timeoutMs: Long = 15_000L): Boolean
```

Suspends until current URL matches target pattern.

- **Param** `pattern: String` — URL substring or regex pattern.
- **Param** `isRegex: Boolean` (default: `false`) — Whether pattern is regex.
- **Param** `timeoutMs: Long` (default: `15000L`) — Timeout in milliseconds.
- **Returns:** `Boolean`

### `waitForUrlAsync()`

```kotlin
fun waitForUrlAsync(pattern: String, isRegex: Boolean = false, timeoutMs: Long = 15_000L): CompletableFuture<Boolean>
```

Asynchronously awaits matching URL.

- **Param** `pattern: String` — URL substring or regex pattern.
- **Param** `isRegex: Boolean` (default: `false`) — Whether pattern is regex.
- **Param** `timeoutMs: Long` (default: `15000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `click()`

```kotlin
suspend fun click(selector: String, timeoutMs: Long = 10_000L): Boolean
```

Clicks an element matching the CSS selector.

- **Param** `selector: String` — CSS selector.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `Boolean`

### `clickAsync()`

```kotlin
fun clickAsync(selector: String, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Asynchronously clicks an element matching the CSS selector.

- **Param** `selector: String` — CSS selector.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `fill()`

```kotlin
suspend fun fill(selector: String, value: String, timeoutMs: Long = 10_000L): Boolean
```

Sets the value of an input element matching the selector.

- **Param** `selector: String` — CSS selector.
- **Param** `value: String` — Input value to set.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `Boolean`

### `fillAsync()`

```kotlin
fun fillAsync(selector: String, value: String, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Asynchronously sets the value of an input element.

- **Param** `selector: String` — CSS selector.
- **Param** `value: String` — Input value to set.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `type()`

```kotlin
suspend fun type(selector: String, text: String, delayMs: Long = 20L, timeoutMs: Long = 10_000L): Boolean
```

Types text into an element character by character with keystroke delay.

- **Param** `selector: String` — CSS selector.
- **Param** `text: String` — Text to type.
- **Param** `delayMs: Long` (default: `20L`) — Delay between keystrokes in ms.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `Boolean`

### `typeAsync()`

```kotlin
fun typeAsync(selector: String, text: String, delayMs: Long = 20L, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Asynchronously types text into an element.

- **Param** `selector: String` — CSS selector.
- **Param** `text: String` — Text to type.
- **Param** `delayMs: Long` (default: `20L`) — Delay between keystrokes in ms.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `selectOption()`

```kotlin
suspend fun selectOption(selector: String, value: String, timeoutMs: Long = 10_000L): Boolean
```

Selects an option in a dropdown select element.

- **Param** `selector: String` — CSS selector for select element.
- **Param** `value: String` — Option value to select.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `Boolean`

### `selectOptionAsync()`

```kotlin
fun selectOptionAsync(selector: String, value: String, timeoutMs: Long = 10_000L): CompletableFuture<Boolean>
```

Asynchronously selects an option in a dropdown select element.

- **Param** `selector: String` — CSS selector for select element.
- **Param** `value: String` — Option value to select.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<Boolean>`

### `getTextContent()`

```kotlin
suspend fun getTextContent(selector: String, timeoutMs: Long = 10_000L): String?
```

Retrieves the inner text content of an element.

- **Param** `selector: String` — CSS selector.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `String?`

### `getTextContentAsync()`

```kotlin
fun getTextContentAsync(selector: String, timeoutMs: Long = 10_000L): CompletableFuture<String?>
```

Asynchronously retrieves the inner text content of an element.

- **Param** `selector: String` — CSS selector.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<String?>`

### `getAttribute()`

```kotlin
suspend fun getAttribute(selector: String, attribute: String, timeoutMs: Long = 10_000L): String?
```

Retrieves an attribute value of an element.

- **Param** `selector: String` — CSS selector.
- **Param** `attribute: String` — Attribute name.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `String?`

### `getAttributeAsync()`

```kotlin
fun getAttributeAsync(selector: String, attribute: String, timeoutMs: Long = 10_000L): CompletableFuture<String?>
```

Asynchronously retrieves an attribute value of an element.

- **Param** `selector: String` — CSS selector.
- **Param** `attribute: String` — Attribute name.
- **Param** `timeoutMs: Long` (default: `10000L`) — Timeout in milliseconds.
- **Returns:** `CompletableFuture<String?>`

### `isVisible()`

```kotlin
suspend fun isVisible(selector: String): Boolean
```

Checks if an element matching selector is visible.

- **Param** `selector: String` — CSS selector.
- **Returns:** `Boolean`

### `isVisibleAsync()`

```kotlin
fun isVisibleAsync(selector: String): CompletableFuture<Boolean>
```

Asynchronously checks if an element is visible.

- **Param** `selector: String` — CSS selector.
- **Returns:** `CompletableFuture<Boolean>`

### `isChecked()`

```kotlin
suspend fun isChecked(selector: String): Boolean
```

Checks if a checkbox or radio button is checked.

- **Param** `selector: String` — CSS selector.
- **Returns:** `Boolean`

### `isCheckedAsync()`

```kotlin
fun isCheckedAsync(selector: String): CompletableFuture<Boolean>
```

Asynchronously checks if a checkbox or radio button is checked.

- **Param** `selector: String` — CSS selector.
- **Returns:** `CompletableFuture<Boolean>`

### `count()`

```kotlin
suspend fun count(selector: String): Int
```

Returns the number of elements matching the selector.

- **Param** `selector: String` — CSS selector.
- **Returns:** `Int`

### `countAsync()`

```kotlin
fun countAsync(selector: String): CompletableFuture<Int>
```

Asynchronously returns the number of elements matching the selector.

- **Param** `selector: String` — CSS selector.
- **Returns:** `CompletableFuture<Int>`

