# KromiumContextMenuContext

```kotlin
class KromiumContextMenuContext(
    val browser: KromiumBrowser?,
    val params: KromiumContextMenuParams
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

Context passed to context menu action callbacks when an item is triggered by the user.

## Constructors

```kotlin
KromiumContextMenuContext(browser: KromiumBrowser?, params: KromiumContextMenuParams)
```

Constructs a context menu invocation context.

- `browser: KromiumBrowser?` — High-level KromiumBrowser instance, if resolved.
- `params: KromiumContextMenuParams` — Contextual parameters of the right-click event.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`browser`** | `KromiumBrowser?` | High-level KromiumBrowser instance, if resolved. |
| **`params`** | `KromiumContextMenuParams` | Contextual parameters of the right-click event. |

## Methods

### `copyToClipboard()`

```kotlin
fun copyToClipboard(text: String)
```

Copies the given text to the system clipboard.

- **Param** `text: String` — Text to copy.
- **Returns:** `Unit`

### `inspectElement()`

```kotlin
fun inspectElement()
```

Opens Chromium DevTools targeting the clicked element coordinates.

- **Returns:** `Unit`

### `startDownload()`

```kotlin
fun startDownload(url: String)
```

Initiates a download for the given URL using Chromium's download pipeline.

- **Param** `url: String` — URL to download.
- **Returns:** `Unit`

### `searchWeb()`

```kotlin
fun searchWeb(query: String = params.selectionText ?: "", engineUrl: String = "https://www.google.com/search?q=%s", openInSystemBrowser: Boolean = true)
```

Performs a web search using the provided query and template.

- **Param** `query: String` (default: `params.selectionText ?: ""`) — The search query.
- **Param** `engineUrl: String` (default: `"https://www.google.com/search?q=%s"`) — Search URL template with '%s' placeholder.
- **Param** `openInSystemBrowser: Boolean` (default: `true`) — Whether to open in system browser or embedded browser.
- **Returns:** `Unit`

