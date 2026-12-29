# KromiumNavigationState

```kotlin
data class KromiumNavigationState(
    val isLoading: Boolean = false,
    val canGoBack: Boolean = false,
    val canGoForward: Boolean = false,
    val url: String = "",
    val title: String = ""
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.navigation`
- **Category:** Navigation & Lifecycle
- **Since Version:** v1.0.0.150-b11

## Description

Represents the current navigation and loading state of the browser.

## Constructors

```kotlin
KromiumNavigationState(isLoading: Boolean = false, canGoBack: Boolean = false, canGoForward: Boolean = false, url: String = "", title: String = "")
```

Constructs navigation state snapshot.

- `isLoading: Boolean` (default: `false`) — Whether the browser is currently loading a resource.
- `canGoBack: Boolean` (default: `false`) — Whether backward navigation is available in session history.
- `canGoForward: Boolean` (default: `false`) — Whether forward navigation is available in session history.
- `url: String` (default: `""`) — The currently loaded URL.
- `title: String` (default: `""`) — The title of the currently loaded page.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`isLoading`** | `Boolean` | Whether the browser is currently loading a resource. |
| **`canGoBack`** | `Boolean` | Whether backward navigation is available in session history. |
| **`canGoForward`** | `Boolean` | Whether forward navigation is available in session history. |
| **`url`** | `String` | The currently loaded URL. |
| **`title`** | `String` | The title of the currently loaded page. |

