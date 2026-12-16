import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSporeBlob = defineObject({
  apiName: "SporeBlob",
  displayName: "Spore Blob",
  pluralDisplayName: "Spore Blobs",
  description: "A dormant spore blob representing a serialized agent state awaiting germination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blobDigest: str(),
    dormancyDepth: int(),
    payloadSizeBytes: int(),
    isDormant: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyNode = defineObject({
  apiName: "CustodyNode",
  displayName: "Custody Node",
  pluralDisplayName: "Custody Nodes",
  description: "A distributed node that holds custody of one or more spore blobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    capacityBytes: int(),
    currentLoadBytes: int(),
    registeredAt: ts(),
    isOnline: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuorumBallot = defineObject({
  apiName: "QuorumBallot",
  displayName: "Quorum Ballot",
  pluralDisplayName: "Quorum Ballots",
  description: "A governance ballot used to reach quorum decisions on custody or germination actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ballotDigest: str(),
    votesFor: int(),
    votesAgainst: int(),
    quorumThreshold: int(),
    castAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGerminationRecord = defineObject({
  apiName: "GerminationRecord",
  displayName: "Germination Record",
  pluralDisplayName: "Germination Records",
  description: "A record tracking the germination (revival) lifecycle of a spore blob.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sporeBlobId: str(),
    germinationScore: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    isViable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSporulationEvent = defineObject({
  apiName: "SporulationEvent",
  displayName: "Sporulation Event",
  pluralDisplayName: "Sporulation Events",
  description: "An event capturing the creation or emission of a new spore blob.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDigest: str(),
    sourceAgentId: str(),
    emittedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSporeCustodyPolicy = defineObject({
  apiName: "SporeCustodyPolicy",
  displayName: "Spore Custody Policy",
  pluralDisplayName: "Spore Custody Policys",
  description: "A governance policy defining custody rules and egress permissions for spore blobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyDigest: str(),
    minQuorumSize: int(),
    activatedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCustodyNodeHoldsSporeBlob = defineLink({
  apiName: "custodyNodeHoldsSporeBlob",
  one: {
    object: objCustodyNode,
    metadata: {
      apiName: "heldSporeBlobs",
      displayName: "heldSporeBlobs",
      pluralDisplayName: "heldSporeBlobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "holdingCustodyNode",
      displayName: "holdingCustodyNode",
      pluralDisplayName: "holdingCustodyNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQuorumBallotGovernsGermination = defineLink({
  apiName: "quorumBallotGovernsGermination",
  one: {
    object: objQuorumBallot,
    metadata: {
      apiName: "governedGerminationRecords",
      displayName: "governedGerminationRecords",
      pluralDisplayName: "governedGerminationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGerminationRecord,
    metadata: {
      apiName: "governingQuorumBallot",
      displayName: "governingQuorumBallot",
      pluralDisplayName: "governingQuorumBallot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSporulationEventEmittedSporeBlob = defineLink({
  apiName: "sporulationEventEmittedSporeBlob",
  one: {
    object: objSporulationEvent,
    metadata: {
      apiName: "emittedSporeBlobs",
      displayName: "emittedSporeBlobs",
      pluralDisplayName: "emittedSporeBlobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "emittingSporulationEvent",
      displayName: "emittingSporulationEvent",
      pluralDisplayName: "emittingSporulationEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSporeCustodyPolicyAppliesToCustodyNode = defineLink({
  apiName: "sporeCustodyPolicyAppliesToCustodyNode",
  one: {
    object: objSporeCustodyPolicy,
    metadata: {
      apiName: "applicableCustodyNodes",
      displayName: "applicableCustodyNodes",
      pluralDisplayName: "applicableCustodyNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyNode,
    metadata: {
      apiName: "governedCustodyNode",
      displayName: "governedCustodyNode",
      pluralDisplayName: "governedCustodyNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGerminationRecordReferencesSporeBlob = defineLink({
  apiName: "germinationRecordReferencesSporeBlob",
  one: {
    object: objGerminationRecord,
    metadata: {
      apiName: "germinatedSporeBlobs",
      displayName: "germinatedSporeBlobs",
      pluralDisplayName: "germinatedSporeBlobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "germinationRecord",
      displayName: "germinationRecord",
      pluralDisplayName: "germinationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "houshiSporeCustodyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "houshiSporeCustodyGovernedRecords",
      displayName: "houshiSporeCustodyGovernedRecords",
      pluralDisplayName: "houshiSporeCustodyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "houshiSporeCustodyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "houshiSporeCustodyDomainItems",
      displayName: "houshiSporeCustodyDomainItems",
      pluralDisplayName: "houshiSporeCustodyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSporeBlob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCustodyNode = defineCreateObjectAction({
  objectType: objCustodyNode,
  apiName: "register-custody-node",
  displayName: "Register Custody Node",
  description: "Registers a new custody node into the spore custody network with capacity and online status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    capacityBytes: reqInt(),
    currentLoadBytes: reqInt(),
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
  description: "Casts a vote on an open quorum ballot, incrementing votesFor or votesAgainst.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ballotDigest: reqStr(),
    votesFor: reqInt(),
    votesAgainst: reqInt(),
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
  description: "Initiates the germination of a dormant spore blob, creating a new germination record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sporeBlobId: reqStr(),
    germinationScore: reqDbl(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSporulateAgent = defineCreateObjectAction({
  objectType: objSporulationEvent,
  apiName: "sporulate-agent",
  displayName: "Sporulate Agent",
  description: "Records a sporulation event when an agent emits a new spore blob.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDigest: reqStr(),
    sourceAgentId: reqStr(),
    emittedAt: reqTs(),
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
  description: "Activates a custody policy, setting isActive to true and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyDigest: reqStr(),
    minQuorumSize: reqInt(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
