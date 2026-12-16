<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-houshi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-houshi-v1`
- **Display Name**: Houshi Spore Custody Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `houshiSporeCustodyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `houshiSporeCustodyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SporeBlob` (PK: `entityId`) — A dormant spore blob representing a serialized agent state awaiting germination.
- `CustodyNode` (PK: `entityId`) — A distributed node that holds custody of one or more spore blobs.
- `QuorumBallot` (PK: `entityId`) — A governance ballot used to reach quorum decisions on custody or germination actions.
- `GerminationRecord` (PK: `entityId`) — A record tracking the germination (revival) lifecycle of a spore blob.
- `SporulationEvent` (PK: `entityId`) — An event capturing the creation or emission of a new spore blob.
- `SporeCustodyPolicy` (PK: `entityId`) — A governance policy defining custody rules and egress permissions for spore blobs.
