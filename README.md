# Chosen Man Studio

[Chosen Man Studio](https://chosenman.studio/) is an independent web design, app development and IT and security consulting studio based in Westminster, Maryland. GitHub Pages publishes the root of `main` to the domain in `CNAME`. There is no application build step.

## Preview

Serve the repository root on localhost with `python3 -m http.server 8080 --bind 127.0.0.1` and open [the homepage](http://127.0.0.1:8080/). Serving from the root keeps the app page and its absolute URLs working.

## Homepage

The markup, styles, JavaScript and English, Spanish and Yorkshire translations live in `index.html`. Static English markup, service descriptions, project links and direct email work without JavaScript. Only the language preference is written to local storage.

- The compass cycles through the three illustrated Yorkshire Dales scenes. The map’s X opens the biscuit tin. The field note loads a YouTube embed only when opened and removes it when closed.
- Each project uses a small WebP preview. The project viewer loads full screenshots on demand. The first two screens per project also form the short, captioned showreel. Its play button starts paused for visitors who prefer reduced motion.
- **Try a design** shows three sample homepages. The optional photo uses a temporary browser object URL. Replacing or removing the photo releases that URL. The photo, filename and file contents stay out of the inquiry, storage and network requests.
- Visitors can explicitly add a style or project reference to a note. Changing to an unrelated service clears the reference while keeping their typed message.
- The contact form prepares a draft for `hello@chosenman.studio`. The visitor reviews and sends it in their mail app. A copy option, manual selection fallback and direct email link are available. There is no form backend.

## Portfolio and brand

The public projects are [Romeo’s Contracting](https://romeoscontracting.com/), [Driver Driver](https://chosenman.studio/driver-driver/), [Toybox Arcade](https://pocket-arcade-puzzle-club.badcompanyjbb.chatgpt.site/) and [Website Studio](https://website-studio-jbb.badcompanyjbb.chatgpt.site/). The screenshots in `assets/work/` come from the actual sites or published app guide. Device settings, the Dales scenery and the example photos in `assets/concepts/` use generated artwork.

For a portfolio refresh, update the small stage preview, gallery `data-image` paths, translated text and JSON-LD. Check the device alignment, the second-screen hover, all gallery controls and links. Keep the displayed showreel duration consistent with the number of frames and `stepDuration`.

The gold Yorkshire rose, lockups and sharing assets live in `assets/brand/` and the sibling brand folder. The homepage uses local Inter, Newsreader and JetBrains Mono files with licenses in `assets/fonts/`. The inline Lucide subset includes its own initializer. See `assets/lucide-LICENSE.txt` for notices.

## Driver Driver

The [Android app page](https://chosenman.studio/driver-driver/) uses the official app mark and Space Grotesk. Its font license is in `driver-driver/OFL.txt`. The five screens shared with the studio gallery come from [the v0.9.3 guide](https://github.com/chosen-man/driver-driver/tree/v0.9.3/docs/screenshots/guide). The 1200 × 630 `share.png` shows Simple mode without a release number.

Both pages use `driver-driver/release.js` to check the latest public GitHub release without credentials or a referrer. The download target, version label and structured metadata follow the same release. To ship an update, publish the signed `Driver-Driver-vX.Y.Z.apk` on the matching `vX.Y.Z` GitHub release and mark it latest. A draft, prerelease, missing or empty APK, mismatched URL or unavailable API leaves a link to the [latest release](https://github.com/chosen-man/driver-driver/releases/latest). This fallback also works without JavaScript.

## Before publishing

1. Check the homepage in all three languages from 320 px through large desktop widths, with keyboard, touch, reduced motion and JavaScript disabled.
2. Play through the reel, try zoom and swipe in each gallery, then add and remove a project reference. Check a valid and invalid photo, switching styles and returning to the sample images.
3. Check that form values survive a language switch. Inspect a test draft locally without sending it and check clipboard denial. Verify the direct email fallback.
4. Check the app gallery, guide and latest release fallback. Use a release fixture for repeated tests to avoid rate limiting the public GitHub API.
5. Validate both HTML files, confirm the sitemap dates and run `git diff --check`. After Pages finishes building, compare the public HTML and assets with the commit and repeat the critical journeys on the live domain.
