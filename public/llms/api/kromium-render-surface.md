# KromiumRenderSurface

```kotlin
interface KromiumRenderSurface
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.ui`
- **Category:** UI & Rendering
- **Since Version:** v1.0.0.150-b11

## Description

Represents an opaque rendering surface provided by native engine, following the Adapter pattern to keep the core API agnostic of UI toolkits.

## Methods

### `unwrap()`

```kotlin
fun <T : Any> unwrap(clazz: KClass<T>): T?
```

Attempts to unwrap this generic surface into a platform-specific UI component (e.g. java.awt.Component for Swing/Compose Desktop).

- **Param** `clazz: KClass<T>` — The Kotlin class type of the expected native component.
- **Returns:** `T?`

