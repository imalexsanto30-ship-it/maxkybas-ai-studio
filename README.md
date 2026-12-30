# maxkybas-ai-studio
Official website, privacy policy and terms of service for MaxkyBas AI Studio.

This repository hosts the static public documentation website for **MaxkyBas AI Studio**, a **privately operated Windows desktop application** built exclusively for the developer's personal use and management of their own social media accounts.

> **Operating Scope Note:** MaxkyBas AI Studio is **not** currently a publicly distributed SaaS product, commercial service, subscription platform, or software offered to external customers. Nothing in this repository represents that the application qualifies for or has received production API approval on TikTok or any other platform.

## Repository Structure

```text
maxkybas-ai-studio/
├── index.html             # Private personal desktop tool overview & verified capabilities
├── privacy-policy.html    # Verified local data processing, OAuth, token protection & external calls
├── terms-of-service.html  # Personal, non-commercial use terms & third-party platform disclaimers
├── contact.html           # Operator contact placeholders & documentation links
├── assets/
│   ├── styles.css         # Responsive, self-contained stylesheet (no external CDNs)
│   └── main.js            # Minimal vanilla JS for mobile navigation & legal TOC
└── README.md              # Documentation & GitHub Pages deployment instructions
```

### Website Properties
- Pure static HTML, CSS, and vanilla JavaScript (GitHub Pages compatible; no build step, backend, or database).
- No cookies, analytics scripts, external font CDNs, or account login functionality on the website itself.
- HTTPS-compatible relative links throughout.
- Contains no secrets, API keys, OAuth tokens, or private desktop application source code.

---

## Publication Details & Internal Notes

Confirmed public details:
- **Developer / Operator:** `Alex Santo`
- **Official Contact Email:** `imalexsanto30@gmail.com` (sole public contact channel; no postal address is published)
- **Effective Date (Legal Pages):** `December 29, 2026`
- **Email Inquiry Retention:** 12 months from receipt (deleted afterward unless required to resolve an ongoing inquiry or comply with legal obligations)
- **Reference Jurisdiction:** Republic of Panama (without prejudice to mandatory legal provisions and non-waivable rights)

### Ongoing Operational & Legal Notes (Internal)

- **Technical Audit vs. Professional Legal Review:** These pages have been checked for technical accuracy against the desktop codebase, link integrity, and responsive rendering, **not** validated by a licensed attorney. If you need formal legal certainty—for example regarding applicability of Panamanian Law 81 of 2019 (Personal Data Protection) or international requirements if the project scope changes—consult qualified legal counsel.
- **Active OAuth Scopes:** Ensure that the OAuth scopes active in each connected platform developer portal match the descriptions in `privacy-policy.html`.
- **Desktop Renderer Webfonts:** If the Electron desktop application's `index.html` later removes its external Google Fonts stylesheet links (`fonts.googleapis.com` / `fonts.gstatic.com`), update Section 6 of `privacy-policy.html` accordingly.

---

## Preview Locally

You can preview the website locally on Windows before pushing:

1. Open `index.html` directly in a browser, **or**
2. Run a local static server inside this repository directory:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080/` and verify `index.html`, `privacy-policy.html`, `terms-of-service.html`, and `contact.html` at desktop and mobile viewport widths.

---

## GitHub Pages Deployment Instructions

Nothing is committed, pushed, or published automatically. When you have resolved the placeholders above and are ready to publish:

### 1. Stage and Commit Locally

```powershell
cd C:\Users\Hp\Downloads\maxkybas-ai-studio
git status
git add index.html privacy-policy.html terms-of-service.html contact.html assets/styles.css assets/main.js README.md
git commit -m "Update MaxkyBas AI Studio website for private personal desktop tool"
```

### 2. Push to GitHub

```powershell
git push origin main
```

### 3. Enable GitHub Pages

1. Open `https://github.com/imalexsanto30-ship-it/maxkybas-ai-studio`.
2. Go to **Settings** &rarr; **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select branch `main` and folder `/ (root)`, and click **Save**.
4. Wait 1–3 minutes for deployment and ensure **Enforce HTTPS** is enabled.

### 4. Expected GitHub Pages URLs

- **Home:** `https://imalexsanto30-ship-it.github.io/maxkybas-ai-studio/`
- **Privacy Policy:** `https://imalexsanto30-ship-it.github.io/maxkybas-ai-studio/privacy-policy.html`
- **Terms of Service:** `https://imalexsanto30-ship-it.github.io/maxkybas-ai-studio/terms-of-service.html`
- **Contact:** `https://imalexsanto30-ship-it.github.io/maxkybas-ai-studio/contact.html`
