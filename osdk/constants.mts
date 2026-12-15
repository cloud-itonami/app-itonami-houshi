export const REPO_FULL_NAME = "cloud-itonami/app-itonami-houshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-houshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.houshisporecustody" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHoushi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Houshi Spore Custody Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Houshi (胞子) sporulation custody layer — stores dormant spore blobs, manages quorum-based custody across nodes, and governs germination of sporulated agents." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "GerminationRecord": "entityId",
  "SporulationEvent": "entityId",
  "QuorumBallot": "entityId",
  "SporeCustodyPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sporulate-agent": {
    "objectType": "SporulationEvent",
    "primaryKey": "entityId"
  },
  "germinate-spore": {
    "objectType": "GerminationRecord",
    "primaryKey": "entityId"
  },
  "cast-quorum-vote": {
    "objectType": "QuorumBallot",
    "primaryKey": "entityId"
  },
  "activate-custody-policy": {
    "objectType": "SporeCustodyPolicy",
    "primaryKey": "entityId"
  },
  "register-custody-node": {
    "objectType": "CustodyNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
