# KromiumDevTools

```kotlin
interface KromiumDevTools
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.devtools`
- **Category:** DevTools & Logging
- **Since Version:** v1.0.0.150-b11

## Description

Facade for developer tools operations.

## Methods

### `openDevTools()`

```kotlin
fun openDevTools(inspectPoint: Point? = null)
```

Opens the native Developer Tools for this browser.

- **Param** `inspectPoint: Point?` (default: `null`) — Specific coordinate point to inspect, or null to open DevTools generally.
- **Returns:** `Unit`

### `closeDevTools()`

```kotlin
fun closeDevTools()
```

Closes the Developer Tools if they are open.

- **Returns:** `Unit`

