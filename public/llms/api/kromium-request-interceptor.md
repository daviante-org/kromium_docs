# KromiumRequestInterceptor

```kotlin
fun interface KromiumRequestInterceptor
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Functional interface to intercept and modify HTTP/HTTPS requests or block unwanted domains.

## Methods

### `intercept()`

```kotlin
fun intercept(request: KromiumWebResourceRequest): Boolean
```

Intercepts an outgoing request. Developers can mutate request.headers or return true to cancel/block the request.

- **Param** `request: KromiumWebResourceRequest` — The outgoing resource request.
- **Returns:** `Boolean`

