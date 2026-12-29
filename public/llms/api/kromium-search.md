# KromiumSearch

```kotlin
interface KromiumSearch
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.search`
- **Category:** Search
- **Since Version:** v1.0.0.150-b11

## Description

Facade for managing in-page text search operations within a browser instance.

## Methods

### `find()`

```kotlin
fun find(searchText: String, forward: Boolean = true, matchCase: Boolean = false, findNext: Boolean = false)
```

Searches for searchText within the currently loaded web page.

- **Param** `searchText: String` — The text string to search for.
- **Param** `forward: Boolean` (default: `true`) — Whether to search forward (true) or backward (false).
- **Param** `matchCase: Boolean` (default: `false`) — Whether the search should be case-sensitive.
- **Param** `findNext: Boolean` (default: `false`) — Whether this is a continuation of a previous search.
- **Returns:** `Unit`

### `stopFinding()`

```kotlin
fun stopFinding(clearSelection: Boolean = true)
```

Stops the current search operation and optionally clears search highlighting.

- **Param** `clearSelection: Boolean` (default: `true`) — Whether to clear the active selection highlighting.
- **Returns:** `Unit`

