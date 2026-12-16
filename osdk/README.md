<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-researcher-bio-gene — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-researcher-bio-gene-v1`
- **Display Name**: BioGene Research Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bioGeneResearchOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bioGeneResearchOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BioGeneCapability` (PK: `entityId`) — Represents a genomic analysis capability that can be enabled or disabled for research workflows.
- `DataIngestionRun` (PK: `entityId`) — Tracks a single execution of the bio-gene data ingestion pipeline including status, duration, and result metrics.
- `GeneAnnotation` (PK: `entityId`) — Stores annotation metadata for individual genes including confidence scores, functional descriptions, and reference links.
- `GenomeSequenceRecord` (PK: `entityId`) — Represents a registered genome sequence with metadata about the source, length, and assembly quality.
- `ResearchActor` (PK: `entityId`) — Represents a human or automated agent participating in bio-gene research activities.
- `ResearchExperiment` (PK: `entityId`) — Tracks a genomic research experiment through its lifecycle from planning to completion.
