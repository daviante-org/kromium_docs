import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT_DIR, 'public', 'data', 'versions', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const VERSION = manifest.latestVersion || 'v2.0.0.150-b26';
const DATA_DIR = path.join(ROOT_DIR, 'public', 'data', 'versions', VERSION);
const TOC_PATH = path.join(DATA_DIR, 'toc.json');
const GUIDES_DIR = path.join(DATA_DIR, 'guides');
const SYMBOLS_DIR = path.join(DATA_DIR, 'symbols');

const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const LLMS_OUT_DIR = path.join(PUBLIC_DIR, 'llms');
const LLMS_GUIDES_DIR = path.join(LLMS_OUT_DIR, 'guides');
const LLMS_API_DIR = path.join(LLMS_OUT_DIR, 'api');

// Ensure directories exist
fs.mkdirSync(LLMS_GUIDES_DIR, { recursive: true });
fs.mkdirSync(LLMS_API_DIR, { recursive: true });

const toc = JSON.parse(fs.readFileSync(TOC_PATH, 'utf8'));

// Format a guide object into clean Markdown
function formatGuideMarkdown(guide) {
  let md = `# ${guide.title}\n\n`;
  if (guide.summary) {
    md += `> ${guide.summary}\n\n`;
  }
  md += `- **Category:** ${guide.category || 'Guides'}\n`;
  md += `- **Read Time:** ${guide.readTime || '5 min'}\n`;
  md += `- **Last Updated:** ${guide.lastUpdated || '2026-12-29'}\n\n`;

  if (guide.sections && Array.isArray(guide.sections)) {
    for (const section of guide.sections) {
      md += `## ${section.title}\n\n`;
      if (section.content) {
        md += `${section.content.trim()}\n\n`;
      }

      if (section.callout && section.callout.message) {
        const tag = (section.callout.type || 'note').toUpperCase();
        const title = section.callout.title ? `**${section.callout.title}:** ` : '';
        md += `> [!${tag}]\n> ${title}${section.callout.message.trim()}\n\n`;
      }

      if (section.codeTabs && section.codeTabs.length > 0) {
        for (const tab of section.codeTabs) {
          md += `### ${tab.label || tab.name || tab.language || 'Code'}\n\n`;
          md += `\`\`\`${tab.language || 'kotlin'}\n${tab.code.trim()}\n\`\`\`\n\n`;
        }
      } else if (section.codeSnippet) {
        md += `\`\`\`${section.codeSnippet.language || 'kotlin'}\n${section.codeSnippet.code.trim()}\n\`\`\`\n\n`;
      }
    }
  }

  if (guide.relatedApis && guide.relatedApis.length > 0) {
    md += `## Related APIs\n\n`;
    for (const api of guide.relatedApis) {
      const symId = api.path.replace('/api/', '');
      md += `- [${api.name}](/llms/api/${symId}.md)\n`;
    }
    md += `\n`;
  }

  return md;
}

