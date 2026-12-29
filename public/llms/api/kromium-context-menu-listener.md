# KromiumContextMenuListener

```kotlin
fun interface KromiumContextMenuListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

Functional interface for intercepting, suppressing, or customizing right-click context menus.

## Methods

### `onBuildContextMenu()`

```kotlin
fun onBuildContextMenu(builder: KromiumMenuBuilder, context: KromiumContextMenuContext)
```

Called when a context menu is about to be displayed.

- **Param** `builder: KromiumMenuBuilder` — Declarative builder for adding, removing, or customizing menu items.
- **Param** `context: KromiumContextMenuContext` — Click coordinates, target URLs, selected text, and helper actions.
- **Returns:** `Unit`

### `disabled()` *(companion)*

```kotlin
fun disabled(): KromiumContextMenuListener
```

Suppresses context menus entirely by clearing all items.

- **Returns:** `KromiumContextMenuListener`

### `defaultMenu()` *(companion)*

```kotlin
fun defaultMenu(): KromiumContextMenuListener
```

Preserves default native context menu items without modifications.

- **Returns:** `KromiumContextMenuListener`

### `devToolsOnly()` *(companion)*

```kotlin
fun devToolsOnly(): KromiumContextMenuListener
```

Replaces default menus with a minimal developer menu containing only 'Inspect Element'.

- **Returns:** `KromiumContextMenuListener`

### `minimalEditing()` *(companion)*

```kotlin
fun minimalEditing(includeInspectElement: Boolean = false): KromiumContextMenuListener
```

Turnkey menu tailored for clean desktop applications with copy, paste, select all, and optional inspect element.

- **Param** `includeInspectElement: Boolean` (default: `false`) — Whether to include inspect element option.
- **Returns:** `KromiumContextMenuListener`

