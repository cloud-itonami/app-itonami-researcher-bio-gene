import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GeneAnnotation } from './GeneAnnotation.js';
import type { ResearchExperiment } from './ResearchExperiment.js';
import type { DataIngestionRun } from './DataIngestionRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GenomeSequenceRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingestionTimestamp'
    | 'normalized'
    | 'organismTaxonomyId'
    | 'sequenceLength'
    | 'sourceRepository'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly annotations: GeneAnnotation.ObjectSet;
    readonly genomeSequence: $SingleLinkAccessor<ResearchExperiment>;
    readonly ingestionRun: $SingleLinkAccessor<DataIngestionRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestionTimestamp'
     */
    readonly ingestionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Normalized'
     */
    readonly normalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrganismTaxonomyId'
     */
    readonly organismTaxonomyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceLength'
     */
    readonly sequenceLength: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceRepository'
     */
    readonly sourceRepository: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GenomeSequenceRecord, GenomeSequenceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenomeSequenceRecord.Props = keyof GenomeSequenceRecord.Props,
  > = $Osdk.Instance<GenomeSequenceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenomeSequenceRecord.Props = keyof GenomeSequenceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GenomeSequenceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GenomeSequenceRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GenomeSequenceRecord.ObjectSet;
    props: GenomeSequenceRecord.Props;
    linksType: GenomeSequenceRecord.Links;
    strictProps: GenomeSequenceRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GenomeSequenceRecord';
    description: 'A raw or normalized genomic sequence ingested from an external source into the research pipeline.';
    displayName: 'Genome Sequence Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      annotations: $ObjectMetadata.Link<GeneAnnotation, true>;
      genomeSequence: $ObjectMetadata.Link<ResearchExperiment, false>;
      ingestionRun: $ObjectMetadata.Link<DataIngestionRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestionTimestamp'
       */
      ingestionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Normalized'
       */
      normalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrganismTaxonomyId'
       */
      organismTaxonomyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceLength'
       */
      sequenceLength: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceRepository'
       */
      sourceRepository: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GenomeSequenceRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GenomeSequenceRecord = {
  type: 'object',
  apiName: 'GenomeSequenceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GenomeSequenceRecord',
  },
} satisfies GenomeSequenceRecord & { internalDoNotUseMetadata: { rid: string } } as GenomeSequenceRecord;
