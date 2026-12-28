# Third-Party Notices

This file records third-party software, fonts, and provenance items identified while auditing Elite Combat at commit `ab3b163`.

It is not a substitute for the complete upstream license text. Items that could not be verified from the repository are explicitly marked **UNVERIFIED**.

## Three.js r186

- Component: Three.js revision r186
- Use: Bundled WebGL renderer, scene graph, geometries, materials, and related runtime code in `index.html`
- License: MIT
- Source: <https://threejs.org/>

The embedded bundle identifies Three.js r186 and includes MIT license information for the bundled Three.js files. Preserve the complete upstream MIT notice when extracting, redistributing, or separately packaging the runtime.

The MIT License permits use, copying, modification, merging, publication, distribution, sublicensing, and sale, subject to preserving the copyright and permission notice. The software is provided without warranty.

## Google Fonts: Orbitron and Rajdhani

- Components: Orbitron and Rajdhani font families
- Use: UI headings, labels, HUD elements, and controls
- Loading URL:

  ```text
  https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;600;700&display=swap
  ```

- License: SIL Open Font License 1.1, subject to the applicable upstream font files and notices
- Sources:
  - <https://fonts.google.com/>
  - <https://openfontlicense.org/>

The repository requests the fonts from Google Fonts and does not vendor the font files. If the fonts are later vendored, include the exact font files and corresponding OFL notices, including any applicable Reserved Font Names requirements.

## SGSR2 / Qualcomm adaptation

- Requested attribution: SGSR2 / Qualcomm, BSD 3-Clause adaptation
- Status: **UNVERIFIED — provenance and implementation evidence required**

No SGSR2, Qualcomm, Snapdragon Game Super Resolution, BSD-3-Clause notice, source file, binary, source URL, or copyright line was verified in the audited repository tree.

The HTML contains Galaxy S25/Adreno 830 tuning references. Hardware tuning alone does not prove that SGSR2 code or an SGSR2 adaptation is distributed.

Before release, either:

1. record the exact SGSR2/Qualcomm component, version, source URL, copyright holder, adapted files or sections, and the complete correct BSD 3-Clause notice; or
2. remove this entry if no SGSR2/Qualcomm material is included.

Do not claim SGSR2 is present solely because the renderer is tuned for Qualcomm hardware.

## Embedded and procedural assets

The audited repository contains no separate asset directory or complete asset manifest. Ships, zones, props, textures, shaders, particles, and procedural audio appear to be embedded or generated from the single `index.html`.

Asset provenance remains **UNVERIFIED**.

For every non-original model, texture, sound, shader, code excerpt, font, or generated asset, record:

- creator or source;
- source URL and version/revision;
- license and required attribution;
- modifications;
- embedded section, identifier, or file path;
- any restrictions on commercial use, redistribution, or derivative works.

No third-party asset license beyond the identified Three.js and Google Fonts material is confirmed by this repository snapshot.

## Original Elite Combat material

There is no repository `LICENSE` file or explicit license grant for the original Elite Combat code, UI, game design, procedural content, branding, or embedded assets.

These notices do not license original Elite Combat material. Until the owner publishes terms, treat that material as all rights reserved.

## Audit scope

This notice covers the public repository `Ravn420/Elite-Combat` at commit `ab3b163`, whose tracked tree contained:

- `AGENTS.md`
- `README.md`
- `index.html`

It does not certify the contents of a later repository commit, the live Muse Space build, remote CDN responses, public broker services, or untracked/private source assets.

Canonical Muse Space slug: `starcombat-clone`.

Canonical Muse Space URL: unverified; insert the confirmed URL when available.
