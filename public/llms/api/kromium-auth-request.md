# KromiumAuthRequest

```kotlin
data class KromiumAuthRequest(
    val isProxy: Boolean,
    val host: String,
    val port: Int,
    val realm: String,
    val scheme: String
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Details of an authentication challenge requested by a web server or proxy.

## Constructors

```kotlin
KromiumAuthRequest(isProxy: Boolean, host: String, port: Int, realm: String, scheme: String)
```

Constructs an authentication challenge request descriptor.

- `isProxy: Boolean` — Whether the challenge was issued by an HTTP/HTTPS proxy.
- `host: String` — Hostname requiring authentication.
- `port: Int` — Port number requiring authentication.
- `realm: String` — Authentication realm specified by the challenge.
- `scheme: String` — Authentication scheme (e.g., Basic, Digest, NTLM).

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`isProxy`** | `Boolean` | Whether the challenge was issued by an HTTP/HTTPS proxy. |
| **`host`** | `String` | Hostname requiring authentication. |
| **`port`** | `Int` | Port number requiring authentication. |
| **`realm`** | `String` | Authentication realm specified by the challenge. |
| **`scheme`** | `String` | Authentication scheme (e.g., Basic, Digest, NTLM). |

