import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCustodyNode {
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
    ipnsKey: {
      displayName: 'IpnsKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeLabel: {
      displayName: 'NodeLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quorumWeight: {
      displayName: 'QuorumWeight';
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
   * Adds a new CustodyNode to the custody network with assigned quorum weight.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipnsKey: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeLabel: ActionParam.PrimitiveType<'string'>;

    readonly quorumWeight: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new CustodyNode to the custody network with assigned quorum weight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCustodyNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCustodyNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new CustodyNode to the custody network with assigned quorum weight.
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
 * @param {ActionParam.PrimitiveType<"string">} ipnsKey
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeLabel
 * @param {ActionParam.PrimitiveType<"integer">} quorumWeight
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCustodyNode extends ActionDefinition<registerCustodyNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCustodyNode';
    description: 'Adds a new CustodyNode to the custody network with assigned quorum weight.';
    displayName: 'Register Custody Node';
    modifiedEntities: {
      CustodyNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCustodyNode.ParamsDefinition;
    rid: 'ri.action.register-custody-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-custody-node';

    signatures: registerCustodyNode.Signatures;
  };
  apiName: 'registerCustodyNode';
  type: 'action';
  unsanitizedApiName: 'register-custody-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCustodyNode: registerCustodyNode = {
  apiName: 'registerCustodyNode',
  type: 'action',
  unsanitizedApiName: 'register-custody-node',
  osdkMetadata: $osdkMetadata,
};
