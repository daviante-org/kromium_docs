# KromiumPermissionType

```kotlin
enum class KromiumPermissionType(val flag: Int)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.permission`
- **Category:** Permissions & Devices
- **Since Version:** v1.0.0.150-b11

## Description

Types of media and hardware device permissions requested by web applications.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`AUDIO_CAPTURE`** | `KromiumPermissionType.AUDIO_CAPTURE` | Microphone / audio input device access (DEVICE_AUDIO_CAPTURE). |
| **`VIDEO_CAPTURE`** | `KromiumPermissionType.VIDEO_CAPTURE` | Camera / video input device access (DEVICE_VIDEO_CAPTURE). |
| **`DESKTOP_AUDIO`** | `KromiumPermissionType.DESKTOP_AUDIO` | Desktop audio access (DESKTOP_AUDIO_CAPTURE). |
| **`DESKTOP_VIDEO`** | `KromiumPermissionType.DESKTOP_VIDEO` | Screen sharing / desktop video access (DESKTOP_VIDEO_CAPTURE). |

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`flag`** | `Int` | Bitmask value corresponding to Chromium's native media permission flags. |

## Methods

### `fromFlags()` *(companion)*

```kotlin
fun fromFlags(flags: Int): Set<KromiumPermissionType>
```

Decodes a native Chromium media permission bitmask into a set of KromiumPermissionType.

- **Param** `flags: Int` — Bitmask of Chromium access flags.
- **Returns:** `Set<KromiumPermissionType>`

### `toFlags()` *(companion)*

```kotlin
fun toFlags(types: Iterable<KromiumPermissionType>): Int
```

Encodes a collection of KromiumPermissionType into a native Chromium bitmask.

- **Param** `types: Iterable<KromiumPermissionType>` — Collection of permission types.
- **Returns:** `Int`

