# KromiumNavigationInterceptor

```kotlin
fun interface KromiumNavigationInterceptor
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Functional interface to intercept and override browser navigation.

## Methods

### `shouldOverrideUrlLoading()`

```kotlin
fun shouldOverrideUrlLoading(url: String, isRedirect: Boolean): Boolean
```

Called before browser navigation occurs. Returns true to cancel the navigation, false to allow it.

- **Param** `url: String` — The target URL.
- **Param** `isRedirect: Boolean` — True if this navigation is the result of a server or client redirect.
- **Returns:** `Boolean`

