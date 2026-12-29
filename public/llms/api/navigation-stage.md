# NavigationStage

```kotlin
enum class NavigationStage
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.navigation`
- **Category:** Navigation & Lifecycle
- **Since Version:** v1.0.0.150-b11

## Description

Defines the navigation lifecycle stage to await during page navigation.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`STARTED`** | `NavigationStage.STARTED` | Main frame navigation has started. |
| **`LOADED`** | `NavigationStage.LOADED` | Main frame document and static assets have finished loading. |
| **`NETWORK_IDLE`** | `NavigationStage.NETWORK_IDLE` | Main frame has finished loading and active in-flight network requests have settled to zero for at least a specific idle duration. |

