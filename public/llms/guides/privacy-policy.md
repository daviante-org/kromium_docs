# Privacy Policy

> How the Kromium Documentation Portal (kromium.daviante.org) and the Kromium open-source library handle data, browser storage, and third-party hosting infrastructure.

- **Category:** Legal
- **Read Time:** 4 min
- **Last Updated:** 2026-12-05

## 1. Scope & Overview

**Effective Date:** December 5, 2026

This Privacy Policy explains how **Daviante Group** ("Daviante", "we", "us", or "our") handles information in connection with the **Kromium Documentation Portal** at `https://kromium.daviante.org` (the "Portal") and clarifies data practices regarding the **Kromium** open-source software library (`org.daviante.kromium:*`).

We are committed to privacy by design: the Portal is a static documentation website that does **not** require registration, does **not** collect personal data directly, and does **not** run third-party advertising or behavioral tracking scripts.

## 2. Information We Do Not Collect

When you browse the Portal, Daviante Group does **not**:
- Require user accounts, logins, or form submissions.
- Collect your name, email address, phone number, or payment details.
- Set advertising, cross-site tracking, or analytics cookies.
- Sell, rent, or share personal information with third-party data brokers.

Search queries entered in the Portal's search modal are processed **100% locally in your browser** using client-side indexing (`minisearch`) and are never transmitted to any server.

## 3. Local Browser Storage

To improve usability, the Portal stores strictly functional UI preferences in your browser's `localStorage`. This data stays exclusively on your device and is never sent to Daviante Group:
- **Color Theme Preference:** Remembers your light or dark mode selection.
- **Documentation Version (`kromium-selected-version`):** Remembers which Kromium release version you selected in the version picker.

You can clear this data at any time through your browser settings.

## 4. Third-Party Infrastructure & Hosting Providers

The Portal relies on standard third-party infrastructure providers to deliver static files securely and reliably. When your browser requests pages or assets from the Portal, these providers may automatically receive standard technical request metadata (such as your IP address, browser user-agent, requested URL, and timestamp) as necessary to operate their networks:
- **GitHub Pages (GitHub, Inc.):** Hosts the static files for `kromium.daviante.org`. See the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **Cloudflare, Inc.:** Provides DNS resolution for `daviante.org`. See the [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/).
- **Google Fonts (Google LLC):** Serves web fonts (`Inter` and `JetBrains Mono`) referenced in the page header. See the [Google Privacy Policy](https://policies.google.com/privacy).

Daviante Group does not have access to raw visitor IP logs from GitHub Pages, Cloudflare DNS, or Google Fonts.

## 5. Kromium Software Library & Runtime Behavior

The **Kromium** open-source library (`org.daviante.kromium:*`) contains **no built-in analytics, crash reporting, or telemetry** sent to Daviante Group.

Please note:
- **Native Engine Downloads:** When an application uses Kromium's automatic native runtime bootstrapper, it downloads Chromium/JCEF binaries directly from configured upstream repositories (such as JetBrains artifact mirrors) or a custom URL configured by the application developer.
- **Downstream Applications:** Developers who embed Kromium into their own desktop applications are solely responsible for their application's data collection, cookies, local storage, network requests, and compliance with applicable privacy laws (such as GDPR, CCPA/CPRA, and other regional regulations) toward their end users.

## 6. External Links & Open-Source Services

The Portal links to external websites including **GitHub** (`github.com/daviante-org/kromium`), **Maven Central / Sonatype Central Portal** (`central.sonatype.com`), and the **Apache Software Foundation** (`apache.org`). Once you leave `kromium.daviante.org`, those sites are governed by their own privacy policies and terms.

## 7. Children's Privacy

The Portal and Kromium documentation are intended for software developers and are not directed to children under the age of 13 (or 16 in the European Economic Area). We do not knowingly collect personal information from children.

## 8. Changes to This Policy & Contact

We may update this Privacy Policy from time to time to reflect changes in our hosting infrastructure or legal requirements. Any updates will be published on this page with an updated effective date.

If you have privacy questions or security concerns, please contact Daviante Group via our official repository channels:
- **Security Advisories:** [github.com/daviante-org/kromium/security](https://github.com/daviante-org/kromium/security)
- **Public Issues & Inquiries:** [github.com/daviante-org/kromium/issues](https://github.com/daviante-org/kromium/issues)

