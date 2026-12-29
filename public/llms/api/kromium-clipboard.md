# KromiumClipboard

```kotlin
interface KromiumClipboard
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.automation`
- **Category:** Automation & DOM
- **Since Version:** v1.0.0.150-b11

## Description

Facade for clipboard and editing operations.

## Methods

### `copy()`

```kotlin
fun copy()
```

Copies the current selection to the clipboard.

- **Returns:** `Unit`

### `paste()`

```kotlin
fun paste()
```

Pastes the clipboard content into the current focused element.

- **Returns:** `Unit`

### `cut()`

```kotlin
fun cut()
```

Cuts the current selection to the clipboard.

- **Returns:** `Unit`

### `selectAll()`

```kotlin
fun selectAll()
```

Selects all text/content in the current focused element.

- **Returns:** `Unit`

### `undo()`

```kotlin
fun undo()
```

Undoes the last editing action.

- **Returns:** `Unit`

### `redo()`

```kotlin
fun redo()
```

Redoes the last undone editing action.

- **Returns:** `Unit`