// Format an API symbol object (both rich and compact schemas) into clean Markdown
function formatSymbolMarkdown(sym, pkgTitle) {
  const moduleName =
    sym.module ||
    (sym.package && sym.package.startsWith('org.daviante.kromium.compose')
      ? 'kromium-compose'
      : 'kromium-api');
  const category = sym.category || pkgTitle;
  const description = sym.description || sym.summary;

  let md = `# ${sym.name}\n\n`;
  md += `\`\`\`kotlin\n${sym.declaration}\n\`\`\`\n\n`;
  md += `- **Module:** \`${moduleName}\`\n`;
  if (sym.package) md += `- **Package:** \`${sym.package}\`\n`;
  if (category) md += `- **Category:** ${category}\n`;
  if (sym.since) md += `- **Since Version:** ${sym.since}\n`;
  md += `\n`;

  if (description) {
    md += `## Description\n\n${description}\n\n`;
  }

  if (sym.whenToUse) {
    md += `### When to Use\n\n${sym.whenToUse}\n\n`;
  }

  if (sym.constructors && sym.constructors.length > 0) {
    md += `## Constructors\n\n`;
    for (const ctor of sym.constructors) {
      md += `\`\`\`kotlin\n${ctor.signature}\n\`\`\`\n\n`;
      if (ctor.description) {
        md += `${ctor.description}\n\n`;
      }
      if (ctor.parameters && ctor.parameters.length > 0) {
        for (const param of ctor.parameters) {
          const defVal = param.defaultValue ? ` (default: \`${param.defaultValue}\`)` : '';
          md += `- \`${param.name}: ${param.type}\`${defVal} — ${param.description || ''}\n`;
        }
        md += `\n`;
      }
    }
  }

  const variants =
    sym.variants && sym.variants.length > 0
      ? sym.variants
      : sym.enumConstants && sym.enumConstants.length > 0
        ? sym.enumConstants.map((ec) => ({
            name: ec.name,
            declaration: `${sym.name}.${ec.name}`,
            description: ec.description || '',
          }))
        : sym.subclasses && sym.subclasses.length > 0
          ? sym.subclasses.map((sc) => ({
              name: sc.name.startsWith(`${sym.name}.`)
                ? sc.name.slice(sym.name.length + 1)
                : sc.name,
              declaration: sc.name,
              description: sc.description || '',
            }))
          : [];

  if (variants.length > 0) {
    md += `## States & Variants\n\n`;
    md += `| Variant | Declaration | Description |\n`;
    md += `| :--- | :--- | :--- |\n`;
    for (const v of variants) {
      const cleanDesc = (v.description || '').replace(/\n/g, ' ');
      md += `| **\`${v.name}\`** | \`${v.declaration || v.name}\` | ${cleanDesc} |\n`;
    }
    md += `\n`;
  }

  if (sym.options && sym.options.length > 0) {
    md += `## Options\n\n`;
    md += `| Option | Type | Default | Description |\n`;
    md += `| :--- | :--- | :--- | :--- |\n`;
    for (const opt of sym.options) {
      const cleanDesc = (opt.meaning || opt.description || '').replace(/\n/g, ' ');
      const defVal = opt.defaultValue || opt.default || '—';
      md += `| **\`${opt.name}\`** | \`${opt.type || ''}\` | \`${defVal}\` | ${cleanDesc} |\n`;
    }
    md += `\n`;
  }

  const baseProps = Array.isArray(sym.properties) ? sym.properties : [];
  const companionProps = Array.isArray(sym.companionProperties)
    ? sym.companionProperties.map((cp) => ({ ...cp, isCompanion: true }))
    : [];
  const allProps = [...baseProps, ...companionProps];

  if (allProps.length > 0) {
    md += `## Properties\n\n`;
    md += `| Property | Type | Description |\n`;
    md += `| :--- | :--- | :--- |\n`;
    for (const p of allProps) {
      const cleanDesc = (p.description || '').replace(/\n/g, ' ');
      const label = p.isCompanion ? `\`${p.name}\` *(companion)*` : `**\`${p.name}\`**`;
      md += `| ${label} | \`${p.type || ''}\` | ${cleanDesc} |\n`;
    }
    md += `\n`;
  }

  const baseMethods = Array.isArray(sym.methods) ? sym.methods : [];
  const companionMethods = Array.isArray(sym.companionMethods)
    ? sym.companionMethods
        .filter(
          (cm) =>
            !baseMethods.some(
              (bm) =>
                bm.name === cm.name &&
                (bm.signature || '').replace(/^@JvmStatic\s+/, '') ===
                  (cm.signature || '').replace(/^@JvmStatic\s+/, '')
            )
        )
        .map((cm) => ({ ...cm, isCompanion: true }))
    : [];
  const allMethods = [...baseMethods, ...companionMethods];

  if (allMethods.length > 0) {
    md += `## Methods\n\n`;
    for (const m of allMethods) {
      const scopeSuffix = m.isCompanion ? ' *(companion)*' : '';
      md += `### \`${m.name}()\`${scopeSuffix}\n\n`;
      md += `\`\`\`kotlin\n${m.signature || m.name}\n\`\`\`\n\n`;
      if (m.description) {
        md += `${m.description}\n\n`;
      }
      if (m.parameters && m.parameters.length > 0) {
        for (const param of m.parameters) {
          const defVal = param.defaultValue ? ` (default: \`${param.defaultValue}\`)` : '';
          md += `- **Param** \`${param.name}: ${param.type}\`${defVal} — ${param.description || ''}\n`;
        }
      }
      const ret = m.returns || m.returnType;
      if (ret) {
        md += `- **Returns:** \`${ret}\`\n`;
      }
      if (m.throws && m.throws.length > 0) {
        md += `- **Throws:** ${m.throws.map((t) => `\`${t}\``).join(', ')}\n`;
      }
      md += `\n`;
    }
  }

  if (sym.exceptions && sym.exceptions.length > 0) {
    md += `## Exceptions\n\n`;
    md += `| Exception | When Thrown |\n`;
    md += `| :--- | :--- |\n`;
    for (const e of sym.exceptions) {
      const whenThrown = (e.whenThrown || e.description || '').replace(/\n/g, ' ');
      md += `| **\`${e.name}\`** | ${whenThrown} |\n`;
    }
    md += `\n`;
  }

  if (sym.frameworkExamples && sym.frameworkExamples.length > 0) {
    md += `## Code Examples\n\n`;
    for (const ex of sym.frameworkExamples) {
      md += `### ${ex.framework} (${ex.lang})\n\n`;
      md += `\`\`\`${ex.lang || 'kotlin'}\n${ex.code.trim()}\n\`\`\`\n\n`;
    }
  }

  return md;
}

