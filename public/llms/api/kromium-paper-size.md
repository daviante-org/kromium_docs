# KromiumPaperSize

```kotlin
data class KromiumPaperSize(
    val widthInches: Double,
    val heightInches: Double
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.print`
- **Category:** PDF & Printing
- **Since Version:** v1.0.0.150-b11

## Description

Standard paper dimension definitions for PDF printing.

## Constructors

```kotlin
KromiumPaperSize(widthInches: Double, heightInches: Double)
```

Constructs a paper size with width and height in inches.

- `widthInches: Double` — Width of the page in inches.
- `heightInches: Double` — Height of the page in inches.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`widthInches`** | `Double` | Width of the page in inches. |
| **`heightInches`** | `Double` | Height of the page in inches. |
| `A4` *(companion)* | `KromiumPaperSize` | Standard ISO A4 (210 mm × 297 mm / 8.27 in × 11.69 in). |
| `Letter` *(companion)* | `KromiumPaperSize` | Standard North American Letter (8.5 in × 11.0 in / 215.9 mm × 279.4 mm). |
| `Legal` *(companion)* | `KromiumPaperSize` | Standard North American Legal (8.5 in × 14.0 in / 215.9 mm × 355.6 mm). |
| `Tabloid` *(companion)* | `KromiumPaperSize` | Standard Tabloid / Ledger (11.0 in × 17.0 in / 279.4 mm × 431.8 mm). |
| `A3` *(companion)* | `KromiumPaperSize` | Standard ISO A3 (297 mm × 420 mm / 11.69 in × 16.54 in). |
| `A5` *(companion)* | `KromiumPaperSize` | Standard ISO A5 (148 mm × 210 mm / 5.83 in × 8.27 in). |

## Methods

### `fromMillimeters()` *(companion)*

```kotlin
fun fromMillimeters(widthMm: Double, heightMm: Double): KromiumPaperSize
```

Creates a paper size with dimensions specified in millimeters.

- **Param** `widthMm: Double` — Width in millimeters.
- **Param** `heightMm: Double` — Height in millimeters.
- **Returns:** `KromiumPaperSize`

### `fromInches()` *(companion)*

```kotlin
fun fromInches(widthInches: Double, heightInches: Double): KromiumPaperSize
```

Creates a paper size with dimensions specified in inches.

- **Param** `widthInches: Double` — Width in inches.
- **Param** `heightInches: Double` — Height in inches.
- **Returns:** `KromiumPaperSize`

