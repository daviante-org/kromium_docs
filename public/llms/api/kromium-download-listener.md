# KromiumDownloadListener

```kotlin
fun interface KromiumDownloadListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.download`
- **Category:** Downloads
- **Since Version:** v1.0.0.150-b11

## Description

Callback for listening to and customizing file downloads.

## Methods

### `onDownloadUpdated()`

```kotlin
fun onDownloadUpdated(item: KromiumDownloadItem)
```

Callback triggered when progress or state of a download item changes.

- **Param** `item: KromiumDownloadItem` — The updated download item metadata.
- **Returns:** `Unit`