console.log('Generating LLM markdown files for version:', VERSION);

// 1. Process all guides (including legal documents)
const guidesGroup = toc.items.find((i) => i.id === 'guides-group');
const legalGroup = toc.items.find((i) => i.id === 'legal-group');
const guideItems = [
  ...(guidesGroup?.children || []),
  ...(legalGroup?.children || []),
];
const generatedGuides = [];

for (const g of guideItems) {
  const guideFilePath = path.join(GUIDES_DIR, `${g.id}.json`);
  if (!fs.existsSync(guideFilePath)) {
    console.warn(`Guide file missing: ${guideFilePath}`);
    continue;
  }
  const guideData = JSON.parse(fs.readFileSync(guideFilePath, 'utf8'));
  const mdContent = formatGuideMarkdown(guideData);
  fs.writeFileSync(path.join(LLMS_GUIDES_DIR, `${g.id}.md`), mdContent, 'utf8');
  generatedGuides.push({ ...guideData, id: g.id });
}
console.log(`Generated ${generatedGuides.length} guide markdown files in public/llms/guides/`);

// 2. Process all symbols
const apiGroup = toc.items.find((i) => i.id === 'api-reference-group');
const packages = apiGroup ? (apiGroup.children || []).filter((c) => c.type === 'package') : [];
const generatedSymbols = [];

for (const pkg of packages) {
  const entities = (pkg.children || []).filter((c) => c.type === 'entity');
  for (const entity of entities) {
    const symbolFilePath = path.join(SYMBOLS_DIR, `${entity.id}.json`);
    if (!fs.existsSync(symbolFilePath)) {
      console.warn(`Symbol file missing: ${symbolFilePath}`);
      continue;
    }
    const symbolData = JSON.parse(fs.readFileSync(symbolFilePath, 'utf8'));
    const mdContent = formatSymbolMarkdown(symbolData, pkg.title);
    fs.writeFileSync(path.join(LLMS_API_DIR, `${entity.id}.md`), mdContent, 'utf8');
    generatedSymbols.push({ ...symbolData, pkgTitle: pkg.title });
  }
}
console.log(`Generated ${generatedSymbols.length} API symbol markdown files in public/llms/api/`);

