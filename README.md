# Chosen Man Studio

The standalone website for Chosen Man Studio, an independent web design and development practice.

## Driver Driver

The [Android app page](https://chosenman.studio/driver-driver/) uses the official app mark and Space Grotesk from the app repository. Its font license is in `driver-driver/OFL.txt`. The four screenshots share the homepage assets. When releasing a new version, update the direct APK link, version, metadata and screenshots in `driver-driver/index.html`. Check the tag and filename against GitHub Releases, refresh `share.png` from the page preview at 1200 × 630, and update the sitemap.

## Brand assets

The live site uses the compact gold rose in the header, footer, browser icons, and structured metadata. The full emblem, light and dark horizontal lockups, one-color marks, and social-sharing card are published in `assets/brand` and mirrored in the sibling `Chosen-Man-Studio-Logo` working folder.

## Local preview

Open `index.html` in a browser. The page has no build step and uses only Google Fonts and Lucide icons as external assets.

## Publishing

The repository is structured for static hosting, including GitHub Pages.

## Interactive features

- The Dales panorama in `assets/dales.webp` is original generated artwork. The compass changes the weather. The X on the collaboration map opens the biscuit tin. Both are optional, with reduced motion support.
- Selected work uses website captures from romeoscontracting.com and the four screenshots from Driver Driver v0.9.2. The device frames are CSS. Each preview has a zoomable gallery and links to the live project and the corresponding contact option.
- For a portfolio refresh, update the initial image, the respective `data-image` paths, any displayed version, and the JSON-LD image. Check each tab and the full-size viewer, including zoom and keyboard controls.

- The project selector introduces websites, apps, and IT/security consulting. Its contact link carries the selected service into the project brief.
- The brief opens a `mailto:` draft addressed to `hello@chosenman.studio`. The visitor must review and send it in their email app. Copy brief and a direct email link are also available. There is no submission backend, and the site does not store brief contents.
- Project notes and common questions use native disclosure elements. Core content and the direct email link remain usable without JavaScript.
- English, Spanish, and Yorkshire copy live in the inline `translations` object. Only the language preference is stored locally.
- Mobile navigation supports Escape and closes after choosing a section. Focus indicators and reduced-motion preferences are respected.
- The hidden field-note video loads only after activation and unloads when closed.

Before publishing, check all three languages at desktop and narrow phone widths, the project-to-brief handoff, email draft and copy fallback, disclosures, keyboard navigation, and the no-JavaScript contact fallback. Keep the sitemap modification date aligned with meaningful page changes.
