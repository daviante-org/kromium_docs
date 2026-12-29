# KromiumConsoleMessageListener

```kotlin
fun interface KromiumConsoleMessageListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.devtools`
- **Category:** DevTools & Logging
- **Since Version:** v1.0.0.150-b11

## Description

Listener for JavaScript console messages emitted by the browser.

## Methods

### `onConsoleMessage()`

```kotlin
fun onConsoleMessage(message: KromiumConsoleMessage): Boolean
```

Invoked when a console message is logged. Returns true to indicate the message was handled and suppress default logging, or false to allow standard output.

- **Param** `message: KromiumConsoleMessage` — The structured console message details including severity level.
- **Returns:** `Boolean`