// 3. Generate public/llms.txt
let llmsTxt = `# Kromium Documentation

> Kromium is an ultra-performant, multiplatform Chromium Embedded Framework (CEF) desktop browser integration for Jetpack Compose, Java Swing, JavaFX, Eclipse SWT, and Pure AWT.

- **Engine:** Chromium Embedded Framework (CEF) + JetBrains JCEF (\`api-1.21-263-b26\`)
- **Minimum Java Runtime:** JDK 21 LTS+ (projects locked to JDK 17 should pin to \`v1.0.1.150-b21\`)
- **Rendering:** Decoupled Off-Screen Rendering (OSR) with direct BGRA pixel buffer streaming
- **Desktop UI Frameworks:** Jetpack Compose Multiplatform, Java Swing, OpenJFX / JavaFX, Eclipse SWT, Pure Java AWT
- **Supported Platforms:** Windows (x64, ARM64), macOS (Intel x64, Apple Silicon ARM64), Linux (x64, ARM64)
- **Version:** ${VERSION}
- **Maven Group:** \`org.daviante.kromium\`
- **GitHub:** https://github.com/daviante-org/kromium
- **Documentation Portal:** https://kromium.daviante.org

## Consolidated Documentation for LLMs
- [Complete Consolidated Documentation (Single Prompt Ingestion)](/llms-full.txt): Complete manual containing all guides, classes, methods, and code examples in a single markdown file for direct LLM context injection.

## Guides
`;

for (const g of generatedGuides) {
  llmsTxt += `- [${g.title}](/llms/guides/${g.id}.md): ${g.summary || ''}\n`;
}

llmsTxt += `\n## API Reference by Package\n\n`;

for (const pkg of packages) {
  llmsTxt += `### ${pkg.title}\n`;
  const entities = (pkg.children || []).filter((c) => c.type === 'entity');
  for (const entity of entities) {
    const sym = generatedSymbols.find((s) => s.id === entity.id);
    const rawDesc = sym?.description || sym?.summary || entity.description || entity.title;
    const desc = rawDesc.includes('.') ? rawDesc.split('.')[0] + '.' : rawDesc;
    llmsTxt += `- [${entity.title}](/llms/api/${entity.id}.md): ${desc}\n`;
  }
  llmsTxt += `\n`;
}

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf8');
console.log('Generated public/llms.txt');

// 4. Generate public/llms-full.txt
let llmsFullTxt = `# Kromium Library — Complete Documentation Manual
**Version:** ${VERSION}  
**Minimum Java Runtime:** JDK 21 LTS+  
**Package:** \`org.daviante.kromium\`  
**Repository:** https://github.com/daviante-org/kromium  

---

# PART 1: CORE GUIDES & WORKFLOWS

`;

for (const g of generatedGuides) {
  llmsFullTxt += `\n---\n\n`;
  llmsFullTxt += formatGuideMarkdown(g);
}

llmsFullTxt += `\n\n# PART 2: COMPLETE API REFERENCE\n\n`;

for (const sym of generatedSymbols) {
  llmsFullTxt += `\n---\n\n`;
  llmsFullTxt += formatSymbolMarkdown(sym, sym.pkgTitle);
}

fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt, 'utf8');
console.log(`Generated public/llms-full.txt (${(Buffer.byteLength(llmsFullTxt, 'utf8') / 1024).toFixed(1)} KB)`);

// 5. Generate public/sitemap.xml
const SITE_URL = 'https://kromium.daviante.org';
let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Core Pages -->
  <url>
    <loc>${SITE_URL}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE_URL}/api/overview</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${SITE_URL}/llms.txt</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${SITE_URL}/llms-full.txt</loc>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Guides -->
`;

for (const g of generatedGuides) {
  sitemapXml += `  <url>
    <loc>${SITE_URL}/guides/${g.id}</loc>
    <lastmod>${g.lastUpdated || '2026-12-29'}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>\n`;
}

sitemapXml += `\n  <!-- API Symbols -->\n`;

for (const sym of generatedSymbols) {
  sitemapXml += `  <url>
    <loc>${SITE_URL}/api/${sym.id}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
  </url>\n`;
}

sitemapXml += `</urlset>\n`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Generated public/sitemap.xml (${generatedGuides.length + generatedSymbols.length + 4} URLs)`);
