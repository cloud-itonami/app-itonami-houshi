import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace germinateSpore {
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
    germinationTimestamp: {
      displayName: 'GerminationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quorumApprovals: {
      displayName: 'QuorumApprovals';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    revivedAgentId: {
      displayName: 'RevivedAgentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSporeId: {
      displayName: 'SourceSporeId';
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
   * Initiates germination of a dormant SporeBlob, creating a GerminationRecord and requiring quorum approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly germinationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quorumApprovals: ActionParam.PrimitiveType<'integer'>;

    readonly revivedAgentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSporeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates germination of a dormant SporeBlob, creating a GerminationRecord and requiring quorum approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: germinateSpore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<germinateSpore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates germination of a dormant SporeBlob, creating a GerminationRecord and requiring quorum approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} germinationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} quorumApprovals
 * @param {ActionParam.PrimitiveType<"string">} [revivedAgentId]
 * @param {ActionParam.PrimitiveType<"string">} sourceSporeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface germinateSpore extends ActionDefinition<germinateSpore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'germinateSpore';
    description: 'Initiates germination of a dormant SporeBlob, creating a GerminationRecord and requiring quorum approval.';
    displayName: 'Germinate Spore';
    modifiedEntities: {
      GerminationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: germinateSpore.ParamsDefinition;
    rid: 'ri.action.germinate-spore';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'germinate-spore';

    signatures: germinateSpore.Signatures;
  };
  apiName: 'germinateSpore';
  type: 'action';
  unsanitizedApiName: 'germinate-spore';
  osdkMetadata: typeof $osdkMetadata;
}

export const germinateSpore: germinateSpore = {
  apiName: 'germinateSpore',
  type: 'action',
  unsanitizedApiName: 'germinate-spore',
  osdkMetadata: $osdkMetadata,
};
