# KromiumKeyEvent

```kotlin
data class KromiumKeyEvent(
    val type: KromiumKeyEventType,
    val keyCode: Int = 0,
    val keyChar: Char = CHAR_UNDEFINED,
    val modifiers: Int = 0
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

Framework-independent model representing a keyboard event in Kromium.

## Constructors

```kotlin
KromiumKeyEvent(type: KromiumKeyEventType, keyCode: Int = 0, keyChar: Char = CHAR_UNDEFINED, modifiers: Int = 0)
```

Constructs a keyboard event model.

- `type: KromiumKeyEventType` — Whether this is a key down, character typed, or key up.
- `keyCode: Int` (default: `0`) — Standard virtual key code.
- `keyChar: Char` (default: `CHAR_UNDEFINED`) — Character value for printable input.
- `modifiers: Int` (default: `0`) — Bitmask of active modifier keys.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`type`** | `KromiumKeyEventType` | Whether this is a key down, key character typed, or key up. |
| **`keyCode`** | `Int` | Standard virtual key code (see KromiumKeyCodes). |
| **`keyChar`** | `Char` | Character value for printable input and text composition. |
| **`modifiers`** | `Int` | Bitmask of active modifier keys. |
| **`isShiftDown`** | `Boolean` | True if Shift key is depressed. |
| **`isControlDown`** | `Boolean` | True if Control key is depressed. |
| **`isAltDown`** | `Boolean` | True if Alt key is depressed. |
| **`isMetaDown`** | `Boolean` | True if Meta/Windows/Command key is depressed. |
| **`isAltGraphDown`** | `Boolean` | True if AltGraph key is depressed. |
| `CHAR_UNDEFINED` *(companion)* | `Char` | Undefined character constant ('\uFFFF'). |
| `SHIFT_MASK` *(companion)* | `Int` | Shift key modifier bitmask. |
| `CTRL_MASK` *(companion)* | `Int` | Control key modifier bitmask. |
| `ALT_MASK` *(companion)* | `Int` | Alt key modifier bitmask. |
| `META_MASK` *(companion)* | `Int` | Meta key modifier bitmask. |
| `ALT_GRAPH_MASK` *(companion)* | `Int` | AltGraph key modifier bitmask. |

