# KromiumExtensions

```kotlin
package org.daviante.kromium.api.core
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.core`
- **Category:** Core Architecture
- **Since Version:** v1.0.0.150-b11

## Description

Extension functions for streamlined creation of headless browser instances on KromiumEngine and KromiumClient.

## Methods

### `createHeadlessBrowser()`

```kotlin
fun KromiumEngine.createHeadlessBrowser(url: String = "about:blank", width: Int = 1280, height: Int = 800): KromiumBrowser
```

Creates a new zero-dependency headless KromiumBrowser instance within a new isolated client session.

- **Param** `url: String` (default: `"about:blank"`) — The initial URL to load.
- **Param** `width: Int` (default: `1280`) — The initial width of the headless viewport.
- **Param** `height: Int` (default: `800`) — The initial height of the headless viewport.
- **Returns:** `KromiumBrowser`

### `createHeadlessBrowser()`

```kotlin
fun KromiumClient.createHeadlessBrowser(url: String = "about:blank", width: Int = 1280, height: Int = 800): KromiumBrowser
```

Creates a new zero-dependency headless KromiumBrowser instance on this client.

- **Param** `url: String` (default: `"about:blank"`) — The initial URL to load.
- **Param** `width: Int` (default: `1280`) — The initial width of the headless viewport.
- **Param** `height: Int` (default: `800`) — The initial height of the headless viewport.
- **Returns:** `KromiumBrowser`

