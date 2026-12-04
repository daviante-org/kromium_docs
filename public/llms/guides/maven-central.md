# Maven Central Repository Guide

> How Kromium packages are published to Maven Central via Sonatype Central Portal and how downstream projects configure their Maven / Gradle builds.

- **Category:** Deployment
- **Read Time:** 4 min
- **Last Updated:** 2026-12-05

## Overview & Architecture

Kromium publishes all official modules directly to **Maven Central** under the verified `org.daviante` namespace (`org.daviante.kromium:*`) via Sonatype Central Portal.

### Benefits of Maven Central
- **Zero Extra Configuration:** Works out of the box with `mavenCentral()` — no custom repository URLs or authentication tokens required.
- **Cryptographically Signed:** Every JAR, sources JAR, javadoc JAR, and POM is GPG-signed.
- **Immutable & Enterprise-Ready:** Permanent, globally cached artifact hosting trusted by corporate and CI environments.

## Configuring Downstream Projects

Add `mavenCentral()` to your repositories block and declare the Kromium modules you need.

```kotlin
// build.gradle.kts
repositories {
    mavenCentral()
}

dependencies {
    implementation("org.daviante.kromium:kromium-api:<version>")
    implementation("org.daviante.kromium:kromium-provider-jcef:<version>")
    implementation("org.daviante.kromium:kromium-compose:<version>")
}
```

## Related APIs

- [KromiumEngineDownloadConfig](/llms/api/kromium-engine-download-config.md)

