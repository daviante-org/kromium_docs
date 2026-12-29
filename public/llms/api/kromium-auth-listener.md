# KromiumAuthListener

```kotlin
fun interface KromiumAuthListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Listener for handling HTTP Basic, Digest, or Proxy authentication challenges.

## Methods

### `onAuthRequired()`

```kotlin
fun onAuthRequired(request: KromiumAuthRequest): KromiumAuthResponse
```

Called when an authentication challenge is received.

- **Param** `request: KromiumAuthRequest` — The authentication challenge details.
- **Returns:** `KromiumAuthResponse`

