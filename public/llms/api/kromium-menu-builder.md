# KromiumMenuBuilder

```kotlin
interface KromiumMenuBuilder
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

Declarative builder for configuring browser right-click context menus.

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`context`** | `KromiumContextMenuContext` | Contextual parameters and action helpers for the current right-click event. |
| **`count`** | `Int` | Number of items currently present in the menu. |

## Methods

### `clear()`

```kotlin
fun clear(): KromiumMenuBuilder
```

Clears all existing default menu items from the context menu.

- **Returns:** `KromiumMenuBuilder`

### `clearDefaults()`

```kotlin
fun clearDefaults(): KromiumMenuBuilder
```

Clears all existing default menu items (alias for Java / fluent style).

- **Returns:** `KromiumMenuBuilder`

### `removeDefault()`

```kotlin
fun removeDefault(menuId: Int): KromiumMenuBuilder
```

Removes a specific menu item by its integer command ID.

- **Returns:** `KromiumMenuBuilder`

### `addItem()`

```kotlin
fun addItem(label: String, enabled: Boolean = true, action: (KromiumContextMenuContext) -> Unit): KromiumMenuBuilder
```

Adds a standard clickable context menu item with an action callback.

- **Returns:** `KromiumMenuBuilder`

### `item()`

```kotlin
fun item(label: String, enabled: Boolean = true, action: (KromiumContextMenuContext) -> Unit): KromiumMenuBuilder
```

Kotlin DSL alias for addItem.

- **Returns:** `KromiumMenuBuilder`

### `addCheckItem()`

```kotlin
fun addCheckItem(label: String, checked: Boolean, enabled: Boolean = true, onToggle: (Boolean) -> Unit): KromiumMenuBuilder
```

Adds a checkable (checkbox) menu item.

- **Returns:** `KromiumMenuBuilder`

### `checkItem()`

```kotlin
fun checkItem(label: String, checked: Boolean, enabled: Boolean = true, onToggle: (Boolean) -> Unit): KromiumMenuBuilder
```

Kotlin DSL alias for addCheckItem.

- **Returns:** `KromiumMenuBuilder`

### `addRadioItem()`

```kotlin
fun addRadioItem(label: String, checked: Boolean, groupId: Int, enabled: Boolean = true, onSelect: () -> Unit): KromiumMenuBuilder
```

Adds a radio menu item belonging to a mutual-exclusion group.

- **Returns:** `KromiumMenuBuilder`

### `radioItem()`

```kotlin
fun radioItem(label: String, checked: Boolean, groupId: Int, enabled: Boolean = true, onSelect: () -> Unit): KromiumMenuBuilder
```

Kotlin DSL alias for addRadioItem.

- **Returns:** `KromiumMenuBuilder`

### `addSeparator()`

```kotlin
fun addSeparator(): KromiumMenuBuilder
```

Adds a visual separator line between menu items.

- **Returns:** `KromiumMenuBuilder`

### `separator()`

```kotlin
fun separator(): KromiumMenuBuilder
```

Kotlin DSL alias for addSeparator.

- **Returns:** `KromiumMenuBuilder`

### `addSubMenu()`

```kotlin
fun addSubMenu(label: String, block: (KromiumMenuBuilder) -> Unit): KromiumMenuBuilder
```

Adds a nested submenu with its own child builder.

- **Returns:** `KromiumMenuBuilder`

### `subMenu()`

```kotlin
fun subMenu(label: String, block: KromiumMenuBuilder.() -> Unit): KromiumMenuBuilder
```

Kotlin DSL alias for addSubMenu.

- **Returns:** `KromiumMenuBuilder`

### `back()`

```kotlin
fun back(label: String = "Back"): KromiumMenuBuilder
```

Adds the native Back command.

- **Returns:** `KromiumMenuBuilder`

### `forward()`

```kotlin
fun forward(label: String = "Forward"): KromiumMenuBuilder
```

Adds the native Forward command.

- **Returns:** `KromiumMenuBuilder`

### `reload()`

```kotlin
fun reload(label: String = "Reload"): KromiumMenuBuilder
```

Adds the native Reload command.

- **Returns:** `KromiumMenuBuilder`

### `print()`

```kotlin
fun print(label: String = "Print..."): KromiumMenuBuilder
```

Adds the native Print command.

- **Returns:** `KromiumMenuBuilder`

### `viewSource()`

```kotlin
fun viewSource(label: String = "View Page Source"): KromiumMenuBuilder
```

Adds the native View Page Source command.

- **Returns:** `KromiumMenuBuilder`

### `copy()`

```kotlin
fun copy(label: String = "Copy"): KromiumMenuBuilder
```

Adds the native Copy command.

- **Returns:** `KromiumMenuBuilder`

### `cut()`

```kotlin
fun cut(label: String = "Cut"): KromiumMenuBuilder
```

Adds the native Cut command.

- **Returns:** `KromiumMenuBuilder`

### `paste()`

```kotlin
fun paste(label: String = "Paste"): KromiumMenuBuilder
```

Adds the native Paste command.

- **Returns:** `KromiumMenuBuilder`

### `selectAll()`

```kotlin
fun selectAll(label: String = "Select All"): KromiumMenuBuilder
```

Adds the native Select All command.

- **Returns:** `KromiumMenuBuilder`

### `inspectElement()`

```kotlin
fun inspectElement(label: String = "Inspect Element"): KromiumMenuBuilder
```

Turnkey action: Opens DevTools targeting clicked element coordinates.

- **Returns:** `KromiumMenuBuilder`

### `copyLink()`

```kotlin
fun copyLink(label: String = "Copy Link Address"): KromiumMenuBuilder
```

Turnkey action: Copies target link URL to clipboard if on hyperlink.

- **Returns:** `KromiumMenuBuilder`

### `saveImageAs()`

```kotlin
fun saveImageAs(label: String = "Save Image As..."): KromiumMenuBuilder
```

Turnkey action: Triggers download for image/media under cursor.

- **Returns:** `KromiumMenuBuilder`

### `copyImageUrl()`

```kotlin
fun copyImageUrl(label: String = "Copy Image Address"): KromiumMenuBuilder
```

Turnkey action: Copies media/image source URL to clipboard.

- **Returns:** `KromiumMenuBuilder`

### `searchWeb()`

```kotlin
fun searchWeb(labelFormat: String = "Search Google for \"%s\"", engineUrl: String = "https://www.google.com/search?q=%s", openInSystemBrowser: Boolean = true): KromiumMenuBuilder
```

Turnkey action: Searches web for selected text.

- **Returns:** `KromiumMenuBuilder`

