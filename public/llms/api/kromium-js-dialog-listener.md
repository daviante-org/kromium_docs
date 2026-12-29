# KromiumJsDialogListener

```kotlin
fun interface KromiumJsDialogListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

Listener for handling JavaScript dialogs (alert, confirm, prompt).

## Methods

### `onDialog()`

```kotlin
fun onDialog(dialog: KromiumJsDialog): Boolean
```

Called when a webpage triggers an alert, confirm, or prompt dialog.

- **Param** `dialog: KromiumJsDialog` — Encapsulation of the dialog request with confirm/cancel actions.
- **Returns:** `Boolean`

