# KromiumDownloads

```kotlin
interface KromiumDownloads
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.download`
- **Category:** Downloads
- **Since Version:** v1.0.0.150-b11

## Description

Facade for download management operations.

## Methods

### `startDownload()`

```kotlin
fun startDownload(url: String)
```

Starts a download of the given URL.

- **Param** `url: String` — The URL of the resource to download.
- **Returns:** `Unit`

### `cancelDownload()`

```kotlin
fun cancelDownload(downloadId: Int): Boolean
```

Cancels an active download by its ID.

- **Param** `downloadId: Int` — The unique identifier of the download.
- **Returns:** `Boolean`

### `pauseDownload()`

```kotlin
fun pauseDownload(downloadId: Int): Boolean
```

Pauses an active download by its ID.

- **Param** `downloadId: Int` — The unique identifier of the download.
- **Returns:** `Boolean`

### `resumeDownload()`

```kotlin
fun resumeDownload(downloadId: Int): Boolean
```

Resumes a paused download by its ID.

- **Param** `downloadId: Int` — The unique identifier of the download.
- **Returns:** `Boolean`

### `isDownloadPaused()`

```kotlin
fun isDownloadPaused(downloadId: Int): Boolean
```

Checks if a download is currently paused.

- **Param** `downloadId: Int` — The unique identifier of the download.
- **Returns:** `Boolean`

