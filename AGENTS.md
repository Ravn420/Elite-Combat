# AGENTS.md — Elite Combat (StarCombat Clone)

Instructions for external AI agents (Devin, Manus, Grok, CrewAI, Venice,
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
- Agents without GitHub write access (Manus, Grok, Venice): return a
  patch or changed sections to Jay/Muse, who commits them on an
  agent branch and opens the PR. Do not ask for or accept a GitHub
  token, SSH key, or password in a task brief.
- Devin: work through the Devin GitHub integration if connected;
  branch + PR, same rules as everyone else.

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
