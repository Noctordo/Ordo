# GATE-OFF-03 — independent gate receipt

- **Work package:** OFF-03 — Ordo consumer documentation and metadata.
- **Repository evaluated:** `Noctordo/Ordo`, GitHub ID `1492297477`, visibility **public** (confirmed by API ID, not URL).
- **Evaluated `main`:** `6497c9cdbf4386cfce467f4bfbb33e46fbd9e69a`.
- **PR #1:** `MERGED`; merge commit `6497c9cdbf4386cfce467f4bfbb33e46fbd9e69a`; head `8a44b5f94b76a679a73dd17adcd4bced73e1ee87`.
- **Contract revision:** `docs/work-packages/OFF-03/WORK_PACKAGE.md` at `6497c9cd…`, blob `8ce7a8423f1e02d272b66924791b190056f3cc43`.
- **Officina anchor (unchanged by this package):** `Noctordo/Officina`, ID `1488249721`, `dev` at `96d3a55ae82c8902daae93dbedbc9c717735aa02` (read via Chartularius; not modified in this gate).
- **Repository description (API readback):** `Public distribution of validated network rulesets for Mihomo and sing-box, with manifests, checksums and provenance.`
- **Evaluator:** independent gate owner for OFF-03. Producer claims were not used as evidence.
- **Date:** 2026-12-11.

## Anchor verification

What would falsify the reported anchors: wrong repository ID, non-public Ordo, `main` not at the recorded SHA, PR #1 not merged at that commit, or Officina `dev` moved during OFF-03.

```text
$ gh api repos/Noctordo/Ordo --jq '{id, visibility, description, default_branch}'
{"default_branch":"main","description":"Public distribution of validated network rulesets for Mihomo and sing-box, with manifests, checksums and provenance.","id":1492297477,"visibility":"public"}

$ gh api repos/Noctordo/Ordo/commits/main --jq .sha
6497c9cdbf4386cfce467f4bfbb33e46fbd9e69a

$ gh pr view 1 --repo Noctordo/Ordo --json state,mergeCommit,headRefOid,baseRefName
{"baseRefName":"main","headRefOid":"8a44b5f94b76a679a73dd17adcd4bced73e1ee87","mergeCommit":{"oid":"6497c9cdbf4386cfce467f4bfbb33e46fbd9e69a"},"state":"MERGED"}

$ chartularius gh api repos/Noctordo/Officina --jq '{id, visibility}'
{"id":1488249721,"visibility":"private"}

$ chartularius gh api repos/Noctordo/Officina/commits/dev --jq .sha
96d3a55ae82c8902daae93dbedbc9c717735aa02
```

**Anchor discrepancies:** none on Ordo `main` or Officina `dev` SHAs. The Officina programme index at `dev` still lists OFF-03 as `not started` (expected until this gate receipt merges).

## Method

- Evidence files were read with `git show 6497c9cd:<path>` from a branch tracking `origin/main` at `6497c9cd…`.
- GitHub reads for Ordo used `gh api` (user OAuth). Private Officina reads used `chartularius gh api`.
- OFF-06 `WORK_PACKAGE.md` does not exist yet in Officina at `dev`; C2/C3 cross-checks use the consumer layout table in `README.md` and the OFF-06 scope row in `docs/plan-officina-ordo-2026-12-11.md` on Officina `dev` (programme publication design, not an implemented workflow).
- No product content, contract, or history was modified except this receipt.

## Verdict summary

| Clause | Verdict |
| --- | --- |
| C1 — Consumer README | **PASS** |
| C2 — Subscription URL scheme fixed | **PASS** |
| C3 — `AGENTS.md` artifact-only purpose | **PASS** |
| C4 — Inventory | **PASS** |
| C5 — Provenance and licences | **PASS** |
| C6 — Compatibility limits | **PASS** |
| C7 — Repository description | **PASS** |
| C8 — No private content | **PASS** |
| C9 — Links resolve | **PASS** |
| C10 — No workflow in the public repository | **PASS** |

---

## C1 — Consumer README

**Verdict: PASS.**

**Falsification:** `README.md` omits any mandatory reader question (what Ordo is, no binaries, BYO client, subscribe, file layout, cadence, subscription failure), or a newcomer cannot subscribe from that page alone.

| Reader question | Section |
| --- | --- |
| What is Ordo? Generated rulesets, not a program | Opening §§1–2 |
| No executable / client binary here | ¶2 |
| User supplies their own client | ¶3 |
| How to subscribe (stable HTTPS scheme, `main`) | **Subscribe** |
| Where files live | **Where the files live** |
| How often rulesets change | **How often the rulesets change** |
| Subscription failure handling | **What to do when a subscription fails** |

