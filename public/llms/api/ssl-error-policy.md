# SslErrorPolicy

```kotlin
sealed class SslErrorPolicy
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

SSL error handling policy for clients. Controls how certificate validation errors are handled.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`Strict`** | `SslErrorPolicy.Strict` | Reject all certificate errors (default, recommended for production). |
| **`AllowDomains`** | `SslErrorPolicy.AllowDomains` | Allow certificate errors only for the specified domains. |
| **`AllowAll`** | `SslErrorPolicy.AllowAll` | DANGEROUS: Allow ALL certificate errors for ALL domains. Development/testing only. |

## Methods

### `strict()` *(companion)*

```kotlin
fun strict(): SslErrorPolicy
```

Returns strict SSL error policy.

- **Returns:** `SslErrorPolicy`

### `allowAll()` *(companion)*

```kotlin
fun allowAll(): SslErrorPolicy
```

Returns policy allowing all SSL errors.

- **Returns:** `SslErrorPolicy`

### `allowDomains()` *(companion)*

```kotlin
fun allowDomains(vararg domains: String): SslErrorPolicy
```

Returns policy allowing SSL errors for given domains.

- **Param** `domains: vararg String` — Domain names or wildcard patterns to allow.
- **Returns:** `SslErrorPolicy`

### `allowDomains()` *(companion)*

```kotlin
fun allowDomains(domains: Set<String>): SslErrorPolicy
```

Returns policy allowing SSL errors for a set of domains.

- **Param** `domains: Set<String>` — Set of domain names or wildcard patterns to allow.
- **Returns:** `SslErrorPolicy`

