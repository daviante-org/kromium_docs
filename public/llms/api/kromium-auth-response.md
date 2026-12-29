# KromiumAuthResponse

```kotlin
sealed class KromiumAuthResponse
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

The response decision for an authentication challenge.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`Cancel`** | `KromiumAuthResponse.Cancel` | Cancel the authentication request. |
| **`Proceed`** | `KromiumAuthResponse.Proceed` | Provide authentication credentials with username and password. |

## Methods

### `cancel()` *(companion)*

```kotlin
fun cancel(): KromiumAuthResponse
```

Returns a response that cancels the authentication challenge.

- **Returns:** `KromiumAuthResponse`

### `proceed()` *(companion)*

```kotlin
fun proceed(username: String, password: String): KromiumAuthResponse
```

Returns a response providing authentication credentials.

- **Param** `username: String` — Username for authentication.
- **Param** `password: String` — Password for authentication.
- **Returns:** `KromiumAuthResponse`