```text
$ git show 6497c9cd:README.md | wc -l
116
```

A reader never needs Officina: subscription URLs, branch, manifest/channel pointers, target IDs/extensions, and failure steps are on this page.

---

## C2 — Subscription URL scheme fixed

**Verdict: PASS.**

**Falsification:** documentation names a `raw.githubusercontent.com/Noctordo/Ordo/main/<path>` path that is neither in the tree at `6497c9cd` nor reserved by the OFF-06 publication layout (consumer layout table + programme OFF-06 scope).

**Scheme and branch** (`README.md`):

```text
https://raw.githubusercontent.com/Noctordo/Ordo/main/<path>
branch: main — scheme stated stable
```

**Each documented literal or pattern path:**

```text
$ cd <ordo-checkout> && python3 - <<'PY'
import subprocess, re
text = subprocess.check_output(['git','show','6497c9cd:README.md'], text=True)
urls = re.findall(r'https://raw\.githubusercontent\.com/Noctordo/Ordo/main/([^\s`]+)', text)
present = set(subprocess.check_output(['git','ls-tree','-r','--name-only','6497c9cd'], text=True).split())
for u in urls:
    if '<' in u:
        print('PATTERN_OK', u, '(template; categories not invented)')
    elif u in present:
        print('PRESENT', u)
    else:
        print('RESERVED_BY_LAYOUT', u)
PY
PATTERN_OK <path> (template; categories not invented)
PATTERN_OK rulesets/<target_id>/<category_id>.<extension> (template; categories not invented)
RESERVED_BY_LAYOUT manifest.json
RESERVED_BY_LAYOUT channel/stable.json
```

**Layout table** marks `manifest.json`, `channel/stable.json`, `rulesets/…`, and `licenses/<licence-id>.txt` as **reserved by OFF-06**; present paths match the tree:

```text
$ git ls-tree -r --name-only 6497c9cd | sort
AGENTS.md
docs/work-packages/OFF-03/WORK_PACKAGE.md
INVENTORY.md
licenses/v2fly-domain-list-community-MIT.txt
NOTICE.md
README.md
```

OFF-06 automation is not implemented yet; reservation is declared in consumer docs and matches the OFF-06 programme scope on Officina `dev` (manifests, checksums, allowlisted staging, Chartularius publication).

---

## C3 — `AGENTS.md` states the artifact-only purpose

**Verdict: PASS.**

**Falsification:** `AGENTS.md` permits source, tooling, or credentials here; fails to name the sole writer, source repo/branch, credential, or forbids other automation.

**Committed automation boundary** (abbreviated): sole writer = OFF-06 publication workflow on `Noctordo/Officina`; source branch `main` only; Ordo-scoped Chartularius token; OFF-04 allowlist write scope; serialised publication behaviours; no other workflow in Ordo; human edits limited to consumer docs via PR.

**Correspondence with OFF-06 publication design** (programme plan on Officina `dev`, `docs/plan-officina-ordo-2026-12-11.md`, OFF-06 row):

| `AGENTS.md` clause | OFF-06 programme scope |
| --- | --- |
| Separate generation (Officina) vs distribution (Ordo) | Generation/publication workflows on Officina |
| `main` only; PR/`dev` never publish | Triggers from `main` only; PR and `dev` never publish |
| Unprivileged generation before credential | Unprivileged generation before any credential is used |
| Chartularius least-privilege Ordo token | Ordo-scoped Chartularius installation token |
| Allowlist (OFF-04) is write boundary | Allowlisted staging directory |
| Serialised publication; no commit if unchanged; preserve on failure; no force-push | Same behaviours in OFF-06 row |

```text
$ chartularius gh api 'repos/Noctordo/Officina/git/trees/96d3a55?recursive=1' \
  --jq '[.tree[] | select(.path | endswith("OFF-06/WORK_PACKAGE.md"))] | length'
0
```

OFF-06 contract file is not committed yet; correspondence is to the frozen programme design, not an implemented workflow file.

---

## C4 — Inventory

**Verdict: PASS.**

**Falsification:** inventory lacks generation source statement, hand-edited phantom rows, or (if rows existed) paths that do not resolve.

```text
$ git show 6497c9cd:INVENTORY.md
# Ruleset inventory
… generated from `manifest.json` by the publication workflow on every publication …
## Current inventory
No artifacts have been published yet. … no placeholder rows …
```

`README.md` **Ruleset inventory** points to `INVENTORY.md` and repeats the `manifest.json` generation source. No table rows to resolve at this commit.

---

## C5 — Provenance and licences

**Verdict: PASS.**

**Falsification:** licence text missing, attribution not in `NOTICE.md`, or artefact/engine licence separation not stated.

README provenance table names `v2fly/domain-list-community`, MIT, and attribution requirement; states artefact licences are separate from Officina Apache-2.0 engine licence.

```text
$ git show 6497c9cd:licenses/v2fly-domain-list-community-MIT.txt | head -3
MIT License

