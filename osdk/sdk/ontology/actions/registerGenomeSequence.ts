import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGenomeSequence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestionTimestamp: {
      displayName: 'IngestionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    normalized: {
      displayName: 'Normalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    organismTaxonomyId: {
      displayName: 'OrganismTaxonomyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sequenceLength: {
      displayName: 'SequenceLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceRepository: {
      displayName: 'SourceRepository';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new genome sequence record into the ontology with source provenance and normalization status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly normalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly organismTaxonomyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sequenceLength: ActionParam.PrimitiveType<'integer'>;

    readonly sourceRepository: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new genome sequence record into the ontology with source provenance and normalization status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGenomeSequence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGenomeSequence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new genome sequence record into the ontology with source provenance and normalization status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [normalized]
 * @param {ActionParam.PrimitiveType<"string">} [organismTaxonomyId]
 * @param {ActionParam.PrimitiveType<"integer">} sequenceLength
 * @param {ActionParam.PrimitiveType<"string">} sourceRepository
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGenomeSequence extends ActionDefinition<registerGenomeSequence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGenomeSequence';
    description: 'Registers a new genome sequence record into the ontology with source provenance and normalization status.';
    displayName: 'Register Genome Sequence';
    modifiedEntities: {
      GenomeSequenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGenomeSequence.ParamsDefinition;
    rid: 'ri.action.register-genome-sequence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-genome-sequence';

    signatures: registerGenomeSequence.Signatures;
  };
  apiName: 'registerGenomeSequence';
  type: 'action';
  unsanitizedApiName: 'register-genome-sequence';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGenomeSequence: registerGenomeSequence = {
  apiName: 'registerGenomeSequence',
  type: 'action',
  unsanitizedApiName: 'register-genome-sequence',
  osdkMetadata: $osdkMetadata,
};
