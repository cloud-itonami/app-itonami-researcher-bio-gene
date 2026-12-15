import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGeneAnnotationConfidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annotationSource: {
      displayName: 'AnnotationSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chromosomeLocation: {
      displayName: 'ChromosomeLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    geneSymbol: {
      displayName: 'GeneSymbol';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Updates the confidence score and annotation source for an existing gene annotation record.
   */
  export interface Params {
    readonly annotationSource: ActionParam.PrimitiveType<'string'>;

    readonly chromosomeLocation: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geneSymbol: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the confidence score and annotation source for an existing gene annotation record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGeneAnnotationConfidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGeneAnnotationConfidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the confidence score and annotation source for an existing gene annotation record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} annotationSource
 * @param {ActionParam.PrimitiveType<"string">} chromosomeLocation
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} geneSymbol
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGeneAnnotationConfidence extends ActionDefinition<updateGeneAnnotationConfidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGeneAnnotationConfidence';
    description: 'Updates the confidence score and annotation source for an existing gene annotation record.';
    displayName: 'Update Gene Annotation Confidence';
    modifiedEntities: {
      GeneAnnotation: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGeneAnnotationConfidence.ParamsDefinition;
    rid: 'ri.action.update-gene-annotation-confidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-gene-annotation-confidence';

    signatures: updateGeneAnnotationConfidence.Signatures;
  };
  apiName: 'updateGeneAnnotationConfidence';
  type: 'action';
  unsanitizedApiName: 'update-gene-annotation-confidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGeneAnnotationConfidence: updateGeneAnnotationConfidence = {
  apiName: 'updateGeneAnnotationConfidence',
  type: 'action',
  unsanitizedApiName: 'update-gene-annotation-confidence',
  osdkMetadata: $osdkMetadata,
};
