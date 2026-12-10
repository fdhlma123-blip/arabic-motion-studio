# License and third-party audit

## Repository policy
The repository's own license will be declared separately after the owner confirms the intended project license. Until then, do not imply that all repository contents are covered by a single license.

## Third-party intake checklist
For every engine, library, icon set, font, sound, image, template, or copied code:
- Record canonical upstream URL, exact version/commit, retrieval date, and local path.
- Inspect the actual LICENSE file and relevant license headers.
- Review bundled assets, fonts, examples, and transitive dependencies independently.
- Record required attribution, notices, trademark limitations, redistribution rules, and modification obligations.
- Preserve required license and notice files.
- Reject or isolate unclear, incompatible, or unverified assets pending review.

## Candidate audit — 2026-12-10

| Component | Candidate version | Declared license | Evidence | Status |
|---|---:|---|---|---|
| HyperFrames repository/CLI | npm latest 0.10.29 at audit time | Apache-2.0 | Upstream LICENSE and npm package metadata | Candidate; full dependency audit pending |
| HyperFrames engine | 0.10.29 source package manifest; npm CLI package includes renderer integration | Apache-2.0 repository license | Upstream repository LICENSE and engine package manifest | Candidate; verify installed package tree |
| Mort1d motion-graphics-skills | Skill metadata v1.4.1 | MIT | Upstream LICENSE | Reference only; not copied |
| Mort1d bundled Montserrat / JetBrains Mono | Bundled font files | SIL OFL 1.1 per upstream notice | Upstream skill LICENSE references OFL.txt | Not adopted; no Arabic coverage claim |
| Motion Canvas core / 2D | 3.17.2 source package manifests | MIT | Upstream LICENSE and package manifests | Not adopted |
| Motion Canvas FFmpeg exporter | 3.17.2 | GPLv3 | packages/ffmpeg/package.json | Not adopted; separate copyleft review required |
| Manim Community | Current source | MIT | Upstream LICENSE and documentation | Optional specialist only |
| Remotion | Current source | Remotion License (proprietary/source-available) | Upstream LICENSE.md and terms | Not adopted |

## HyperFrames audit caveats
- Apache-2.0 applies to the HyperFrames project; it does not automatically relicense every transitive dependency.
- The CLI package manifest lists runtime dependencies including Puppeteer-related packages, Hono, fontkit, esbuild, and others. Their complete resolved license set must be audited from the exact lockfile/SBOM before redistribution.
- Do not use the optional cloud, sharing, publishing, or paid-provider paths in the default workflow.
- Do not load GSAP from a CDN. If any animation dependency is introduced, inspect its exact license and resolved version first.
- FFmpeg is supplied by the runner OS for the initial POC. Record its build configuration and codec support; codec patent obligations are separate from the software license.
- Fonts, icons, sound, and visual assets require their own independent license records.

| Noto Naskh Arabic | Fontsource package 5.3.0; CI fetches pinned WOFF2 files | SIL OFL-1.1 | Google Fonts metadata and package license; license copied to assets/fonts | Adopted for Arabic POC; no font binary committed yet |

## Phase 1 status
No third-party runtime code or creative assets have been vendored. No upstream license compatibility claim is made for an unreviewed dependency.

## Audit ledger
For each adopted dependency record: name, exact version/commit, upstream URL, license identifier and evidence, included paths, notices, transitive assets, review decision, and reviewer/date.
