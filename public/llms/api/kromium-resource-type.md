# KromiumResourceType

```kotlin
enum class KromiumResourceType
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Platform-agnostic representation of web resource types for network interception and asset filtering.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`MAIN_FRAME`** | `KromiumResourceType.MAIN_FRAME` | Top-level main frame HTML page navigation. |
| **`SUB_FRAME`** | `KromiumResourceType.SUB_FRAME` | Nested iframe navigation. |
| **`STYLESHEET`** | `KromiumResourceType.STYLESHEET` | CSS stylesheet resource. |
| **`SCRIPT`** | `KromiumResourceType.SCRIPT` | JavaScript external script. |
| **`IMAGE`** | `KromiumResourceType.IMAGE` | Image graphic resource. |
| **`FONT_RESOURCE`** | `KromiumResourceType.FONT_RESOURCE` | Web font resource. |
| **`SUB_RESOURCE`** | `KromiumResourceType.SUB_RESOURCE` | Generic subresource. |
| **`OBJECT`** | `KromiumResourceType.OBJECT` | Embedded object resource. |
| **`MEDIA`** | `KromiumResourceType.MEDIA` | Audio or video stream/media file. |
| **`WORKER`** | `KromiumResourceType.WORKER` | Dedicated Web Worker script. |
| **`SHARED_WORKER`** | `KromiumResourceType.SHARED_WORKER` | Shared Web Worker script. |
| **`PREFETCH`** | `KromiumResourceType.PREFETCH` | Prefetched network resource. |
| **`FAVICON`** | `KromiumResourceType.FAVICON` | Page favicon icon. |
| **`XHR`** | `KromiumResourceType.XHR` | XMLHttpRequest or Fetch API HTTP request. |
| **`PING`** | `KromiumResourceType.PING` | Hyperlink audit ping request. |
| **`SERVICE_WORKER`** | `KromiumResourceType.SERVICE_WORKER` | Service worker script. |
| **`CSP_REPORT`** | `KromiumResourceType.CSP_REPORT` | Content Security Policy violation report. |
| **`PLUGIN_RESOURCE`** | `KromiumResourceType.PLUGIN_RESOURCE` | Plugin-initiated resource request. |
| **`NAVIGATION_PRELOAD_MAIN_FRAME`** | `KromiumResourceType.NAVIGATION_PRELOAD_MAIN_FRAME` | Navigation preload request for main frame. |
| **`NAVIGATION_PRELOAD_SUB_FRAME`** | `KromiumResourceType.NAVIGATION_PRELOAD_SUB_FRAME` | Navigation preload request for subframe. |
| **`UNKNOWN`** | `KromiumResourceType.UNKNOWN` | Unknown or unclassified resource type. |