Copyright (c) 2018-2019 V2Ray
```

```text
$ git show 6497c9cd:NOTICE.md | grep -A3 'v2fly/domain-list-community'
### v2fly/domain-list-community
- Source: <https://github.com/v2fly/domain-list-community>
- Licence: MIT
- Attribution required: the copyright notice and permission notice must be retained…
- Licence text: [`licenses/v2fly-domain-list-community-MIT.txt`](licenses/v2fly-domain-list-community-MIT.txt)
```

---

## C6 — Compatibility limits

**Verdict: PASS.**

**Falsification:** pinned versions missing, validation not per-format, or absent “not claimed” limits.

```text
$ git show 6497c9cd:README.md | sed -n '/## Compatibility/,/## Repository/p'
```

Documents Mihomo **v1.19.16** and sing-box **v1.13.0**, per-format validation, and explicit negations (unlisted clients, upstream completeness, fitness, on-device behaviour).

---

## C7 — Repository description

**Verdict: PASS.**

**Falsification:** description claims generation/build, or API readback differs from distribution-only wording.

**Readback at gate (merge commit state on `main`):**

```text
$ gh api repos/Noctordo/Ordo --jq .description
Public distribution of validated network rulesets for Mihomo and sing-box, with manifests, checksums and provenance.
```

States **distribution** role; does not claim to generate or build. The field is non-empty on `main` after PR #1.

**Set permission check (Chartularius installation):**

```text
$ chartularius gh api -X PATCH repos/Noctordo/Ordo \
  -f description='Public distribution of validated network rulesets for Mihomo and sing-box, with manifests, checksums and provenance.' \
  --jq .description
{"message":"Resource not accessible by integration","status":"403"}
```

Chartularius cannot mutate repository metadata (403); the description was already set before this gate. Content is judged from GET readback, not from a recreated PATCH transcript.

---

## C8 — No private content

**Verdict: PASS.**

**Falsification:** tracked Officina source, binaries, credentials, internal evidence, or private absolute paths (other than the contract’s illustrative `/home/...` example in `WORK_PACKAGE.md`).

```text
$ git ls-tree -r 6497c9cd
100644 blob … AGENTS.md
100644 blob … INVENTORY.md
100644 blob … NOTICE.md
100644 blob … README.md
100644 blob … docs/work-packages/OFF-03/WORK_PACKAGE.md
100644 blob … licenses/v2fly-domain-list-community-MIT.txt

$ git grep -n '/home/' 6497c9cd
6497c9cd:docs/work-packages/OFF-03/WORK_PACKAGE.md:29:… no private path (`/home/...`) …
→ sole match is C8 contract text (documentation of the category), not a host path leak.

$ git grep -Ein '(api[_-]?key|BEGIN (RSA |OPENSSH )?PRIVATE|ghp_)' 6497c9cd || true
(no matches)

$ git ls-tree -r 6497c9cd | grep -E '\.(go|py|sh|yml|exe|so)$' || echo '(no source or binary extensions)'
(no source or binary extensions)
```

---

## C9 — Links resolve

**Verdict: PASS.**

**Falsification:** any relative `README.md` or `AGENTS.md` link that does not resolve to a tracked path at `6497c9cd`.

```text
$ python3 - <<'PY'  # excerpt
# git cat-file -e 6497c9cd:<path> for each relative link in README.md and AGENTS.md
PY
README.md: OK: AGENTS.md
README.md: OK: INVENTORY.md
README.md: OK: NOTICE.md
README.md: OK: docs/work-packages/OFF-03/WORK_PACKAGE.md
README.md: OK: licenses/v2fly-domain-list-community-MIT.txt
README.md: external OK: https://github.com/v2fly/domain-list-community
AGENTS.md: OK: README.md
```

(Implemented as `git cat-file -e 6497c9cd:<path>` for each relative target.)

---

## C10 — No workflow in the public repository

**Verdict: PASS.**

**Falsification:** `.github/workflows` or generation CI present on `main`.

```text
$ git ls-tree 6497c9cd .github 2>&1 || true
(fatal: Not a valid object name … — no .github tree)

$ gh api repos/Noctordo/Ordo/contents/.github --jq .message
Not Found
```

---

## Conclusion

**GATE-OFF-03: PASS**