# Aerofly Mods by Yanis

Public website for independent Aerofly FS Global modifications. The only currently public mod is A330 Realism v1.0 (Full, Interior and Visual editions). Downloads remain hosted on Google Drive.

## Maintenance

This is a dependency-free static website. GitHub Pages serves the root of the public website repository; the ChatGPT Sites development checkout stores the same files in `dist/`.

- `catalog.js`: the public mod catalog, including artwork, gallery captions, downloads, release versions and compatibility notes.
- `index.html`: shared page structure.
- `main.js`: catalog rendering, release selection, gallery, and mod detail URLs.
- `styles.css`: responsive styles, Google Sans typography and visual identity.
- `assets/`: real screenshots and the SkyX International crest supplied from Drive, resized for web delivery.

## Publish an update

1. Ensure every download link is public and the version is approved for release.
2. In `catalog.js`, insert the new release at the start of the corresponding mod's `releases` array. The first release is the latest; older entries remain selectable. A deep link can use `?mod=a330-realism&version=1.0`.
3. To add another mod, copy the existing catalog object, set a unique `id`, name, aircraft, simulator, category, format, description, hero, gallery, releases and FAQ, then add its assets. Only one entry should have `featured: true`.
4. Serve the website locally (e.g. `python3 -m http.server 8080` from the directory containing index.html) and check the new entry, gallery, version selector and all download links before committing.
5. Commit to main; GitHub Pages automatically deploys the updated website.

Do not place private or unreleased mod files in the website repo. Screenshots and SkyX branding remain their respective owners' material; the site is an independent community project, not affiliated with IPACS, Airbus or the airlines shown.
