import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SporeBlob } from './SporeBlob.js';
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

export namespace QuorumBallot {
  export type PropertyKeys =
    | 'ballotDeadline'
    | 'ballotSubjectId'
    | 'ballotType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPassed'
    | 'updatedAt'
    | 'validationDigest'
    | 'votesAgainst'
    | 'votesFor';

  export interface Links {
    readonly ballots: SporeBlob.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BallotDeadline'
     */
    readonly ballotDeadline: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BallotSubjectId'
     */
    readonly ballotSubjectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BallotType'
     */
    readonly ballotType: $PropType['string'] | undefined;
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
     *   display name: 'IsPassed'
     */
    readonly isPassed: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VotesAgainst'
     */
    readonly votesAgainst: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VotesFor'
     */
    readonly votesFor: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<QuorumBallot, QuorumBallot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuorumBallot.Props = keyof QuorumBallot.Props,
  > = $Osdk.Instance<QuorumBallot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof QuorumBallot.Props = keyof QuorumBallot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface QuorumBallot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'QuorumBallot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: QuorumBallot.ObjectSet;
    props: QuorumBallot.Props;
    linksType: QuorumBallot.Links;
    strictProps: QuorumBallot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'QuorumBallot';
    description: 'A voting record used by custody nodes to reach consensus on custody or germination decisions.';
    displayName: 'Quorum Ballot';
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
      ballots: $ObjectMetadata.Link<SporeBlob, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BallotDeadline'
       */
      ballotDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BallotSubjectId'
       */
      ballotSubjectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BallotType'
       */
      ballotType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPassed'
       */
      isPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VotesAgainst'
       */
      votesAgainst: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VotesFor'
       */
      votesFor: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.QuorumBallot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const QuorumBallot = {
  type: 'object',
  apiName: 'QuorumBallot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.QuorumBallot',
  },
} satisfies QuorumBallot & { internalDoNotUseMetadata: { rid: string } } as QuorumBallot;
