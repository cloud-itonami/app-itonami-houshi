import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-houshi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSporeBlob = defineObject({
  apiName: "SporeBlob",
  displayName: "Spore Blob",
  pluralDisplayName: "Spore Blobs",
  description: "A dormant spore artifact stored in the custody layer, representing a serialized agent state ready for germination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blobCid: str(),
    sporeKind: str(),
    payloadSizeBytes: int(),
    dormantSince: ts(),
    isDormant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyNode = defineObject({
  apiName: "CustodyNode",
  displayName: "Custody Node",
  pluralDisplayName: "Custody Nodes",
  description: "A network node that participates in quorum-based custody of spore blobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    ipnsKey: str(),
    quorumWeight: int(),
    isOnline: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGerminationRecord = defineObject({
  apiName: "GerminationRecord",
  displayName: "Germination Record",
  pluralDisplayName: "Germination Records",
  description: "An audit record capturing the revival (germination) of a spore blob back into an active agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSporeId: str(),
    germinationTimestamp: ts(),
    quorumApprovals: int(),
    revivedAgentId: str(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSporulationEvent = defineObject({
  apiName: "SporulationEvent",
  displayName: "Sporulation Event",
  pluralDisplayName: "Sporulation Events",
  description: "An event log entry recording when a spore blob was created (sporulated) from an active agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originAgentId: str(),
    resultingSporeId: str(),
    eventTimestamp: ts(),
    triggerSource: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuorumBallot = defineObject({
  apiName: "QuorumBallot",
  displayName: "Quorum Ballot",
  pluralDisplayName: "Quorum Ballots",
  description: "A voting record used by custody nodes to reach consensus on custody or germination decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ballotSubjectId: str(),
    ballotType: str(),
    votesFor: int(),
    votesAgainst: int(),
    ballotDeadline: ts(),
    isPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSporeCustodyPolicy = defineObject({
  apiName: "SporeCustodyPolicy",
  displayName: "Spore Custody Policy",
  pluralDisplayName: "Spore Custody Policys",
  description: "A policy document governing how spore blobs are stored, replicated, and germinated across the custody network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    minQuorumSize: int(),
    replicationFactor: int(),
    maxDormancyDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCustodyNodeHoldsSpore = defineLink({
  apiName: "custodyNodeHoldsSpore",
  one: {
    object: objCustodyNode,
    metadata: {
      apiName: "heldSpores",
      displayName: "heldSpores",
      pluralDisplayName: "heldSpores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "holdingNodes",
      displayName: "holdingNodes",
      pluralDisplayName: "holdingNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGerminationSourceSpore = defineLink({
  apiName: "germinationSourceSpore",
  one: {
    object: objGerminationRecord,
    metadata: {
      apiName: "germinationRecords",
      displayName: "germinationRecords",
      pluralDisplayName: "germinationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "sourceSpore",
      displayName: "sourceSpore",
      pluralDisplayName: "sourceSpore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSporulationResultSpore = defineLink({
  apiName: "sporulationResultSpore",
  one: {
    object: objSporulationEvent,
    metadata: {
      apiName: "sporulationEvents",
      displayName: "sporulationEvents",
      pluralDisplayName: "sporulationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "resultSpore",
      displayName: "resultSpore",
      pluralDisplayName: "resultSpore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBallotSubjectObject = defineLink({
  apiName: "ballotSubjectObject",
  one: {
    object: objQuorumBallot,
    metadata: {
      apiName: "ballots",
      displayName: "ballots",
      pluralDisplayName: "ballots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "ballotSubject",
      displayName: "ballotSubject",
      pluralDisplayName: "ballotSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsNode = defineLink({
  apiName: "policyGovernsNode",
  one: {
    object: objSporeCustodyPolicy,
    metadata: {
      apiName: "governedNodes",
      displayName: "governedNodes",
      pluralDisplayName: "governedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyNode,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSporulateAgent = defineCreateObjectAction({
  objectType: objSporulationEvent,
  apiName: "sporulate-agent",
  displayName: "Sporulate Agent",
  description: "Creates a SporulationEvent and transitions an active agent into a dormant SporeBlob.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originAgentId: reqStr(),
    resultingSporeId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGerminateSpore = defineCreateObjectAction({
  objectType: objGerminationRecord,
  apiName: "germinate-spore",
  displayName: "Germinate Spore",
  description: "Initiates germination of a dormant SporeBlob, creating a GerminationRecord and requiring quorum approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSporeId: reqStr(),
    germinationTimestamp: reqTs(),
    quorumApprovals: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCastQuorumVote = defineCreateObjectAction({
  objectType: objQuorumBallot,
  apiName: "cast-quorum-vote",
  displayName: "Cast Quorum Vote",
  description: "Records a custody node's vote on an open QuorumBallot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ballotSubjectId: reqStr(),
    ballotType: reqStr(),
    votesFor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCustodyPolicy = defineCreateObjectAction({
  objectType: objSporeCustodyPolicy,
  apiName: "activate-custody-policy",
  displayName: "Activate Custody Policy",
  description: "Sets a SporeCustodyPolicy to active, enforcing its quorum and replication rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    minQuorumSize: reqInt(),
    replicationFactor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCustodyNode = defineCreateObjectAction({
  objectType: objCustodyNode,
  apiName: "register-custody-node",
  displayName: "Register Custody Node",
  description: "Adds a new CustodyNode to the custody network with assigned quorum weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    ipnsKey: reqStr(),
    quorumWeight: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
