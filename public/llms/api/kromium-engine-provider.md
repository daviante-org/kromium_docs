# KromiumEngineProvider

```kotlin
interface KromiumEngineProvider
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.core`
- **Category:** Core Architecture
- **Since Version:** v1.0.0.150-b11

## Description

Service Provider Interface (SPI) for instantiating the Kromium engine.

## Methods

### `createEngine()`

```kotlin
fun createEngine(config: KromiumConfig): KromiumEngine
```

Creates and initializes a new KromiumEngine instance based on the provided configuration.

- **Param** `config: KromiumConfig` — The master configuration for the engine.
- **Returns:** `KromiumEngine`

