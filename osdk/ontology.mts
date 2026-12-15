import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-researcher-bio-gene under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGenomeSequenceRecord = defineObject({
  apiName: "GenomeSequenceRecord",
  displayName: "Genome Sequence Record",
  pluralDisplayName: "Genome Sequence Records",
  description: "A raw or normalized genomic sequence ingested from an external source into the research pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepository: str(),
    sequenceLength: int(),
    ingestionTimestamp: ts(),
    normalized: bool(),
    organismTaxonomyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneAnnotation = defineObject({
  apiName: "GeneAnnotation",
  displayName: "Gene Annotation",
  pluralDisplayName: "Gene Annotations",
  description: "A functional annotation record linking a gene locus to biological function, pathway, or ontology term.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    geneSymbol: str(),
    chromosomeLocation: str(),
    annotationSource: str(),
    confidenceScore: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchExperiment = defineObject({
  apiName: "ResearchExperiment",
  displayName: "Research Experiment",
  pluralDisplayName: "Research Experiments",
  description: "A planned or executed experiment within the bio-gene research workflow, tracking hypotheses and outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    experimentTitle: str(),
    hypothesisStatement: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataIngestionRun = defineObject({
  apiName: "DataIngestionRun",
  displayName: "Data Ingestion Run",
  pluralDisplayName: "Data Ingestion Runs",
  description: "A single execution of the crawler-normalizer pipeline that ingests and processes genomic data sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    sourceCount: int(),
    recordsProcessed: int(),
    errorCount: int(),
    runTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchActor = defineObject({
  apiName: "ResearchActor",
  displayName: "Research Actor",
  pluralDisplayName: "Research Actors",
  description: "An individual researcher, automated agent, or system actor involved in the bio-gene research pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorType: str(),
    affiliation: str(),
    active: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBioGeneCapability = defineObject({
  apiName: "BioGeneCapability",
  displayName: "Bio-Gene Capability",
  pluralDisplayName: "Bio-Gene Capabilitys",
  description: "A declared capability of the research platform, describing what analytical or data-processing functions are available.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    capabilityDescription: str(),
    version: str(),
    enabled: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGenomeSequenceHasAnnotation = defineLink({
  apiName: "genomeSequenceHasAnnotation",
  one: {
    object: objGenomeSequenceRecord,
    metadata: {
      apiName: "annotations",
      displayName: "annotations",
      pluralDisplayName: "annotations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneAnnotation,
    metadata: {
      apiName: "genomeSequence",
      displayName: "genomeSequence",
      pluralDisplayName: "genomeSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchExperimentUsesSequence = defineLink({
  apiName: "researchExperimentUsesSequence",
  one: {
    object: objResearchExperiment,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenomeSequenceRecord,
    metadata: {
      apiName: "genomeSequence",
      displayName: "genomeSequence",
      pluralDisplayName: "genomeSequence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDataIngestionRunProducedSequence = defineLink({
  apiName: "dataIngestionRunProducedSequence",
  one: {
    object: objDataIngestionRun,
    metadata: {
      apiName: "producedSequences",
      displayName: "producedSequences",
      pluralDisplayName: "producedSequences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenomeSequenceRecord,
    metadata: {
      apiName: "ingestionRun",
      displayName: "ingestionRun",
      pluralDisplayName: "ingestionRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchActorConductsExperiment = defineLink({
  apiName: "researchActorConductsExperiment",
  one: {
    object: objResearchActor,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchExperiment,
    metadata: {
      apiName: "researchActor",
      displayName: "researchActor",
      pluralDisplayName: "researchActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBioGeneCapabilitySupportsExperiment = defineLink({
  apiName: "bioGeneCapabilitySupportsExperiment",
  one: {
    object: objBioGeneCapability,
    metadata: {
      apiName: "supportedExperiments",
      displayName: "supportedExperiments",
      pluralDisplayName: "supportedExperiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchExperiment,
    metadata: {
      apiName: "bioGeneCapability",
      displayName: "bioGeneCapability",
      pluralDisplayName: "bioGeneCapability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGenomeSequence = defineCreateObjectAction({
  objectType: objGenomeSequenceRecord,
  apiName: "register-genome-sequence",
  displayName: "Register Genome Sequence",
  description: "Registers a new genome sequence record into the ontology with source provenance and normalization status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepository: reqStr(),
    sequenceLength: reqInt(),
    ingestionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGeneAnnotationConfidence = defineCreateObjectAction({
  objectType: objGeneAnnotation,
  apiName: "update-gene-annotation-confidence",
  displayName: "Update Gene Annotation Confidence",
  description: "Updates the confidence score and annotation source for an existing gene annotation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    geneSymbol: reqStr(),
    chromosomeLocation: reqStr(),
    annotationSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionExperimentStatus = defineCreateObjectAction({
  objectType: objResearchExperiment,
  apiName: "transition-experiment-status",
  displayName: "Transition Experiment Status",
  description: "Moves a research experiment through its lifecycle states (planned to active to completed).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    experimentTitle: reqStr(),
    hypothesisStatement: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogIngestionRunResult = defineCreateObjectAction({
  objectType: objDataIngestionRun,
  apiName: "log-ingestion-run-result",
  displayName: "Log Ingestion Run Result",
  description: "Records the outcome metrics of a data ingestion pipeline execution including error counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    sourceCount: reqInt(),
    recordsProcessed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateResearchActor = defineCreateObjectAction({
  objectType: objResearchActor,
  apiName: "deactivate-research-actor",
  displayName: "Deactivate Research Actor",
  description: "Marks a research actor as inactive, preventing further pipeline participation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorType: reqStr(),
    affiliation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableBioGeneCapability = defineCreateObjectAction({
  objectType: objBioGeneCapability,
  apiName: "enable-bio-gene-capability",
  displayName: "Enable Bio-Gene Capability",
  description: "Enables or disables a platform capability and records the modification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    capabilityDescription: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
