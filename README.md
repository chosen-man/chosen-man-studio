# Chosen Man Studio

The standalone website for Chosen Man Studio, an independent web design and development practice.

## Driver Driver

The [Android app page](https://chosenman.studio/driver-driver/) uses the official app mark and Space Grotesk from the app repository. Its font license is in `driver-driver/OFL.txt`. The four screenshots share the homepage assets. The homepage, its screenshot viewer and the app page use `driver-driver/release.js` to resolve the [latest stable GitHub release](https://github.com/chosen-man/driver-driver/releases/latest). The version label, download target and structured metadata follow the same release.

To ship an update, publish the signed `Driver-Driver-vX.Y.Z.apk` on the matching `vX.Y.Z` GitHub release and mark it latest. No website edit is needed. A draft, prerelease, missing or empty APK, mismatched URL or unavailable API leaves a link to GitHub's latest release page. That link works with JavaScript disabled too. The app and website use the same tag and filename checks.

When the interface changes, refresh the screenshots and the 1200 × 630 `share.png` page preview, then update the sitemap.

## Brand assets

The live site uses the compact gold rose in the header, footer, browser icons, and structured metadata. The full emblem, light and dark horizontal lockups, one-color marks, and social-sharing card are published in `assets/brand` and mirrored in the sibling `Chosen-Man-Studio-Logo` working folder.

## Local preview

Open `index.html` in a browser. The page has no build step and uses Google Fonts and Lucide icons. The browser makes a public release check against api.github.com on page load and when returning to a tab after a minute. It sends no credentials or referrer.

## Publishing

The repository is structured for static hosting, including GitHub Pages.

## Interactive features

- The Dales panorama in `assets/dales.webp` is original generated artwork. The compass changes the weather. The X on the collaboration map opens the biscuit tin. Both are optional, with reduced motion support.
- Selected work uses website captures from romeoscontracting.com and the four screenshots from Driver Driver v0.9.2. The device frames are CSS. Each preview has a zoomable gallery and links to the live project and the corresponding contact option.
- For a portfolio refresh, update the initial image, the respective `data-image` paths and the JSON-LD image. Check each tab and the full-size viewer, including zoom and keyboard controls.

- The project selector introduces websites, apps, and IT/security consulting. Its contact link carries the selected service into the project brief.
- The brief opens a `mailto:` draft addressed to `hello@chosenman.studio`. The visitor must review and send it in their email app. Copy brief and a direct email link are also available. There is no submission backend, and the site does not store brief contents.
- Project notes and common questions use native disclosure elements. Core content and the direct email link remain usable without JavaScript.
- English, Spanish, and Yorkshire copy live in the inline `translations` object. Only the language preference is stored locally.
- Mobile navigation supports Escape and closes after choosing a section. Focus indicators and reduced-motion preferences are respected.
- The hidden field-note video loads only after activation and unloads when closed.

Before publishing, check all three languages at desktop and narrow phone widths, the project-to-brief handoff, email draft and copy fallback, disclosures, keyboard navigation, and the no-JavaScript contact fallback. Keep the sitemap modification date aligned with meaningful page changes.
