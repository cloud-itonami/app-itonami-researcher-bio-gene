export const REPO_FULL_NAME = "cloud-itonami/app-itonami-researcher-bio-gene" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-researcher-bio-gene-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.biogeneresearchpipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResearcherBioGene" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bio-Gene Research Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing genomic data ingestion, gene annotation, and research artifact lifecycle within the Itonami bio-gene research platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bio-gene-research-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GenomeSequenceRecord": "entityId",
  "GeneAnnotation": "entityId",
  "ResearchExperiment": "entityId",
  "DataIngestionRun": "entityId",
  "ResearchActor": "entityId",
  "BioGeneCapability": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-genome-sequence": {
    "objectType": "GenomeSequenceRecord",
    "primaryKey": "entityId"
  },
  "update-gene-annotation-confidence": {
    "objectType": "GeneAnnotation",
    "primaryKey": "entityId"
  },
  "transition-experiment-status": {
    "objectType": "ResearchExperiment",
    "primaryKey": "entityId"
  },
  "log-ingestion-run-result": {
    "objectType": "DataIngestionRun",
    "primaryKey": "entityId"
  },
  "deactivate-research-actor": {
    "objectType": "ResearchActor",
    "primaryKey": "entityId"
  },
  "enable-bio-gene-capability": {
    "objectType": "BioGeneCapability",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
