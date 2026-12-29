# KromiumAssetFilter

```kotlin
data class KromiumAssetFilter(
    val blockedExtensions: Set<String> = emptySet(),
    val blockedUrlPatterns: Set<String> = emptySet(),
    val blockedResourceTypes: Set<KromiumResourceType> = emptySet(),
    val blockFilter: ((request: KromiumWebResourceRequest) -> Boolean)? = null,
    val allowedExtensions: Set<String> = emptySet(),
    val allowedUrlPatterns: Set<String> = emptySet(),
    val allowedResourceTypes: Set<KromiumResourceType> = emptySet(),
    val allowFilter: ((request: KromiumWebResourceRequest) -> Boolean)? = null,
    val allowMainFrame: Boolean = true,
    val mode: AssetFilterMode = AssetFilterMode.BLOCKLIST
)
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Pure configuration for blocking or allowlisting network assets.

## Constructors

```kotlin
KromiumAssetFilter(blockedExtensions: Set<String> = emptySet(), blockedUrlPatterns: Set<String> = emptySet(), blockedResourceTypes: Set<KromiumResourceType> = emptySet(), blockFilter: ((request: KromiumWebResourceRequest) -> Boolean)? = null, allowedExtensions: Set<String> = emptySet(), allowedUrlPatterns: Set<String> = emptySet(), allowedResourceTypes: Set<KromiumResourceType> = emptySet(), allowFilter: ((request: KromiumWebResourceRequest) -> Boolean)? = null, allowMainFrame: Boolean = true, mode: AssetFilterMode = AssetFilterMode.BLOCKLIST)
```

Constructs an asset filter configuration.

- `blockedExtensions: Set<String>` (default: `emptySet()`) — File extensions to block.
- `blockedUrlPatterns: Set<String>` (default: `emptySet()`) — Substrings or URL patterns to block.
- `blockedResourceTypes: Set<KromiumResourceType>` (default: `emptySet()`) — Resource types to block.
- `blockFilter: ((request: KromiumWebResourceRequest) -> Boolean)?` (default: `null`) — Custom functional predicate to determine if a request should be blocked.
- `allowedExtensions: Set<String>` (default: `emptySet()`) — File extensions to explicitly allow/whitelist.
- `allowedUrlPatterns: Set<String>` (default: `emptySet()`) — Substrings or URL patterns to explicitly allow/whitelist.
- `allowedResourceTypes: Set<KromiumResourceType>` (default: `emptySet()`) — Resource types to explicitly allow/whitelist.
- `allowFilter: ((request: KromiumWebResourceRequest) -> Boolean)?` (default: `null`) — Custom functional predicate to determine if a request should be explicitly allowed.
- `allowMainFrame: Boolean` (default: `true`) — Whether to exempt the top-level main frame navigation from filtering.
- `mode: AssetFilterMode` (default: `AssetFilterMode.BLOCKLIST`) — Operating mode (BLOCKLIST or ALLOWLIST).

## Properties

| Property | Type | Description |
| :--- | :--- | :--- |
| **`blockedExtensions`** | `Set<String>` | File extensions to block. |
| **`blockedUrlPatterns`** | `Set<String>` | Substrings or URL patterns to block. |
| **`blockedResourceTypes`** | `Set<KromiumResourceType>` | Resource types to block. |
| **`blockFilter`** | `((request: KromiumWebResourceRequest) -> Boolean)?` | Custom functional predicate to determine if a request should be blocked. |
| **`allowedExtensions`** | `Set<String>` | File extensions to explicitly allow/whitelist. |
| **`allowedUrlPatterns`** | `Set<String>` | Substrings or URL patterns to explicitly allow. |
| **`allowedResourceTypes`** | `Set<KromiumResourceType>` | Resource types to explicitly allow. |
| **`allowFilter`** | `((request: KromiumWebResourceRequest) -> Boolean)?` | Custom functional predicate to determine if a request should be allowed. |
| **`allowMainFrame`** | `Boolean` | Whether to exempt the top-level main frame navigation from filtering. |
| **`mode`** | `AssetFilterMode` | Operating mode (BLOCKLIST or ALLOWLIST). |
| **`isEnabled`** | `Boolean` | Whether any filtering rules or allowlist mode are active. |

## Methods

### `shouldBlock()`

```kotlin
fun shouldBlock(request: KromiumWebResourceRequest): Boolean
```

Determines whether a given request should be blocked based on configured filter rules and mode.

- **Param** `request: KromiumWebResourceRequest` — The incoming web resource request.
- **Returns:** `Boolean`

### `extractHost()` *(companion)*

```kotlin
fun extractHost(url: String): String?
```

Safely extracts the host component from a URL without throwing on non-standard URIs.

- **Param** `url: String` — The URL to extract host from.
- **Returns:** `String?`

### `isHostAllowed()` *(companion)*

```kotlin
fun isHostAllowed(url: String, allowedHosts: Set<String>): Boolean
```

Helper to verify whether a URL's host matches the allowed host set (including subdomains).

- **Param** `url: String` — The URL to test.
- **Param** `allowedHosts: Set<String>` — Set of allowed hostnames or patterns.
- **Returns:** `Boolean`

