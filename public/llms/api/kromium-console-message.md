# KromiumConsoleMessage

```kotlin
data class KromiumConsoleMessage(
    val level: KromiumConsoleMessageLevel,
    val message: String,
    val source: String = "",
    val line: Int = 0
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.devtools`
- **Category:** DevTools & Logging
- **Since Version:** v1.0.0.150-b11

## Description

A message logged to the browser's JavaScript developer console.

## Constructors

```kotlin
KromiumConsoleMessage(level: KromiumConsoleMessageLevel, message: String, source: String = "", line: Int = 0)
```

Constructs a console message instance.

- `level: KromiumConsoleMessageLevel` — The severity level of the console message.
- `message: String` — The text content of the message.
- `source: String` (default: `""`) — The URL or script origin that emitted the message.
- `line: Int` (default: `0`) — The line number in the source file where the message was emitted (1-based), or 0 if unknown.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`level`** | `KromiumConsoleMessageLevel` | The severity level of the console message. |
| **`message`** | `String` | The text content of the message. |
| **`source`** | `String` | The URL or script origin that emitted the message. |
| **`line`** | `Int` | The line number in the source file where the message was emitted (1-based), or 0 if unknown. |

