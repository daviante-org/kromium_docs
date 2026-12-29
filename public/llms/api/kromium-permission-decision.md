# KromiumPermissionDecision

```kotlin
sealed class KromiumPermissionDecision
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.permission`
- **Category:** Permissions & Devices
- **Since Version:** v1.0.0.150-b11

## Description

Outcome decision returned by a KromiumPermissionListener in response to a web permission request.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`Grant`** | `KromiumPermissionDecision.Grant` | Grants access to the requested permissions (all, or an optional restricted subset). |
| **`Deny`** | `KromiumPermissionDecision.Deny` | Denies access to all requested permissions. |

## Methods

### `grant()` *(companion)*

```kotlin
fun grant(vararg types: KromiumPermissionType): Grant
```

Selectively grants a specific subset of permissions.

- **Param** `types: vararg KromiumPermissionType` — The specific permission types to grant.
- **Returns:** `Grant`

### `grant()` *(companion)*

```kotlin
fun grant(types: Iterable<KromiumPermissionType>): Grant
```

Selectively grants a specific collection of permissions.

- **Param** `types: Iterable<KromiumPermissionType>` — The specific permission types to grant.
- **Returns:** `Grant`

