# KromiumPermissionRequest

```kotlin
data class KromiumPermissionRequest(
    val url: String,
    val origin: String,
    val requestedTypes: Set<KromiumPermissionType>,
    val rawFlags: Int
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.permission`
- **Category:** Permissions & Devices
- **Since Version:** v1.0.0.150-b11

## Description

Encapsulates an incoming media or device permission request from a web page.

## Constructors

```kotlin
KromiumPermissionRequest(url: String, origin: String, requestedTypes: Set<KromiumPermissionType>, rawFlags: Int)
```

Constructs a permission request descriptor.

- `url: String` — Full URL of the frame initiating the permission request.
- `origin: String` — Extracted web origin.
- `requestedTypes: Set<KromiumPermissionType>` — The set of permission types being requested.
- `rawFlags: Int` — The raw Chromium media permission bitmask.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`url`** | `String` | Full URL of the frame initiating the permission request. |
| **`origin`** | `String` | Extracted web origin. |
| **`requestedTypes`** | `Set<KromiumPermissionType>` | The set of permission types being requested. |
| **`rawFlags`** | `Int` | The raw Chromium media permission bitmask. |

## Methods

### `hasAudio()`

```kotlin
fun hasAudio(): Boolean
```

True if the request seeks microphone access.

- **Returns:** `Boolean`

### `hasVideo()`

```kotlin
fun hasVideo(): Boolean
```

True if the request seeks camera / webcam video capture access.

- **Returns:** `Boolean`

### `hasScreenShare()`

```kotlin
fun hasScreenShare(): Boolean
```

True if the request seeks screen sharing / desktop video capture access.

- **Returns:** `Boolean`

### `hasDesktopAudio()`

```kotlin
fun hasDesktopAudio(): Boolean
```

True if the request seeks system audio capture access.

- **Returns:** `Boolean`

### `contains()`

```kotlin
fun contains(type: KromiumPermissionType): Boolean
```

True if the request includes the specified permission type.

- **Param** `type: KromiumPermissionType` — The permission type to check for.
- **Returns:** `Boolean`

### `from()` *(companion)*

```kotlin
fun from(requestingUrl: String, accessFlags: Int): KromiumPermissionRequest
```

Constructs a KromiumPermissionRequest from a URL and raw native bitmask.

- **Param** `requestingUrl: String` — Full URL of requesting frame.
- **Param** `accessFlags: Int` — Bitmask of Chromium access flags.
- **Returns:** `KromiumPermissionRequest`

