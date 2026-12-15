import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sporulateAgent {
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originAgentId: {
      displayName: 'OriginAgentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resultingSporeId: {
      displayName: 'ResultingSporeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerSource: {
      displayName: 'TriggerSource';
      multiplicity: false;
      nullable: true;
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
   * Creates a SporulationEvent and transitions an active agent into a dormant SporeBlob.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originAgentId: ActionParam.PrimitiveType<'string'>;

    readonly resultingSporeId: ActionParam.PrimitiveType<'string'>;

    readonly triggerSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a SporulationEvent and transitions an active agent into a dormant SporeBlob.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sporulateAgent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sporulateAgent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a SporulationEvent and transitions an active agent into a dormant SporeBlob.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} originAgentId
 * @param {ActionParam.PrimitiveType<"string">} resultingSporeId
 * @param {ActionParam.PrimitiveType<"string">} [triggerSource]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sporulateAgent extends ActionDefinition<sporulateAgent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sporulateAgent';
    description: 'Creates a SporulationEvent and transitions an active agent into a dormant SporeBlob.';
    displayName: 'Sporulate Agent';
    modifiedEntities: {
      SporulationEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: sporulateAgent.ParamsDefinition;
    rid: 'ri.action.sporulate-agent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sporulate-agent';

    signatures: sporulateAgent.Signatures;
  };
  apiName: 'sporulateAgent';
  type: 'action';
  unsanitizedApiName: 'sporulate-agent';
  osdkMetadata: typeof $osdkMetadata;
}

export const sporulateAgent: sporulateAgent = {
  apiName: 'sporulateAgent',
  type: 'action',
  unsanitizedApiName: 'sporulate-agent',
  osdkMetadata: $osdkMetadata,
};
