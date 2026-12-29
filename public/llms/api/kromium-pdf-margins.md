# KromiumPdfMargins

```kotlin
sealed class KromiumPdfMargins
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.print`
- **Category:** PDF & Printing
- **Since Version:** v1.0.0.150-b11

## Description

Page margin configuration for PDF printing.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`Default`** | `KromiumPdfMargins.Default` | Standard Chromium default margins (0.4 inches / ~10 mm). |
| **`None`** | `KromiumPdfMargins.None` | Borderless printing with zero margins. |
| **`Minimum`** | `KromiumPdfMargins.Minimum` | Minimum allowable margins (~0.1 inches / ~2.5 mm). |
| **`Custom`** | `KromiumPdfMargins.Custom` | Custom margins specified in inches. |

## Methods

### `fromMillimeters()` *(companion)*

```kotlin
fun fromMillimeters(topMm: Double, rightMm: Double, bottomMm: Double, leftMm: Double): Custom
```

Creates custom margins with values specified in millimeters.

- **Param** `topMm: Double` — Top margin in millimeters.
- **Param** `rightMm: Double` — Right margin in millimeters.
- **Param** `bottomMm: Double` — Bottom margin in millimeters.
- **Param** `leftMm: Double` — Left margin in millimeters.
- **Returns:** `Custom`

### `fromInches()` *(companion)*

```kotlin
fun fromInches(topInches: Double, rightInches: Double, bottomInches: Double, leftInches: Double): Custom
```

Creates custom margins with values specified in inches.

- **Param** `topInches: Double` — Top margin in inches.
- **Param** `rightInches: Double` — Right margin in inches.
- **Param** `bottomInches: Double` — Bottom margin in inches.
- **Param** `leftInches: Double` — Left margin in inches.
- **Returns:** `Custom`

