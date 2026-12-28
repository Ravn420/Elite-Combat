# AGENTS.md — Elite Combat (StarCombat Clone)

Instructions for external AI agents (Devin, Manus, Grok, NVIDIA NIM,
CrewAI, Venice,
or any other) working in this repository.

## What this is

A landscape, third-person space combat shooter tuned for the Samsung
Galaxy S25, by Jay Ayres. It ships as one self-contained
`index.html` (hangar/upgrades, multiple ships/weapons/zones, AI
battles, public online 10v10 PvP lobbies, Settings → Graphics).
Progress/settings persist in browser local storage.

**Base-version warning:** this repo can lag the live Space build.
Before starting, confirm with Jay which build is the base. Never
overwrite newer Space work with an older repo file, and never build
from a stale base.

## Access model

- This repo is public: any agent may read/clone it without credentials.
- Write access is PR-only. Never push to `main`, never force-push
  anything except your own task branch after a rebase.
- Agents without GitHub write access (Manus, Grok, NVIDIA NIM,
  Venice): return a patch or changed sections to Jay/Muse, who commits them on an
  agent branch and opens the PR. Do not ask for or accept a GitHub
  token, SSH key, or password in a task brief.
- Devin: work through the Devin GitHub integration if connected;
  branch + PR, same rules as everyone else.
- NVIDIA NIM (hosted model catalog, e.g. Nemotron): no repo, browsing,
  or file access. Jay/Muse feeds you the relevant sections in the
  brief; return analysis, a spec, or complete replacement code/a precise
  diff with enough context to apply unambiguously, and Muse applies it
  on an `agent/nim-<task>` branch and opens the PR. Default model is
  `nvidia/nemotron-3.5-lightning-30b-a3b`;
  `nvidia/nemotron-3-ultra-550b-a55b` is for hard reasoning. Short tasks
  use no-thinking mode; reasoning tasks need a generous token cap or
  thinking consumes the whole answer. Never ask for or accept an NVIDIA
  API key in a brief.

## Working in a single huge file

`index.html` is megabytes of embedded code/assets. Do not load or
return the whole file. Work section by section:

1. Locate the relevant section by searching for distinctive strings
   (function names, HUD ids, ship/weapon names).
2. Extract only the sections you need, edit them, and return a patch
   with enough surrounding context to apply unambiguously.
3. Keep edits surgical. Do not reformat, re-minify, or regenerate
   embedded asset data unless the task is exactly that.
4. If a `src/` split exists on your base branch, edit `src/` and run
   the documented build instead of touching the generated html.

## Hard rules

1. Branch from latest `main`: `agent/<agent>-<task>`, e.g.
   `agent/manus-hud-declutter`, `agent/devin-launch-fix`.
2. One task = one small branch = one PR. Announce the sections you
   will touch before starting.
3. Launch must reach battle on a real S25 in landscape. A black
   screen on Launch is the known top regression: any change near
   boot, graphics init, or the render loop must state how Launch
   was verified, and a desktop test browser passing is not proof.
4. Preserve local-storage save/settings keys. No save wipes.
5. Never commit secrets, credentials, or private data.
6. No campaign missions — Jay excluded them. PvP is public 10v10
   lobbies anyone online can join, not 1v1 room codes.

## Design direction (do not drift)

- Best graphics that run smoothly on a Galaxy S25, landscape,
  third-person. Jay's reference photo is the quality bar; the hero
  ship should look almost exactly like it (flat wingtips, not
  folded up). Ship redesigns need Jay's image approval first.
- Decluttered HUD: maximal scope, minimal screen density. Floating
  joystick with left throttle; controls must not overlap buttons.
- Every screen scrolls to the bottom, has a back button, and opens
  in landscape by default with correct positioning on S25.
- Homing/swarm/EMP missiles, 8 selectable ships, upgrade hangar,
  larger maps, procedural audio are established features — do not
  remove or tier them down without Jay's say-so.

## Verify before claiming done

- The game boots to hangar and Launch reaches battle/HUD.
- No console errors on boot; `node --check` clean on extracted JS.
- State plainly what you did not verify: real S25 frame rate, 4K
  look, multi-touch, and two-device PvP need Jay's phone.

## Release and Space synchronization

- Muse Space is the canonical source for the live project. The canonical Muse Space slug is `starcombat-clone`.
- Before changing the repository, determine whether the requested base is the live Space build or the repository snapshot.
- Never overwrite a newer Space build with an older repository file.
- A Space-to-repository release must export the current build, replace `index.html`, compute the exact SHA-256 and byte count, update `RELEASE.json`, and record the source commit after the export is committed.
- `RELEASE.json` is descriptive metadata, not proof of runtime behavior. Do not infer a release version from the in-game save-migration field.
- Keep release version, export timestamp, download URL, release notes, and device-test results `null` or `not_verified` until they are supplied or actually verified.
- The build ID is the exact `export.git_commit` in `RELEASE.json`, paired with `artifact.index_html_sha256`. A release is not synchronized until both identify the checked-in `index.html`.
- Do not claim that a repository commit is current merely because it passes static CI. Static CI does not prove browser boot, WebGL initialization, Launch-to-battle, S25 performance, multi-touch, or PvP interoperability.
- After a fresh Space export, run the repository checks and separately record browser and physical-device verification results.

## Network hardening

- Keep the approved external-origin list intentionally narrow. Current approved origins are `fonts.googleapis.com`, `fonts.gstatic.com`, `broker.emqx.io`, `broker.hivemq.com`, and `test.mosquitto.org`.
- Do not add a new CDN, analytics endpoint, telemetry service, remote script, image host, font host, or broker without updating the allowlist, documenting the reason, and reviewing its privacy and license implications.
- Load remote resources over HTTPS or secure WebSockets only. Do not add plaintext HTTP or `ws://` endpoints.
- Never commit API keys, access tokens, private keys, credentials, personal data, or broker secrets.
- Treat public MQTT brokers as untrusted third-party infrastructure. Do not publish passwords, private identifiers, sensitive payloads, or unnecessary player data.
- Keep lobby and pilot-name handling escaped and bounded. Do not interpolate network-provided text into HTML without sanitization.
- Preserve host-authoritative validation for gameplay state. Guests must not be treated as trusted authorities for damage, score, pickups, timers, or match outcomes.
- Treat WebRTC signaling and MQTT messages as attacker-controlled input. Validate message type, size, sender, lobby identity, and rate before acting on a message.
- Do not describe public-broker PvP as secure, private, guaranteed, or production-reliable. Document NAT, firewall, broker-outage, host-leave, and browser-policy limitations.
- Any future backend or relay must have an explicit origin, authentication, abuse-control, privacy, retention, and shutdown plan before being added to the build.
