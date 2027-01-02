# Aerofly Mods by Yanis

Public website for independent Aerofly FS Global modifications. FleetFX v2 (Lite, Performance and Detail) is the featured visual mod and successor to the standalone A330 Realism visual editions. A330 Realism v1.1 and archived v1.0 remain available as separate static TME files on GitHub Pages.

## Maintenance

This is a dependency-free static website. GitHub Pages serves the root of the public website repository; the ChatGPT Sites development checkout stores the same files in `dist/`.

- `catalog.js`: the public mod catalog, including artwork, gallery captions, downloads, release versions and compatibility notes.
- `index.html`: shared page structure.
- `main.js`: catalog rendering, release selection, gallery, and mod detail URLs.
- `styles.css`: responsive styles, Google Sans typography and visual identity.
- `assets/`: real screenshots and the SkyX International crest supplied from Drive, resized for web delivery.

## Publish an update

1. Ensure every download link is public and the version is approved for release. Store each version in its own release folder; use relative URL paths and `direct: true` for download links. Never embed binary mod data in JavaScript, preload TME files, or fetch them during page initialization. The catalog contains metadata only; native download links request the selected file on click. Only the selected release's cards are rendered, and gallery thumbnails use lazy loading.
2. In `catalog.js`, insert the new release at the start of the corresponding mod's `releases` array. The first release is the latest; older entries remain selectable. A deep link can use `?mod=a330-realism&version=1.0`.
3. To add another mod, copy the existing catalog object, set a unique `id`, name, aircraft, simulator, category, format, description, hero, gallery, releases and FAQ, then add its assets. Only one entry should have `featured: true`.
4. Serve the website locally (e.g. `python3 -m http.server 8080` from the directory containing index.html) and check the new entry, gallery, version selector and all download links before committing.
5. Commit to main; GitHub Pages automatically deploys the updated website.

Do not place private or unreleased mod files in the website repo unless the owner explicitly approves public-repository staging before the website launch. Public staging is not an embargo or access-control mechanism. Screenshots and SkyX branding remain their respective owners' material; the site is an independent community project, not affiliated with IPACS, Airbus or the airlines shown.

## Release directory convention

`mods/<category>/<aircraft-or-mod-id>/v<version>/` contains only the public release files, checksums and release notes. For example, `mods/realism-mods/A330/v1.1/`. Keep catalog download URLs relative to the site root and use native on-demand download links. Never preload release binaries.

## Mod licensing

Public mod contributions are covered by [AMY-CML v1.0](mods/LICENSE.md) unless expressly stated otherwise. Include a copy of the license in every release folder and link to it from the download area. Website and research-lab code are outside this license. Do not assume third-party assets are licensed by Yanis.

## Community navigation

The header includes a highlighted Donate link to the existing optional Stripe donation section and a Discord link to https://discord.gg/jvDP88bn5x. Both remain visible on narrow screens; Discord opens in a new tab.

## Download thank-you

Native same-origin `download` links initiate downloads without navigating away or fetching binaries during page initialization. A non-modal, dismissible thank-you appears after the first ordinary download click per tab session (sessionStorage, with an in-page fallback). It offers an optional link to the existing donation section, never blocks downloads, and auto-dismisses after 18 seconds unless hovered or focused. The notification acknowledges initiation, not successful completion, which browsers do not expose for native downloads.

## FleetFX v2 release

Scheduled for January 1, 2027 at 11:00 CET (10:00 UTC). The site displays the FleetFX preview before launch, with edition download buttons disabled and resource links hidden until the release time. The files are already staged in this public repository; this is a UI gate, not access control. The three original FleetFX-09 binaries were renamed for public distribution without changing bytes. The release includes the full changelog, license and checksums. See [FleetFX v2](mods/realism-mods/FleetFX/v2/README.md). The GitHub release workflow runs at the release time (with retry slots) or when the launch marker is committed, and verifies hashes before publishing the formal release. GitHub Pages publishes the preview from main; the website automatically enables the links according to the UTC timestamp.

## FleetFX v2.1 — 2 January 2027

The latest Android-focused release removes exterior lighting overrides, optimizes visual effects across the fleet and introduces independent N1 contrail thresholds. The original v2 remains available via the version selector. See [v2.1 downloads and changelog](mods/realism-mods/FleetFX/v2.1/README.md). Offline validation passed; device compatibility remains subject to testing.
