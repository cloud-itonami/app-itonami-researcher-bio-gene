import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enableBioGeneCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityDescription: {
      displayName: 'CapabilityDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capabilityName: {
      displayName: 'CapabilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    enabled: {
      displayName: 'Enabled';
      multiplicity: false;
      nullable: true;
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
    lastModified: {
      displayName: 'LastModified';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Enables or disables a platform capability and records the modification timestamp.
   */
  export interface Params {
    readonly capabilityDescription: ActionParam.PrimitiveType<'string'>;

    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or disables a platform capability and records the modification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enableBioGeneCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enableBioGeneCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or disables a platform capability and records the modification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilityDescription
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enabled]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface enableBioGeneCapability extends ActionDefinition<enableBioGeneCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enableBioGeneCapability';
    description: 'Enables or disables a platform capability and records the modification timestamp.';
    displayName: 'Enable Bio-Gene Capability';
    modifiedEntities: {
      BioGeneCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: enableBioGeneCapability.ParamsDefinition;
    rid: 'ri.action.enable-bio-gene-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enable-bio-gene-capability';

    signatures: enableBioGeneCapability.Signatures;
  };
  apiName: 'enableBioGeneCapability';
  type: 'action';
  unsanitizedApiName: 'enable-bio-gene-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const enableBioGeneCapability: enableBioGeneCapability = {
  apiName: 'enableBioGeneCapability',
  type: 'action',
  unsanitizedApiName: 'enable-bio-gene-capability',
  osdkMetadata: $osdkMetadata,
};
