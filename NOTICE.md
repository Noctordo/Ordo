# Third-party notices

This repository distributes generated ruleset data. The notices below are the attribution required by the upstream sources that contribute to published artifacts, and by the build-time clients used to produce them.

## Upstream rule data

### v2fly/domain-list-community

- Source: <https://github.com/v2fly/domain-list-community>
- Licence: MIT
- Attribution required: the copyright notice and permission notice must be retained in copies or substantial portions of the data.
- Licence text: [`licenses/v2fly-domain-list-community-MIT.txt`](licenses/v2fly-domain-list-community-MIT.txt)

No other upstream rule source is currently admitted. When a source is added, its licence text is added under `licenses/` and its attribution is added here in the same publication that first derives artifacts from it.

## Build-time clients (not distributed)

The following client binaries are used to compile and validate artifacts. They are **not** included in this repository or in any published artifact.

| Client | Version | Licence |
| --- | --- | --- |
| Mihomo | v1.19.16 | GPL-3.0-or-later |
| sing-box | v1.13.0 | GPL-3.0-or-later |

Obtain these programs from their upstream projects under their own licences.

## Engine licence

The engine that generates these rulesets is licensed Apache-2.0. That licence does not apply to the ruleset data. Artifact licensing follows the upstream sources recorded above and in `manifest.json`.
