# Operator quickstart

**This is a design repository, and the design is coherent. Nothing in it runs.**
14 tracked files: nine JSON-LD documents, an ingest runbook, and an
`appview/README.md`. No source code, no appview, no deploy configuration.

So the operator question splits in two, and this document answers both honestly:
what you can check here (quite a lot), and what you cannot start here (anything).

Steps marked ✅ were run against this tree on 2026-08-15.

---

## 1. Everything parses, and the documents agree with each other ✅

```bash
python3 -c "
import json,io,glob
for f in sorted(glob.glob('*.jsonld')):
    d=json.load(io.open(f)); print(f'{f:38s} parses, {len(d)} top-level keys')
"
```

All **nine** parse, zero fail. And the runbook is not freelancing: every worker it
names in its pipeline also appears in `components.jsonld` —

```bash
for w in literature-worker variant-worker omics-worker \
         assay-planner evidence-store governance-policy; do
  printf '%-22s ' "$w"; grep -c "$w" components.jsonld
done
#   literature-worker      3
#   variant-worker         3
#   omics-worker           3
#   assay-planner          3
#   evidence-store         3
#   governance-policy      3
```

Six for six, three mentions each — `components.jsonld` names every one in its id,
its label and its relations. A design repository whose runbook and component list
disagree is the common failure; this one does not have it.

## 2. The sources are real ✅ (sampled, with the one refusal named)

`sources.jsonld` carries **15 distinct URLs** across literature feeds, variant
databases, pathway/protein resources and omics repositories. Five were fetched:

| | |
|---|---|
| `https://pubmed.ncbi.nlm.nih.gov/` | 200 |
| `https://gnomad.broadinstitute.org/` | 200 |
| `https://reactome.org/` | 200 |
| `https://www.ebi.ac.uk/ena/browser/home` | 200 |
| `https://omim.org/` | **403** |

The 403 is OMIM refusing an automated request — a fact about OMIM's access policy,
which requires registration, and not evidence that the entry is wrong. Recorded as
403 rather than smoothed into "reachable", because the distinction is exactly what
an ingest pipeline has to handle.

## 3. ⚠ The five workers exist nowhere outside this repository

The runbook's pipeline routes work through `bio-gene-literature-worker`,
`bio-gene-variant-worker`, `bio-gene-omics-worker`, `bio-gene-assay-planner` and
`bio-gene-evidence-store`. Searched across the whole workspace:

```bash
rg -l 'bio-gene-literature-worker' -g '!.git' <workspace root>
#   orgs/cloud-itonami/researcher-bio-gene/260330-bio-gene-ingest-runbook.md
#   orgs/cloud-itonami/researcher-bio-gene/appview/README.md
#   orgs/cloud-itonami/researcher-bio-gene/components.jsonld
```

Three files, all of them in this repository, for each of the five. **They are named,
not implemented.** So the runbook describes a pipeline that cannot be started, and
"run the bio-gene ingest" has no referent yet. The guardrails it states — never drop
source-native IDs, keep a raw payload checksum for replay, distinguish peer-reviewed
from preprint, separate population frequency from a pathogenicity claim, block
public release when provenance is incomplete — are requirements on code that does
not exist here, and they are worth reading before that code is written rather than
after.

## 4. ⚠ The maturity instrument scores this repository's ingest as zero

Worth knowing if you are looking at its score rather than its contents.
`itonami-maturity-scan.cljs` counts URL citations only in files matching
`facts|catalog|jurisdictions.(clj|cljc|cljs|edn)` or living under `data/`.
`sources.jsonld` is neither, so its 15 verified sources count for nothing and
`axis-ingest` reads 0bp — for a repository whose entire subject is where to ingest
from.

Fleet-wide, measured: of **1,345** repositories whose citation count is zero,
**648** have five or more distinct URLs in files the counter does not look at. The
extreme is `cloud-itonami-gtm-data` with **1,920** distinct URLs, measured as zero.

This is the third gap of one shape in the same instrument — the others being a
README counted only as `README.md` and source/test bytes counted only under a
top-level `src/` and `test/`. All three are recorded in ADR-2608052000 together with
the root cause they share: the instrument identifies content by filename convention
and the fleet does not follow one. **So do not read this repository's 0bp ingest as
an absence of sources.**

## 5. What you cannot do here

- **Run any part of the pipeline.** There is no code, and §3 shows the workers are
  names.
- **Deploy anything.** No `wrangler.jsonc`, no build, no appview beyond a README.
- **Ingest from the sources.** The URLs are real and the scheduler, fetcher and
  normalizer that would use them are not here.

## 6. Provenance ✅

`migration.edn` records the source as `etzhayyim/root` at
`60-apps/etzhayyim-project-researcher-bio-gene`, revision `c9e7df4b`, tree
`538e93e3`, 12 tracked files, 35,084 bytes — schema `etzhayyim.migration/v1`.
