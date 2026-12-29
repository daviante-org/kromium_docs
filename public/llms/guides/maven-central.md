# Maven Central Repository Guide

> How Kromium packages are published to Maven Central via Sonatype Central Portal and how downstream projects configure their Maven / Gradle builds.

- **Category:** Deployment
- **Read Time:** 4 min
- **Last Updated:** 2026-12-29

## Overview & Architecture

Kromium publishes all official modules directly to **Maven Central** under the verified `org.daviante` namespace (`org.daviante.kromium:*`) via Sonatype Central Portal.

### Benefits of Maven Central
- **Zero Extra Configuration:** Works out of the box with `mavenCentral()` (Gradle) or default Maven Central resolution (`pom.xml`) — no custom repository URLs or authentication tokens required.
- **Cryptographically Signed:** Every JAR, sources JAR, javadoc JAR, and POM is GPG-signed.
- **Immutable & Enterprise-Ready:** Permanent, globally cached artifact hosting trusted by corporate and CI environments.
- **JDK 21 LTS Baseline (`2.0.0+`):** Artifacts from `2.0.0.150-b26` onward target **JDK 21 LTS** (projects locked to JDK 17 should pin to `1.0.1.150-b21`).

## Configuring Downstream Projects

Declare the Kromium core API, native JCEF provider, and your target UI canvas module from Maven Central:

### Gradle (build.gradle.kts)

```kotlin
repositories {
    mavenCentral()
}

dependencies {
    val kromiumVersion = "2.0.0.150-b26"

    implementation("org.daviante.kromium:kromium-api:$kromiumVersion")
    implementation("org.daviante.kromium:kromium-provider-jcef:$kromiumVersion")

    // Add your UI toolkit integration:
    implementation("org.daviante.kromium:kromium-compose:$kromiumVersion")
    // or: kromium-swing, kromium-javafx, kromium-swt, kromium-awt
}
```

### Maven (pom.xml)

```markup
<dependencies>
  <dependency>
    <groupId>org.daviante.kromium</groupId>
    <artifactId>kromium-api</artifactId>
    <version>2.0.0.150-b26</version>
  </dependency>
  <dependency>
    <groupId>org.daviante.kromium</groupId>
    <artifactId>kromium-provider-jcef</artifactId>
    <version>2.0.0.150-b26</version>
  </dependency>
  <dependency>
    <groupId>org.daviante.kromium</groupId>
    <artifactId>kromium-swing</artifactId>
    <version>2.0.0.150-b26</version>
  </dependency>
</dependencies>
```

## Related APIs

- [KromiumEngineDownloadConfig](/llms/api/kromium-engine-download-config.md)
- [KromiumEngineDownloadSource](/llms/api/kromium-engine-download-source.md)

