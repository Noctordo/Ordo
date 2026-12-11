# Ordo — agent instructions

## Purpose

This repository holds **generated network rulesets and consumer metadata only**. It is a distribution repository, not an implementation.

Permitted content:

- generated ruleset artifacts;
- the publication manifest, channel pointer and checksums;
- licence, attribution and provenance files;
- consumer documentation;
- the work-package contract and index documents for the Ordo programme.

Forbidden content:

- source code of any kind, in any language;
- a compiler, encoder, generator, build script or test harness;
- engine configuration, fixtures, build logs, acceptance records or internal evidence;
- native client executables, archives or binaries;
- credentials, tokens, private keys, local configuration or private absolute paths.

If a change would add any forbidden item, stop and report it instead.

## Automation boundary

Exactly one automation may write to this repository: **the publication workflow defined by work package OFF-06 in `Noctordo/Officina`**. It is the sole writer.

- **Source repository and branch:** `Noctordo/Officina`, `main` only. Pull requests and `dev` never publish.
- **Credential:** an Ordo-scoped Chartularius (`chartularius[bot]`) installation token with the least privilege needed to write `Noctordo/Ordo` contents. No personal credential, no organization-wide token, no fallback.
- **Write scope:** only paths admitted by the publication allowlist defined by OFF-04. The allowlist is the boundary; `.gitignore` is not a security boundary.
- **Behaviour:** generation runs unprivileged before any credential is used; publication is serialised and rejects stale candidates; unchanged output produces no commit; a failed generation preserves the previous artifact set; no force-push.

Nothing else may write here. Human changes are limited to consumer documentation and metadata, through a pull request to `main`. **No workflow runs in this repository and none may be added.**

## Working here as an agent

- Do not add source code, tooling, fixtures, evidence or binaries.
- Do not fabricate an inventory, a category or an artifact path. The inventory is generated from `manifest.json`; a path that the pipeline does not produce must not be documented.
- Do not claim compatibility that is not listed in [README.md](README.md).
- Do not add an upstream source without recording its licence and the attribution it requires.
- Keep the documentation truthful about what exists: distinguish present files from paths reserved by the publication layout.
