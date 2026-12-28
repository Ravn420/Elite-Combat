# License Decision — Elite Combat

**Decision status:** Owner decision required  
**Scope:** Repository-level licensing only  
**Prepared:** 2026-12-28

This document presents licensing options without choosing one for the owner. It is not legal advice.

## Repository status

The audited repository contains no `LICENSE`, `COPYING`, or explicit source-license grant.

The visible project is a public GitHub repository, but public visibility does not by itself grant permission to copy, modify, redistribute, sublicense, or commercially exploit the original code or assets.

`AGENTS.md` identifies the project as “Elite Combat (StarCombat Clone)” and attributes it to Jay Ayres. The HTML title is `StarCombat Clone`, while the repository and README use `Elite Combat`.

Ownership, contributor assignments, third-party materials, generated content, and asset provenance were not fully established by the repository audit.

## Option A — All rights reserved

Under an all-rights-reserved posture, the owner grants no general reuse license for the original repository contents.

### Advantages

- Preserves maximum control over copying, modification, redistribution, and commercial use.
- Avoids granting broad permissions before ownership and asset provenance are checked.
- Is a conservative interim position while the owner decides whether to open-source the project.

### Tradeoffs

- Others generally cannot legally build upon, redistribute, package, or contribute modified versions without permission.
- Contributors and users receive less clarity about permitted reuse.
- It may reduce forks, community fixes, integrations, and adoption.
- It does not resolve third-party licenses or cure unauthorized use of material owned by someone else.

The ready-to-commit default text appears below. Confirm the copyright holder, year, and intended restrictions before committing it.

## Option B — MIT License

The MIT License grants broad permission to use, copy, modify, merge, publish, distribute, sublicense, and sell copies, subject to preserving the copyright and license notice and accepting the license disclaimer.

### Advantages

- Short, familiar, and permissive.
- Encourages forks, integrations, modifications, and commercial reuse.
- Low administrative burden for downstream users.

### Tradeoffs and prerequisites

- Others may commercially use and redistribute the project, including versions the owner does not control.
- MIT does not control trademarks, names, logos, artwork, likenesses, music, fonts, or other rights outside the copyright grant.
- The owner should confirm contributors and inbound permissions before licensing the repository.
- Third-party components with different license terms must remain under their own licenses.
- MIT is not suitable if the intended policy prohibits commercial use, redistribution, or derivatives.

## IP-similarity and provenance note

The repository contains similarity signals that require owner review before either license is committed:

- `AGENTS.md` uses “StarCombat Clone.”
- The HTML title is `StarCombat Clone`.
- The project presents a space-combat GUI, hangar/upgrades flow, selectable ships, and a hero-ship presentation.
- The owner specifically identified a similarity concern involving the StarCombat name, GUI, and ship.

The repository audit does not establish copying, infringement, authorization, trademark confusion, or independent creation. It also does not establish whether “StarCombat” is a registered or unregistered mark, whether permission exists, or whether any GUI, ship, artwork, or code was derived from another work.

Before selecting MIT, and preferably before commercial promotion:

1. Confirm the intended product name.
2. Remove or change stale “StarCombat Clone” references if that is not the intended branding.
3. Inventory the provenance of the name, GUI, ship design, artwork, code, sounds, fonts, and generated content.
4. Identify upstream projects, commissioned work, contractors, contributors, and generative-tool terms.
5. Confirm that the branding does not imply affiliation or endorsement.
6. Obtain qualified IP counsel if the similarity is material or commercialization is planned.

A software license cannot grant rights the owner does not possess. Choosing all rights reserved does not cure unauthorized use of another party’s material.

## Recommendation without selecting for the owner

If the owner is not ready to grant broad reuse rights, use the all-rights-reserved text as the conservative interim repository default.

If the owner deliberately wants broad reuse and the ownership/provenance review supports that grant, use MIT for material the owner is authorized to license and retain separate third-party notices.

This document does not choose between those options.

## Decision record

- Selected option: `[All rights reserved / MIT License]`
- Copyright holder or entity: `[Confirm]`
- Copyright year or range: `[Confirm]`
- Contributors and assignments: `[Confirm]`
- Third-party code/assets/fonts reviewed: `[Yes / No — details]`
- StarCombat name/GUI/ship provenance reviewed: `[Yes / No — details]`
- Intended product name: `[Confirm]`
- Trademark/branding decision: `[Confirm]`
- Owner approval/date: `[Confirm]`

## Default implementation

Until the owner decides otherwise, the proposed conservative `LICENSE` text is:

