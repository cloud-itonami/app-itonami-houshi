import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCustodyPolicy {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxDormancyDays: {
      displayName: 'MaxDormancyDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    minQuorumSize: {
      displayName: 'MinQuorumSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    replicationFactor: {
      displayName: 'ReplicationFactor';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Sets a SporeCustodyPolicy to active, enforcing its quorum and replication rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxDormancyDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly minQuorumSize: ActionParam.PrimitiveType<'integer'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly replicationFactor: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a SporeCustodyPolicy to active, enforcing its quorum and replication rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCustodyPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCustodyPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a SporeCustodyPolicy to active, enforcing its quorum and replication rules.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [maxDormancyDays]
 * @param {ActionParam.PrimitiveType<"integer">} minQuorumSize
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"integer">} replicationFactor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCustodyPolicy extends ActionDefinition<activateCustodyPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCustodyPolicy';
    description: 'Sets a SporeCustodyPolicy to active, enforcing its quorum and replication rules.';
    displayName: 'Activate Custody Policy';
    modifiedEntities: {
      SporeCustodyPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCustodyPolicy.ParamsDefinition;
    rid: 'ri.action.activate-custody-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-custody-policy';

    signatures: activateCustodyPolicy.Signatures;
  };
  apiName: 'activateCustodyPolicy';
  type: 'action';
  unsanitizedApiName: 'activate-custody-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCustodyPolicy: activateCustodyPolicy = {
  apiName: 'activateCustodyPolicy',
  type: 'action',
  unsanitizedApiName: 'activate-custody-policy',
  osdkMetadata: $osdkMetadata,
};
