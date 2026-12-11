# Ordo

**Generated network rulesets. Not a program.**

Ordo publishes ready-to-consume network rulesets for supported proxy clients. This repository is a distribution point: it holds the generated ruleset files, the manifest that describes them, and the consumer documentation you are reading. It holds no executable, no compiler, no client binary and no engine source.

You supply the client. Ordo does not ship, bundle, modify or redistribute Mihomo, sing-box or any other client.

## Subscribe

The stable subscription base is:

```text
https://raw.githubusercontent.com/Noctordo/Ordo/main/<path>
```

The branch that backs every subscription is **`main`**. The scheme is stable: a path that appears in the layout below keeps its meaning across publications, so a client can keep the same URL. Each publication is a commit; if you need byte-identical reproducibility, pin a commit SHA instead of `main`.

Point your client at one ruleset URL:

```text
https://raw.githubusercontent.com/Noctordo/Ordo/main/rulesets/<target_id>/<category_id>.<extension>
```

Machine-readable clients can read the current release manifest and the stable channel pointer:

```text
https://raw.githubusercontent.com/Noctordo/Ordo/main/manifest.json
https://raw.githubusercontent.com/Noctordo/Ordo/main/channel/stable.json
```

The two paths above and the `rulesets/...` pattern are **reserved by the publication layout that work package OFF-06 will implement**. They are not present yet. No ruleset has been published at the time this page was written; until the first publication those URLs return 404. The inventory section below states exactly what will be published and how you can tell.

### Supported targets and formats

| `target_id` | Formats | Extension |
| --- | --- | --- |
| `mihomo` | MRS, classical YAML, classical text | `.mrs`, `.yaml`, `.txt` |
| `sing-box` | SRS, headless JSON | `.srs`, `.json` |

Category identifiers are defined by the publication manifest. They are deliberately not listed here until the first real publication, because inventing a category name that the pipeline does not produce would give you a URL that does not exist. The generated inventory lists the concrete paths.

## Where the files live

Every documented path is either present at the documentation merge commit or reserved by the OFF-06 publication layout. The table states which.

| Path | Status | Contents |
| --- | --- | --- |
| `README.md` | present | this page |
| `AGENTS.md` | present | repository purpose and automation boundary |
| `INVENTORY.md` | present, regenerated on publication | generated ruleset inventory |
| `NOTICE.md` | present | third-party attribution |
| `licenses/v2fly-domain-list-community-MIT.txt` | present | upstream licence text |
| `docs/work-packages/OFF-03/WORK_PACKAGE.md` | present | contract this documentation satisfies |
| `manifest.json` | reserved by OFF-06 | current release manifest, schema `ordo.manifest.v1` |
| `channel/stable.json` | reserved by OFF-06 | stable channel pointer |
| `rulesets/<target_id>/<category_id>.<extension>` | reserved by OFF-06 | one ruleset per target and category |
| `licenses/<licence-id>.txt` | reserved by OFF-06 | licence texts for upstream sources added later |

`manifest.json` describes the current cohort: release identity, channel generation, every artifact's path, format, wire version, SHA-256 and byte length, the upstream source references behind it, and the licence attributions that apply. `channel/stable.json` is a small pointer that repeats `release_id`, `generation`, `build_fingerprint` and `manifest_sha256`, so a client can detect a mixed or half-written set.

## How often the rulesets change

Rulesets are republished on each successful publication run. Runs are scheduled and can also be started manually, from the engine repository's `main` branch only. A publication advances the stable set only when the whole cohort succeeds: if any required category fails, the stable set does not advance and the previous artifact set stays in place. If the generated output is unchanged, no commit is made.

There is no fixed guarantee of an update interval. `manifest.json` records when the current set was produced (`created_at`) and which generation it is (`channel.generation`); read those fields rather than assuming a schedule.

## What to do when a subscription fails

1. Fetch `channel/stable.json` and `manifest.json`, and compare `release_id`, `generation`, `build_fingerprint` and `manifest_sha256`. If they disagree, a publication may be in progress; retry later. A failed or incomplete publication never replaces the previous set.
2. Check `cohort.complete` in `manifest.json`. If it is `false`, do not treat the set as current; keep the previous release you already have.
3. Verify each artifact's SHA-256 and byte length against its `artifact_entries` record before use.
4. If the failure persists, report it in this repository's issue tracker with the `release_id`, generation, path and SHA-256 you observed.
5. For reproducible deployments, pin a commit SHA instead of `main`.

## Ruleset inventory

The inventory lives in [INVENTORY.md](INVENTORY.md). It is **generated from `manifest.json` by the publication workflow on every publication** and committed with the artifacts. It is not edited by hand.

Because no ruleset has been published yet, the current inventory is empty. It contains no placeholder rows. Once artifacts exist, each row gives the artifact path, target format, category and the upstream sources it derives from, and every path in that table resolves in the same commit.

## Provenance and licences

| Upstream source | Licence | Attribution required | Status |
| --- | --- | --- | --- |
| [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community) | MIT | Retain the copyright notice and permission notice in copies or substantial portions | First source; wired by OFF-05 |

No other upstream source is wired in. A source is added only after its licence is recorded and its required attribution is carried in [NOTICE.md](NOTICE.md) and under `licenses/` in the same publication that first derives artifacts from it. Sources not listed here contribute to no published artifact, and no licence is claimed for them.

**Artifact licences are separate from the engine's source-code licence.** The engine that generates these rulesets (Officina) is licensed Apache-2.0; that licence does not apply to the ruleset data. Each artifact carries the obligations of its upstream sources, and `manifest.json` records those obligations per artifact and per cohort. The MIT text for the first source is carried verbatim in [licenses/v2fly-domain-list-community-MIT.txt](licenses/v2fly-domain-list-community-MIT.txt).

The client binaries used to compile and validate artifacts are not distributed here. Mihomo is GPL-3.0-or-later and sing-box is GPL-3.0-or-later; obtain them from their upstream projects under their own licences. They are build-time tools, not contents of this repository.

## Compatibility and limits

Artifacts are validated per target format. A successful compile is not by itself a compatibility claim.

| Target | Validated client version | Formats | Validation performed |
| --- | --- | --- | --- |
| Mihomo | v1.19.16 | MRS v1 (domain / ipcidr), classical text and YAML | Native parse and native matcher on Linux |
| sing-box | v1.13.0 | SRS wire v2, headless JSON source | Native matcher and schema validation on Linux |

What is **not** claimed:

- No guarantee for any client version or product not listed above. Stash, Surge, Loon, Shadowrocket, Quantumult X, Egern and other clients are not validated here.
- No guarantee that an upstream source is complete, current or correct. Ordo reproduces admitted source data; it does not certify its coverage.
- No fitness statement beyond format compatibility. The rulesets are data, not routing policy: rule order, actions, DNS modifiers and final routing live in your client configuration.
- No on-device or real-client behaviour claim. Validation is format-level, on Linux, against the pinned versions above.

## Repository documents

- [AGENTS.md](AGENTS.md) — what may and may not live here, and the one automation allowed to write.
- [INVENTORY.md](INVENTORY.md) — generated ruleset inventory.
- [NOTICE.md](NOTICE.md) — upstream attribution.
- [Work package OFF-03 contract](docs/work-packages/OFF-03/WORK_PACKAGE.md) — the contract this documentation satisfies.
