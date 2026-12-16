export const REPO_FULL_NAME = "cloud-itonami/app-itonami-houshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-houshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.houshisporecustody" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHoushi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Houshi Spore Custody Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for dormant spore blob custody, quorum-based governance, and germination lifecycle management in the itonami distributed agent network." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "houshiSporeCustodyToRepositoryAnchor",
    "fromObject": "SporeBlob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "houshiSporeCustodyToCanonicalParent",
    "fromObject": "SporeBlob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/houshi-spore-custody-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SporeBlob": "entityId",
  "CustodyNode": "entityId",
  "QuorumBallot": "entityId",
  "GerminationRecord": "entityId",
  "SporulationEvent": "entityId",
  "SporeCustodyPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-custody-node": {
    "objectType": "CustodyNode",
    "primaryKey": "entityId"
  },
  "cast-quorum-vote": {
    "objectType": "QuorumBallot",
    "primaryKey": "entityId"
  },
  "germinate-spore": {
    "objectType": "GerminationRecord",
    "primaryKey": "entityId"
  },
  "sporulate-agent": {
    "objectType": "SporulationEvent",
    "primaryKey": "entityId"
  },
  "activate-custody-policy": {
    "objectType": "SporeCustodyPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
