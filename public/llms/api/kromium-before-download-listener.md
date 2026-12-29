# KromiumBeforeDownloadListener

```kotlin
fun interface KromiumBeforeDownloadListener
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.download`
- **Category:** Downloads
- **Since Version:** v1.0.0.150-b11

## Description

Functional interface to dynamically resolve the target path before a download begins.

## Methods

### `onBeforeDownload()`

```kotlin
fun onBeforeDownload(item: KromiumDownloadItem, suggestedFileName: String): String?
```

Intercepts a download request before it starts. Returns the absolute path where the file should be saved, null to use the default path, or an empty string "" to cancel the download.

- **Param** `item: KromiumDownloadItem` — The download item information.
- **Param** `suggestedFileName: String` — The file name suggested by the server.
- **Returns:** `String?`

