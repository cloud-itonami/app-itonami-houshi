import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace castQuorumVote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ballotDeadline: {
      displayName: 'BallotDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ballotSubjectId: {
      displayName: 'BallotSubjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ballotType: {
      displayName: 'BallotType';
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
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    votesAgainst: {
      displayName: 'VotesAgainst';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    votesFor: {
      displayName: 'VotesFor';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Records a custody node's vote on an open QuorumBallot.
   */
  export interface Params {
    readonly ballotDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ballotSubjectId: ActionParam.PrimitiveType<'string'>;

    readonly ballotType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly votesAgainst?: ActionParam.PrimitiveType<'integer'> | null;

    readonly votesFor: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a custody node's vote on an open QuorumBallot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: castQuorumVote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<castQuorumVote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a custody node's vote on an open QuorumBallot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [ballotDeadline]
 * @param {ActionParam.PrimitiveType<"string">} ballotSubjectId
 * @param {ActionParam.PrimitiveType<"string">} ballotType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [votesAgainst]
 * @param {ActionParam.PrimitiveType<"integer">} votesFor
 */
export interface castQuorumVote extends ActionDefinition<castQuorumVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'castQuorumVote';
    description: "Records a custody node's vote on an open QuorumBallot.";
    displayName: 'Cast Quorum Vote';
    modifiedEntities: {
      QuorumBallot: {
        created: true;
        modified: false;
      };
    };
    parameters: castQuorumVote.ParamsDefinition;
    rid: 'ri.action.cast-quorum-vote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cast-quorum-vote';

    signatures: castQuorumVote.Signatures;
  };
  apiName: 'castQuorumVote';
  type: 'action';
  unsanitizedApiName: 'cast-quorum-vote';
  osdkMetadata: typeof $osdkMetadata;
}

export const castQuorumVote: castQuorumVote = {
  apiName: 'castQuorumVote',
  type: 'action',
  unsanitizedApiName: 'cast-quorum-vote',
  osdkMetadata: $osdkMetadata,
};
