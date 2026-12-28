# Elite Combat

Elite Combat is a landscape, third-person space-combat game packaged as a single self-contained `index.html`.

> **Canonical source warning:** The live Muse Space project is canonical, with slug `starcombat-clone`. This GitHub repository may lag the current Space build. A fresh Space export is expected to replace `index.html`; do not treat this repository snapshot as the newest build unless `RELEASE.json` confirms synchronization.

- Canonical source: Muse Space slug `starcombat-clone`
- Repository snapshot audited here: `main` at `ab3b163`
- Entrypoint: `index.html`
- Three.js: r186
- Current snapshot status: stale pending the next Space export

## Run locally

This repository is a static browser build. It has no package manager, server-side backend, or checked-in build pipeline.

```sh
git clone https://github.com/Ravn420/Elite-Combat.git
cd Elite-Combat
python3 -m http.server 8000
```

Open <http://localhost:8000/> in a current browser.

Using an HTTP server is the supported local test path. Opening the file directly with `file://` may work for some local-only behavior but does not represent the normal deployment environment. Orbitron and Rajdhani are requested from Google Fonts when network access is available; system-font fallbacks are defined.

On mobile, use landscape orientation. The game provides a landscape stage and attempts fullscreen/orientation locking where the browser permits it.

## Game focus

The current design target is a landscape, third-person space-combat experience, with particular layout and renderer tuning for the Samsung Galaxy S25.

The repository build contains or documents:

- Hangar, ship selection, upgrades, loadouts, career progression, and reset-progress controls.
- Eight selectable ships.
- Multiple primary weapons and homing, swarm, and EMP-style missile options.
- Multiple battle zones, AI opponents, pickups, radar, score/timer HUD, damage indicators, pause controls, and photo mode.
- Procedural battle audio and mobile touch controls.
- Public online 10v10 PvP lobbies.
- Settings → Graphics presets, adaptive/dynamic resolution, FPS display, safe launch, HDR/AA/shadow/effects controls, and lower-cost graphics paths.
- Browser-local persistence for progression, settings, selections, pilot information, presets, statistics, and race-ghost data.

There is no documented campaign-mission system in the intended design. The Mission area contains mode, zone, difficulty, match, graphics, New Game+, and reset controls.

## Controls

Desktop controls shown by the current build include:

- `WASD` — steer
- `Space` — fire
- `F` — missiles
- `Q` — flares
- `V` — ability
- `X` — wing order
- `B` — mine
- `R` — tractor
- `T` — subsystem
- `E` — roll
- `G` — change missile type

Touch play uses the on-screen floating joystick/throttle and action buttons. The layout is intended for landscape play.

## Public PvP architecture and caveats

PvP is designed around public lobbies and a host-authoritative match model, not private 1v1 room codes.

- Lobby discovery and WebRTC signaling use anonymous MQTT-over-WebSocket connections.
- The current build includes fallback public brokers at EMQX, HiveMQ, and test.mosquitto.org.
- Guests connect to the host in a WebRTC peer-to-peer star topology.
- The host simulates authoritative match state, including players, AI entities, projectiles, damage, pickups, score, and timer.
- Guests predict their own ship and interpolate replicated state.
- There is no account system, game-owned backend, or host migration. If the host leaves, the match may end.
- Lobby names and pilot names are public. Do not enter private, identifying, or sensitive information.
- Carrier NAT, restrictive firewalls, unavailable WebRTC, browser policy, broker outages, or incompatible networks can prevent a direct connection.
- Public brokers are third-party infrastructure outside this repository’s control. Their availability, privacy practices, retention, and acceptable-use policies may change.

The repository audit did not verify two-device play or a full 10v10 match. Network code present in the HTML is not a production-reliability guarantee.

## Saves and localStorage

Progress and settings use browser localStorage under the existing key:

```text
starcombat-clone:v1:progress
```

Preserve this key and its migration behavior. Do not rename or remove it without an explicit migration plan.

Browser storage can be blocked, cleared, partitioned, or evicted. In those cases, the game may fall back to in-session progress until the page closes. The in-game Reset Progress control intentionally clears progression and restores the starting state.

## Graphics tiers

The current UI and renderer describe the following approximate tiers:

| Tier | Intended behavior |
| --- | --- |
| 4K Ultra HD / UHD | 4096-wide sky/planet textures, denser detail, supersampling, and adaptive resolution targeting a smooth 60 FPS floor where possible. This is not native 4K output on an S25 panel. |
| Ultra+ / Ultra | High-quality textures, shadows, and effects with native-oriented resolution and an attempted 90–120 FPS target where the device/browser can sustain it. |
| Balanced | Reduced texture, shadow, resolution, and effects load for a compromise between image quality and frame pacing. |
| Saver | Lower render scale and reduced or disabled expensive effects for weaker or thermally constrained devices. |

These are implementation targets, not measured device certifications.

## Device verification status

The source contains explicit Galaxy S25 and Adreno 830 tuning references, landscape layout logic, and third-person camera logic. The following remain **unverified** for this repository snapshot:

- Physical Galaxy S25 boot to hangar.
- Physical Galaxy S25 Launch-to-battle.
- Sustained frame rate, thermals, battery impact, and memory behavior.
- 4K/UHD visual quality and the claimed adaptive 60 FPS floor.
- 90–120 FPS behavior in Ultra+ / Ultra.
- Multi-touch, gyro/motion sensors, safe-area handling, and portrait fallback on physical hardware.
- Two-device WebRTC PvP, carrier-NAT traversal, and a full 10v10 match.
- Compatibility across specific Samsung Internet, Chrome, and Android WebView versions.
- Console-error-free operation in a real device/browser session.

Do not turn tuning comments or UI labels into certification claims. Add dated device/browser results to `RELEASE.json` when these tests are actually performed.

## Dependencies and provenance

The single HTML file bundles or embeds the game runtime and visible game content. The repository does not contain a complete asset manifest or provenance ledger.

Known or claimed third-party material is documented in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md):

- Three.js r186 under the MIT License.
- Orbitron and Rajdhani from Google Fonts under the SIL Open Font License 1.1.
- SGSR2/Qualcomm BSD-3 adaptation: currently unverified in this repository and requiring provenance evidence before being claimed as included.

## License status

This repository snapshot contains no `LICENSE` file or explicit license grant for the original Elite Combat source and content.

Until the owner makes and documents a licensing decision, treat original code, UI, game content, embedded assets, branding, and artwork as all rights reserved. Public visibility on GitHub is not an MIT or other open-source license.

`THIRD_PARTY_NOTICES.md` applies only to identified third-party material and does not license the original Elite Combat material.

`LICENSE-DECISION.md` presents the owner’s options without selecting one on the owner’s behalf. The proposed default `LICENSE` text is deliberately conservative and must be reviewed before committing.

## Development notes

`index.html` is a very large self-contained build. Preserve existing storage keys, migration behavior, PvP paths, graphics paths, and device-layout behavior. Static CI checks syntax and repository invariants; passing CI does not prove browser, WebGL, physical-device, performance, or multiplayer behavior.

Always confirm whether Muse Space or the repository is the intended base before making changes.
