# Multi-Framework UI Integration Guide

> Learn how to embed Kromium's off-screen rendering (OSR) surface in Jetpack Compose, Swing, JavaFX, SWT, and AWT.

- **Category:** UI Integrations
- **Read Time:** 11 min
- **Last Updated:** 2026-12-29

## Supported UI Frameworks

Kromium features a decoupled Off-Screen Rendering (OSR) engine that streams raw Chromium BGRA pixel buffers directly into the native graphical surface of your chosen UI toolkit.

| Framework | Target Module | Framework Identifier | Canvas Surface |
| :--- | :--- | :--- | :--- |
| **Compose Multiplatform** | `kromium-compose` | `KromiumUiFramework.COMPOSE` | `KromiumView` Composable |
| **Swing** | `kromium-swing` | `KromiumUiFramework.SWING` | `KromiumSwingCanvas` (`JPanel`) |
| **JavaFX** | `kromium-javafx` | `KromiumUiFramework.JAVAFX` | `KromiumJavaFxCanvas` (`StackPane`) |
| **Eclipse SWT** | `kromium-swt` | `KromiumUiFramework.SWT` | `KromiumSwtCanvas` (`Canvas`) |
| **Pure AWT** | `kromium-awt` | `KromiumUiFramework.AWT` | `KromiumAwtCanvas` (`Canvas`) |

## Compose Multiplatform Integration

The kromium-compose module provides the declarative @Composable KromiumView component with built-in reactive navigation state collection.

```kotlin
val client = engine.createClient()
val browser = client.createBrowser(
    url = "https://example.com",
    framework = KromiumUiFramework.COMPOSE
)

// In your Composable hierarchy:
KromiumView(
    browser = browser,
    modifier = Modifier.fillMaxSize()
)
```

## Java Swing Integration

In Swing applications, Kromium unwraps into a standard javax.swing.JPanel component.

```kotlin
val browser = client.createBrowser(
    url = "https://example.com",
    framework = KromiumUiFramework.SWING
)

val panel = browser.view.surface.unwrap(Component::class) as JPanel
frame.contentPane.add(panel, BorderLayout.CENTER)
```

## JavaFX Integration

For JavaFX applications, Kromium provides hardware-accelerated texture blitting into a JavaFX Region.

```kotlin
val browser = client.createBrowser(
    url = "https://example.com",
    framework = KromiumUiFramework.JAVAFX
)

val fxNode = browser.view.surface.unwrap(javafx.scene.Node::class)
rootStackPane.children.add(fxNode)
```

## Eclipse SWT Integration

For Eclipse SWT/RCP applications, `kromium-swt` provides `KromiumSwtCanvas` which renders Chromium frames into an SWT `Canvas` widget using an internal `SwtOsrBuffer`. A keyboard bridge handles SWT-to-CEF key event translation automatically.

```kotlin
val browser = client.createBrowser(
    url = "https://example.com",
    framework = KromiumUiFramework.SWT
)

val swtCanvas = browser.view.surface.unwrap(org.eclipse.swt.widgets.Canvas::class)
// Add the canvas to your SWT Composite layout
val layoutData = GridData(SWT.FILL, SWT.FILL, true, true)
swtCanvas.layoutData = layoutData
parent.layout(true, true)
```

## Pure AWT Integration

For lightweight Pure AWT applications without Swing dependencies, `kromium-awt` provides `KromiumAwtCanvas` which renders directly into a `java.awt.Canvas` component using Java2D `BufferedImage` blitting.

```kotlin
val browser = client.createBrowser(
    url = "https://example.com",
    framework = KromiumUiFramework.AWT
)

val awtCanvas = browser.view.surface.unwrap(java.awt.Canvas::class)
val frame = Frame("Kromium AWT Browser")
frame.add(awtCanvas, BorderLayout.CENTER)
frame.setSize(1280, 800)
frame.isVisible = true
```

## Input, Mouse Cursors & Focus Handling

Kromium's OSR surfaces automatically synchronize pointer cursors, keyboard events, and input focus across all five desktop UI toolkits without manual event wiring:

- **Native Cursor Synchronization:** Chromium cursor changes (pointing hand over links/buttons, I-beam over text and `<input>` fields, crosshair, wait, move, and all directional resize cursors) map 1:1 to each toolkit's native cursor primitives (`java.awt.Cursor`, `javafx.scene.Cursor`, and `SWT.CURSOR_*`). Updates dispatch onto the owning UI thread (`SwingUtilities`, AWT `EventQueue`, JavaFX Application Thread, or SWT `Display`) with redundant-update guards to prevent cursor flicker, and `KromiumSwtCanvas` automatically restores active cursor state across `mouseExit` / `mouseEnter` boundaries.
- **Toolkit-Scoped Input Focus & Carets:** AWT focus bridging (`JcefFocusAdapter`) attaches exclusively to AWT-backed toolkits (`COMPOSE`, `SWING`, and `AWT`), allowing non-AWT OSR surfaces (`JAVAFX`, `SWT`, and `HEADLESS`) to retain native Chromium `<input>` / `<textarea>` focus and blinking text carets without AWT component interference.

## Related APIs

- [KromiumUiFramework](/llms/api/kromium-ui-framework.md)
- [KromiumView](/llms/api/kromium-view.md)
- [KromiumRenderSurface](/llms/api/kromium-render-surface.md)

