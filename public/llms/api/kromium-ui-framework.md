# KromiumUiFramework

```kotlin
enum class KromiumUiFramework
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

UI framework targets supported by Kromium for hosting OSR surfaces.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`SWING`** | `KromiumUiFramework.SWING` | Standard Java Swing toolkit. Hosts OSR output in a native javax.swing.JPanel. |
| **`AWT`** | `KromiumUiFramework.AWT` | Pure Java AWT toolkit. Hosts OSR output in a native java.awt.Canvas. |
| **`SWT`** | `KromiumUiFramework.SWT` | Eclipse SWT toolkit. Hosts OSR output in a native org.eclipse.swt.widgets.Canvas. |
| **`JAVAFX`** | `KromiumUiFramework.JAVAFX` | JavaFX toolkit. Hosts OSR output in a native JavaFX Canvas/Region. |
| **`COMPOSE`** | `KromiumUiFramework.COMPOSE` | Jetpack Compose Desktop toolkit. |
| **`HEADLESS`** | `KromiumUiFramework.HEADLESS` | Off-screen headless rendering without a UI window hierarchy. |

## Methods

### `fromString()` *(companion)*

```kotlin
fun fromString(name: String?): KromiumUiFramework
```

Resolves a framework enum by name (case-insensitive).

- **Param** `name: String?` — UI framework name.
- **Returns:** `KromiumUiFramework`

