# Kromium Documentation Portal

Official documentation and interactive API reference website for [**Kromium**](https://github.com/daviante-org/kromium) — the modern, high-performance Chromium browser engine for Kotlin and Java desktop applications (Compose Multiplatform, Swing, JavaFX, Eclipse SWT, and AWT).

🌐 **Live Site (GitHub Pages):** [https://kromium.daviante.org](https://kromium.daviante.org)  
📦 **Maven Central:** `org.daviante.kromium:*` ([Sonatype Central Portal](https://central.sonatype.com/namespace/org.daviante))

---

## Features

- **Versioned Documentation & API Reference:** Switch seamlessly between published Kromium releases (`v1.0.0.150-b11` through `v1.0.0.150-b21`) via `public/data/versions/manifest.json`.
- **Instant Client-Side Search:** Full-text fuzzy search powered by `minisearch` across all guides and API symbols.
- **Framework-Specific Code Tabs:** Ready-to-copy Compose Multiplatform, Java Swing, and Gradle (`mavenCentral()`) examples.
- **LLM-Ready Exports:** Automatically generates `public/llms.txt`, `public/llms-full.txt`, per-page markdown under `public/llms/`, and `public/sitemap.xml`.
- **Light & Dark Themes:** Tailwind CSS styling with syntax highlighting via PrismJS.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 6 + Vite 8
- **Styling:** Tailwind CSS 3 + `@tailwindcss/typography`
- **Search & Icons:** MiniSearch + Lucide React
- **Linting:** Oxlint

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (HMR)
npm run dev

# Regenerate LLM markdown exports & sitemap.xml from latest version data
npm run generate:llms

# Type-check, regenerate LLMs/sitemap, and create production bundle
npm run build

# Run Oxlint
npm run lint

# Preview production build locally
npm run preview
```

---

## Project Structure

```text
kromium_docs/
├── public/
│   ├── data/
│   │   └── versions/
│   │       ├── manifest.json             # Version registry & latestVersion pointer
│   │       └── v1.0.0.150-b21/           # Versioned docs snapshot
│   │           ├── toc.json              # Sidebar navigation & version metadata
│   │           ├── guides/               # Guide JSON articles
│   │           └── symbols/              # API reference JSON specs
│   ├── llms/                             # Auto-generated markdown for LLMs
│   ├── llms.txt                          # Auto-generated LLM index
│   ├── llms-full.txt                     # Auto-generated full docs bundle
│   └── sitemap.xml                       # Auto-generated SEO sitemap
├── scripts/
│   └── generate-llms.js                  # Generates llms*, sitemap.xml from manifest.latestVersion
└── src/
    ├── components/                       # UI components (home, guide, api, layout, navigation, search)
    ├── context/                          # ThemeProvider & VersionProvider
    ├── hooks/                            # useSearch, useSeo, useTheme, useVersion, useActiveHeading
    └── services/                         # apiDataService & searchService
```

---

## Adding a New Kromium Release

1. Copy the latest folder under `public/data/versions/` to the new version directory (e.g. `v1.0.0.150-bXX`).
2. Update `"version"` in the new `toc.json` and update version snippets in `guides/quickstart.json` (and any changed API symbols).
3. Add the new entry to `public/data/versions/manifest.json` and update `"latestVersion"` and `"isLatest"`.
4. Update the default version list in `src/context/VersionProvider.tsx`.
5. Run `npm run generate:llms` (or `npm run build`) to refresh `public/llms/`, `public/llms.txt`, `public/llms-full.txt`, and `public/sitemap.xml`.

---

## License

Copyright © 2025–2026 [Daviante Group](https://github.com/daviante-org). Licensed under the Apache License, Version 2.0.
