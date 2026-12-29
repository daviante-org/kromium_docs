# KromiumLoadErrorListener

```kotlin
fun interface KromiumLoadErrorListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.navigation`
- **Category:** Navigation & Lifecycle
- **Since Version:** v1.0.0.150-b11

## Description

Listener invoked when a page load error occurs.

## Methods

### `onLoadError()`

```kotlin
fun onLoadError(error: KromiumLoadError)
```

Callback triggered when a navigation or page load failure occurs.

- **Param** `error: KromiumLoadError` — The load error details.
- **Returns:** `Unit`

