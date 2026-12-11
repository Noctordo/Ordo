# REV-OFF-03 — Independent review of GATE-OFF-03

| Field | Value |
| --- | --- |
| Reviewer | Independent REV-OFF-03 worker (`orca_session_id:4410b841-4773-4706-9796-407840a17e68`); did not produce OFF-03 and did not run GATE-OFF-03 |
| Work package merge evaluated | `6497c9cdbf4386cfce467f4bfbb33e46fbd9e69a` on `main` (PR [#1](https://github.com/Noctordo/Ordo/pull/1)) |
| Gate receipt under review | `docs/work-packages/OFF-03/GATE-OFF-03.md`, merged as `49e6ccf4d4a749a188d01b7133fb0a2e18397285` (PR [#2](https://github.com/Noctordo/Ordo/pull/2)); gate evaluated product state at `6497c9cd…` |
| Contract | `docs/work-packages/OFF-03/WORK_PACKAGE.md` |
| Programme publication design | `docs/plan-officina-ordo-2026-12-11.md` on Officina `dev` (OFF-06 row; no `OFF-06/WORK_PACKAGE.md` committed yet) |
| Gate verdict under review | `GATE-OFF-03: PASS` on C1–C10 |
| Date | 2026-12-11 |

## Verdict

**REV-OFF-03: NO_BLOCKING_FINDINGS**

---

## Method

I re-derived the load-bearing checks from the public repository at the OFF-03
merge commit and from live GitHub reads. Repositories were resolved by numeric
ID where the API permits (`GET /repositories/1492297477` and
`GET /repositories/1488249721` via Chartularius). I treated the gate receipt and
producer narrative as claims to be tested, not as evidence. Product files were
read with `git show 6497c9cd:<path>`; the gate receipt was read at
`49e6ccf…`. The only write in this review is this receipt.

### Load-bearing reproduction (task-mandated)

| Check | Clause | Reproduced? |
| --- | --- | --- |
| Repository description readback | C7 | Yes |
| Each documented subscription path present or reserved | C2 | Yes |
| Inventory generation-source traceability | C4 | Yes |
| Licence and attribution claims vs files | C5 | Yes |
| Private-content scan | C8 | Yes |

### Additional independent checks

| Check | Clause | Reproduced? |
| --- | --- | --- |
| Relative links in `README.md` and `AGENTS.md` | C9 | Yes |
| No `.github/` workflow tree | C10 | Yes |
| Officina `dev` unchanged | scope | Yes |
| PR #1 merge scope (Ordo only) | scope | Yes |

### What I did not re-test

| Item | Reason |
| --- | --- |
| Subjective C1 walk-through (“never saw Officina”) | I mapped mandatory reader questions to README sections analytically; I did not usability-test with an unprepared human. |
| Full C3 clause table vs OFF-06 programme row | I spot-checked `AGENTS.md` automation boundary against the OFF-06 scope line in `docs/plan-officina-ordo-2026-12-11.md` on Officina `dev`; I did not reproduce the gate’s full correspondence table line by line. |
| C6 pinned client versions against upstream releases | I read the committed **Compatibility and limits** section at `6497c9cd`; I did not fetch Mihomo/sing-box release pages to corroborate version numbers. |
| OFF-04 allowlist byte-level cross-check | OFF-04 is not started; C2 reservation cross-check uses the consumer layout table plus the programme OFF-06 design, matching the gate’s disclosed method. |
| Live HTTPS fetch of subscription URLs | No artifacts exist yet; README states 404 until first publication. |

---

## Per-clause assessment

| Clause | Gate evidence | Independent check | Result |
| --- | --- | --- | --- |
| **C1** Consumer README | Section map; 116 lines | All mandatory topics present at `6497c9cd` (what Ordo is, no binaries, BYO client, subscribe, layout, cadence, failure handling). See **Subscribability** below. | **PASS** |
| **C2** URL scheme fixed | URL/path script; layout table | Re-ran URL extraction: templates OK; `manifest.json` and `channel/stable.json` **RESERVED_BY_LAYOUT**; present paths match tree. Layout table matches tree at `6497c9cd`. | **PASS** |
| **C3** `AGENTS.md` | Automation boundary; OFF-06 correspondence table | Committed boundary names sole writer OFF-06, Officina `main`, Chartularius, allowlist, serialised publication, no Ordo workflows. Aligns with programme OFF-06 row on Officina `dev`. | **PASS** |
| **C4** Inventory | `INVENTORY.md` text | States generation from `manifest.json` on every publication; empty inventory with no phantom rows. | **PASS** |
| **C5** Provenance/licences | Licence file + `NOTICE.md` | MIT file present; `NOTICE.md` attribution matches README provenance table; artefact vs engine licence separation stated. | **PASS** |
| **C6** Compatibility limits | README excerpt | Mihomo v1.19.16 and sing-box v1.13.0 pinned; per-format validation; explicit “not claimed” list present. | **PASS** |
| **C7** Repository description | `gh api` readback; Chartularius PATCH 403 | `GET /repositories/1492297477` → description distribution-only wording; Chartularius PATCH still 403 (integration cannot mutate metadata). | **PASS** |
| **C8** No private content | Tree + greps | Six tracked paths only at `6497c9cd`; sole `/home/` hit is C8 contract text; no credential patterns; no source/binary extensions. | **PASS** |
| **C9** Links resolve | `git cat-file -e` per link | All relative links in `README.md` and `AGENTS.md` resolve at `6497c9cd`. | **PASS** |
| **C10** No workflow | No `.github` tree | `git ls-tree 6497c9cd .github` invalid; GitHub contents API 404. | **PASS** |

---

## Subscribability (README as a stranger)

A reader with a supported client and no Officina knowledge can learn from
`README.md` alone: the stable `raw.githubusercontent.com/Noctordo/Ordo/main/`
scheme, the `main` branch, target IDs (`mihomo`, `sing-box`), extensions,
manifest/channel pointers, publication cadence semantics, and subscription-failure
steps. Category-specific ruleset URLs are intentionally deferred until the
manifest defines categories, which matches C2’s anti-invention rule.

Operational subscription to real ruleset bytes is not possible yet: reserved
paths return 404 until OFF-06 publishes. The README states this explicitly and
points to `INVENTORY.md` for the future inventory. That gap is expected at this
work-package stage (generation/publication are OFF-05/OFF-06 non-goals), not a
documentation contradiction.

**Document consistency:** `README.md`, `INVENTORY.md`, `AGENTS.md`, and
`NOTICE.md` agree on inventory generation from `manifest.json`, licence file
paths, build-time client versions, and reserved vs present paths. No conflicting
extensions or path patterns were found.

---

## Publication layout commitment (OFF-06)

Documented reserved paths are `manifest.json`, `channel/stable.json`,
`rulesets/<target_id>/<category_id>.<extension>`, and
`licenses/<licence-id>.txt`, plus regeneration of `INVENTORY.md`. Checksums and
provenance live in `manifest.json` fields rather than a separate documented path,
which matches the programme OFF-06 scope (“manifests, checksums, … allowlisted
staging”) without inventing a checksum file the pipeline has not yet been
contracted to emit separately. No documented path was found that is neither
present at `6497c9cd` nor marked reserved with a consistent OFF-06 design.

---

## Scope

- **OFF-03 merge (`6497c9cd`):** six files under consumer docs/metadata only
  (`AGENTS.md`, `INVENTORY.md`, `NOTICE.md`, `README.md`, contract,
  one licence text). No `src/`, workflows, or binaries.
- **Gate merge (`49e6ccf…`):** adds `docs/work-packages/OFF-03/GATE-OFF-03.md`
  only (`git diff 6497c9cd..49e6ccf` confirms).
- **Officina `dev`:** `96d3a55ae82c8902daae93dbedbc9c717735aa02` via Chartularius
  (unchanged from gate anchor).
- **Ordo repository:** ID `1492297477`, visibility `public`; `main` now at gate
  merge `49e6ccf…`.

---

## Gate method

`GATE-OFF-03.md` states an explicit falsifier per clause and attaches commands
or readbacks for the load-bearing checks. It does not treat producer claims as
evidence. Minor presentation gaps (for example C9’s abbreviated Python comment
instead of full script in the receipt) were covered by my independent link check.
I found no clause where the gate verdict rested only on restated producer text
without a reproducible check.

---

## Findings

| # | Severity | Finding | Evidence | Disposition |
| --- | --- | --- | --- | --- |
| **F1** | non-blocking | **Operational subscription awaits publication.** Ruleset URLs 404 until OFF-06 runs; C1’s “subscribe from this page alone” is satisfied as documentation completeness, not live bytes. | README **Subscribe** and **Ruleset inventory** sections at `6497c9cd`. | Expected per OFF-03 non-goals; not a clause failure. |
| **F2** | observation | **Numeric ID endpoint shape.** `gh api repos/1492297477` returns 404; `gh api /repositories/1492297477` succeeds. The gate used `repos/Noctordo/Ordo`, which also succeeds and returns `id: 1492297477`. | Commands run during this review. | Use `/repositories/{id}` or owner/name; gate anchor still valid. |

No **blocking** findings. Load-bearing gate evidence for C2, C4, C5, C7, and C8
reproduced at the OFF-03 merge commit. C7 Chartularius PATCH 403 reproduced; description
judged from GET readback as the contract requires.

---

## Evidence notes

**C7 — description readback**

```text
$ gh api /repositories/1492297477 --jq '{id, visibility, description}'
{"description":"Public distribution of validated network rulesets for Mihomo and sing-box, with manifests, checksums and provenance.","id":1492297477,"visibility":"public"}

$ chartularius gh api -X PATCH repos/Noctordo/Ordo -f description='…' --jq .description
{"message":"Resource not accessible by integration","status":"403"}
```

**C2 — documented raw URLs at `6497c9cd`**

```text
PATTERN_OK <path> (template)
PATTERN_OK rulesets/<target_id>/<category_id>.<extension> (template)
RESERVED_BY_LAYOUT manifest.json
RESERVED_BY_LAYOUT channel/stable.json
```

**C8 — tracked tree at `6497c9cd`**

```text
AGENTS.md, INVENTORY.md, NOTICE.md, README.md,
docs/work-packages/OFF-03/WORK_PACKAGE.md,
licenses/v2fly-domain-list-community-MIT.txt
```

**Anchors**

```text
$ gh pr view 1 --repo Noctordo/Ordo --json state,mergeCommit
MERGED → 6497c9cdbf4386cfce467f4bfbb33e46fbd9e69a

$ chartularius gh api repos/Noctordo/Officina/commits/dev --jq .sha
96d3a55ae82c8902daae93dbedbc9c717735aa02
```

---

## Conclusion

**REV-OFF-03: NO_BLOCKING_FINDINGS**

The gate’s PASS verdict on C1–C10 stands. This review does not endorse live
ruleset subscription before publication; it confirms the public repository’s
consumer documentation and metadata satisfy OFF-03 at `6497c9cd…` without
blocking contradictions or undisclosed private content.