# Offline & Custom Engine Installation

> Load pre-extracted JCEF native binaries completely offline, configure a custom install directory, or download from an internal corporate mirror.

- **Category:** Getting Started
- **Read Time:** 6 min
- **Last Updated:** 2026-12-29

## Overview

By default (`KromiumEngineDownloadSource.Default`), Kromium downloads and extracts the matching JetBrains JCEF native runtime automatically on first startup. For **air-gapped environments**, **slow/unreliable networks**, or **bundled desktop installers**, Kromium supports loading JCEF completely offline with zero network requests.

When valid native binaries are present in your configured `installDir`, Kromium detects them automatically (and self-heals `install.lock`), skipping the download step entirely.

## 1. Download & Extract the JCEF Runtime

Download the matching JBR-with-JCEF archive for `v2.0.0.150-b26` (bundled JCEF API `150.0.14` / `api-1.21-263-b26`) from JetBrains' official CDN and extract it to a local folder:

- **Windows (x64):** `https://cache-redirector.jetbrains.com/intellij-jbr/jbr_jcef-25.0.5.1-windows-x64-b635.117.tar.gz`
- **Windows (ARM64):** `https://cache-redirector.jetbrains.com/intellij-jbr/jbr_jcef-25.0.5.1-windows-aarch64-b635.117.tar.gz`
- **macOS (Apple Silicon / ARM64):** `https://cache-redirector.jetbrains.com/intellij-jbr/jbr_jcef-25.0.5.1-osx-aarch64-b635.117.tar.gz`
- **macOS (Intel / x64):** `https://cache-redirector.jetbrains.com/intellij-jbr/jbr_jcef-25.0.5.1-osx-x64-b635.117.tar.gz`
- **Linux (x64):** `https://cache-redirector.jetbrains.com/intellij-jbr/jbr_jcef-25.0.5.1-linux-x64-b635.117.tar.gz`
- **Linux (ARM64):** `https://cache-redirector.jetbrains.com/intellij-jbr/jbr_jcef-25.0.5.1-linux-aarch64-b635.117.tar.gz`

### Expected Extracted Layout
Point `installDir` to the outer extracted root folder containing the native binaries:
- **Windows:** `bin/jcef.dll` and `bin/libcef.dll` (or directly in the folder root)
- **macOS:** Keep the extracted outer `Contents/` bundle intact (`Contents/Frameworks/Chromium Embedded Framework.framework`, `Contents/Home/lib`, and `Contents/_CodeSignature`). Starting in `v2.0.0.150-b26`, Kromium resolves `Contents/` bundle roots automatically while also remaining backward-compatible with pre-flattened `Frameworks/` + `Home/lib/` directories.
- **Linux:** `lib/libcef.so` and `lib/libjcef.so` (or directly in the folder root)

> [!INFO]
> **Preserve Contents/_CodeSignature on Apple Silicon macOS:** Do not strip or flatten the outer Contents/ directory when packaging macOS JBR archives for Apple Silicon (arm64). Preserving Contents/_CodeSignature ensures macOS Gatekeeper and Apple Silicon code-signature verification succeed without triggering redundant startup re-downloads.

## 2. Configure Offline Mode (Manual Source)

Configure `KromiumEngineDownloadSource.manual()` along with your extracted `installDir`. This guarantees Kromium will never attempt any outbound network download during `engine.initialize()`.

### Kotlin

```kotlin
import org.daviante.kromium.api.bootstrap.KromiumEngineDownloadConfig
import org.daviante.kromium.api.bootstrap.KromiumEngineDownloadSource
import org.daviante.kromium.api.config.KromiumConfig
import org.daviante.kromium.jcef.JcefProvider
import java.io.File

val downloadConfig = KromiumEngineDownloadConfig.builder()
    .installDir(File("/path/to/extracted/jbr_jcef"))
    .source(KromiumEngineDownloadSource.manual())
    .build()

val config = KromiumConfig.builder()
    .downloadConfig(downloadConfig)
    .build()

val engine = JcefProvider.createEngine(config)
engine.initialize() // Loads directly from disk with zero network calls
```

### Java

```java
import org.daviante.kromium.api.bootstrap.KromiumEngineDownloadConfig;
import org.daviante.kromium.api.bootstrap.KromiumEngineDownloadSource;
import org.daviante.kromium.api.config.KromiumConfig;
import org.daviante.kromium.api.core.KromiumEngine;
import org.daviante.kromium.jcef.JcefProvider;
import java.io.File;

KromiumEngineDownloadConfig downloadConfig = KromiumEngineDownloadConfig.builder()
    .installDir(new File("/path/to/extracted/jbr_jcef"))
    .source(KromiumEngineDownloadSource.manual())
    .build();

KromiumConfig config = KromiumConfig.builder()
    .downloadConfig(downloadConfig)
    .build();

KromiumEngine engine = JcefProvider.INSTANCE.createEngine(config);
engine.initializeAsync().join(); // Loads directly from disk with zero network calls
```

## Alternative: JVM System Property Override

If you want to point Kromium to a pre-extracted JCEF directory without changing application code, pass the `kromium.install.dir` JVM property at launch. When valid binaries are already present in that directory, Kromium skips downloading automatically.

```bash
java -Dkromium.install.dir=/path/to/extracted/jbr_jcef -jar your-app.jar
```

## Alternative: Internal Mirror / Custom Direct URL

For corporate networks or regional mirrors where direct downloads from JetBrains CDN are slow or blocked, configure `KromiumEngineDownloadSource.directUrl(...)` with your own HTTP/HTTPS mirror.

```kotlin
val downloadConfig = KromiumEngineDownloadConfig.builder()
    .source(
        KromiumEngineDownloadSource.directUrl(
            bundleUrl = "https://mirror.internal.company.com/jcef/jbr_jcef-25.0.5.1-osx-aarch64-b635.117.tar.gz",
            checksumUrl = "https://mirror.internal.company.com/jcef/jbr_jcef-25.0.5.1-osx-aarch64-b635.117.tar.gz.checksum"
        )
    )
    .build()
```

## macOS Note: Gatekeeper Quarantine

If you manually download the archive via a web browser on macOS, macOS may attach a `com.apple.quarantine` attribute to the extracted files. Kromium automatically attempts to clear quarantine attributes during installation, or you can clear them manually after extracting:

```bash
xattr -dr com.apple.quarantine /path/to/extracted/jbr_jcef
```

## Related APIs

- [KromiumEngineDownloadConfig](/llms/api/kromium-engine-download-config.md)
- [KromiumEngineDownloadSource](/llms/api/kromium-engine-download-source.md)
- [KromiumPlatformUrlResolver](/llms/api/kromium-platform-url-resolver.md)

