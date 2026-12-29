# KromiumPermissionListener

```kotlin
fun interface KromiumPermissionListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.permission`
- **Category:** Permissions & Devices
- **Since Version:** v1.0.0.150-b11

## Description

Functional interface for intercepting and deciding on media/hardware permission requests.

## Methods

### `onRequestPermission()`

```kotlin
fun onRequestPermission(request: KromiumPermissionRequest): KromiumPermissionDecision
```

Evaluates an incoming KromiumPermissionRequest and returns a KromiumPermissionDecision.

- **Param** `request: KromiumPermissionRequest` — Details of the requesting web frame, origin, and requested permission types.
- **Returns:** `KromiumPermissionDecision`

### `grantAll()` *(companion)*

```kotlin
fun grantAll(): KromiumPermissionListener
```

Creates a listener that automatically grants all media and device permission requests.

- **Returns:** `KromiumPermissionListener`

### `denyAll()` *(companion)*

```kotlin
fun denyAll(): KromiumPermissionListener
```

Creates a listener that automatically denies all media and device permission requests.

- **Returns:** `KromiumPermissionListener`

### `forOrigins()` *(companion)*

```kotlin
fun forOrigins(allowedOrigins: Set<String>): KromiumPermissionListener
```

Creates a listener that grants permissions only if the origin is explicitly allowed.

- **Param** `allowedOrigins: Set<String>` — Set of allowed origin URLs or hostnames.
- **Returns:** `KromiumPermissionListener`

### `forOrigins()` *(companion)*

```kotlin
fun forOrigins(vararg allowedOrigins: String): KromiumPermissionListener
```

Creates a listener that grants permissions only if the origin is explicitly allowed.

- **Param** `allowedOrigins: vararg String` — Allowed origin URLs or hostnames.
- **Returns:** `KromiumPermissionListener`

