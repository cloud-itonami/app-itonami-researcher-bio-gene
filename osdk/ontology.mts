import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBioGeneCapability = defineObject({
  apiName: "BioGeneCapability",
  displayName: "BioGene Capability",
  pluralDisplayName: "BioGene Capabilitys",
  description: "Represents a genomic analysis capability that can be enabled or disabled for research workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    isEnabled: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataIngestionRun = defineObject({
  apiName: "DataIngestionRun",
  displayName: "Data Ingestion Run",
  pluralDisplayName: "Data Ingestion Runs",
  description: "Tracks a single execution of the bio-gene data ingestion pipeline including status, duration, and result metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    recordsProcessed: int(),
    errorCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeneAnnotation = defineObject({
  apiName: "GeneAnnotation",
  displayName: "Gene Annotation",
  pluralDisplayName: "Gene Annotations",
  description: "Stores annotation metadata for individual genes including confidence scores, functional descriptions, and reference links.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    geneSymbol: str(),
    confidenceScore: dbl(),
    functionalDescription: str(),
    isVerified: bool(),
    annotatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenomeSequenceRecord = defineObject({
  apiName: "GenomeSequenceRecord",
  displayName: "Genome Sequence Record",
  pluralDisplayName: "Genome Sequence Records",
  description: "Represents a registered genome sequence with metadata about the source, length, and assembly quality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceAccession: str(),
    organismName: str(),
    sequenceLength: int(),
    assemblyQuality: dbl(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchActor = defineObject({
  apiName: "ResearchActor",
  displayName: "Research Actor",
  pluralDisplayName: "Research Actors",
  description: "Represents a human or automated agent participating in bio-gene research activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorType: str(),
    isActive: bool(),
    registeredAt: ts(),
    lastActiveAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchExperiment = defineObject({
  apiName: "ResearchExperiment",
  displayName: "Research Experiment",
  pluralDisplayName: "Research Experiments",
  description: "Tracks a genomic research experiment through its lifecycle from planning to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    experimentTitle: str(),
    status: str(),
    hypothesis: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkExperimentUsesCapability = defineLink({
  apiName: "experimentUsesCapability",
  one: {
    object: objResearchExperiment,
    metadata: {
      apiName: "capabilities",
      displayName: "capabilities",
      pluralDisplayName: "capabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBioGeneCapability,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExperimentAnnotatesGene = defineLink({
  apiName: "experimentAnnotatesGene",
  one: {
    object: objResearchExperiment,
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
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestionRunProcessesSequence = defineLink({
  apiName: "ingestionRunProcessesSequence",
  one: {
    object: objDataIngestionRun,
    metadata: {
      apiName: "processedSequences",
      displayName: "processedSequences",
      pluralDisplayName: "processedSequences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenomeSequenceRecord,
    metadata: {
      apiName: "ingestionRuns",
      displayName: "ingestionRuns",
      pluralDisplayName: "ingestionRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorConductsExperiment = defineLink({
  apiName: "actorConductsExperiment",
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
      apiName: "actors",
      displayName: "actors",
      pluralDisplayName: "actors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSequenceAnnotatedByGene = defineLink({
  apiName: "sequenceAnnotatedByGene",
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
      apiName: "sequences",
      displayName: "sequences",
      pluralDisplayName: "sequences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "bioGeneResearchOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "bioGeneResearchOntologyGovernedRecords",
      displayName: "bioGeneResearchOntologyGovernedRecords",
      pluralDisplayName: "bioGeneResearchOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBioGeneCapability,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "bioGeneResearchOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "bioGeneResearchOntologyDomainItems",
      displayName: "bioGeneResearchOntologyDomainItems",
      pluralDisplayName: "bioGeneResearchOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBioGeneCapability,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterGenomeSequence = defineCreateObjectAction({
  objectType: objGenomeSequenceRecord,
  apiName: "register-genome-sequence",
  displayName: "Register Genome Sequence",
  description: "Registers a new genome sequence record into the ontology with accession, organism, and assembly quality metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceAccession: reqStr(),
    organismName: reqStr(),
    sequenceLength: reqInt(),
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
  description: "Updates the confidence score and verification status of an existing gene annotation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    geneSymbol: reqStr(),
    confidenceScore: reqDbl(),
    functionalDescription: reqStr(),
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
  description: "Moves a research experiment through its lifecycle states (draft to active, active to paused, etc.).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    experimentTitle: reqStr(),
    status: reqStr(),
    hypothesis: reqStr(),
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
  displayName: "Enable BioGene Capability",
  description: "Activates a genomic analysis capability and records the validation digest for governed execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    isEnabled: reqBool(),
    lastModifiedAt: reqTs(),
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
  description: "Sets a research actor to inactive status, preventing further experiment participation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorType: reqStr(),
    isActive: reqBool(),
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
  description: "Records the final outcome of a data ingestion pipeline run including record counts and error metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
