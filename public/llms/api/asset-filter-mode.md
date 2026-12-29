# AssetFilterMode

```kotlin
enum class AssetFilterMode
```

- **Module:** `kromium-api`
- **Package:** `org.daviante.kromium.api.network`
- **Category:** Network & Security
- **Since Version:** v1.0.0.150-b11

## Description

Operating mode for KromiumAssetFilter.

## States & Variants

| Variant | Declaration | Description |
| :--- | :--- | :--- |
| **`BLOCKLIST`** | `AssetFilterMode.BLOCKLIST` | Default allow: requests proceed unless matched by a blocking rule. Any configured allow rules act as bypass exceptions that unblock specific requests. |
| **`ALLOWLIST`** | `AssetFilterMode.ALLOWLIST` | Default block: all requests are blocked unless explicitly permitted by an allow rule. |

