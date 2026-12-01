# AI Memory — public evidence companion

From data foundations to agent memory

Published 1 December 2026 · Evidence reviewed 30 November 2026 · 2026-12-01-r3

https://lateralthinkingmachines.ai/research/ai-memory/

We continually update our research and acknowledge inaccuracies when we find them. This selected comparison contains 31 offerings. It is an editorial map, not a runtime benchmark or overall quality ranking.

## Amazon Neptune · DB

Editorial coordinate: (18, 35).

**Evaluated offering:** Amazon Neptune Database with Neptune Streams; Neptune Analytics and AgentCore excluded

**Company / maintainer:** Amazon Web Services

**Edition, version and deployment:** Amazon Neptune Database with Neptune Streams; Neptune Analytics and AgentCore excluded; Currently documented managed graph database.

**Availability and status:** Currently documented managed graph database.

**Supplied memory workflow:** The scoped offering supplies graph storage/query and change-stream primitives; application memory orchestration is external.

**Time and history:** Ordered mutation history is exposed through Streams, with configurable retention; historical graph queries require reconstruction or application modeling.

**Exact temporal semantics:** Streams retention is configurable from 1 to 90 days. Database backups and restoration are a separate operational capability.

**Provenance:** Source/evidence relationships are application data; stream records trace database mutations.

**Identity resolution:** Graph identifiers/RDF IRIs and application logic; semantic identity resolution was not qualified as part of this offering.

**Corrections and invalidation:** Updates/deletes are recorded when Streams is enabled; consumers can rebuild state from a known starting point.

**Permissions:** IAM distinguishes management and data-plane actions, including read/write/delete/stream actions. Fine memory scope must be modeled and enforced by the application.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Graph query APIs support integration; no packaged memory workflow was qualified for Neptune Database alone.

**Native functionality / integration boundary:** Exclude Neptune Analytics Graph Sessions and systems combining Mem0, ElastiCache or AgentCore.

**Uncertainty and limits:** High confidence in Database/Analytics boundary; score covers documented Database primitives, not all AWS AI offerings.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [What is Amazon Neptune?](https://docs.aws.amazon.com/neptune/latest/userguide/intro.html): Neptune Database is a managed graph database supporting property-graph and RDF query interfaces; Analytics is separately described.
- [Using Neptune Streams](https://docs.aws.amazon.com/neptune/latest/userguide/streams.html): Streams expose ordered, retained change records. They support downstream reconstruction, not a native historical graph-query interface.
- [Amazon Neptune Graph Sessions generally available](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-neptune-graph-sessions-generally-available/): The November 2026 Graph Sessions announcement concerns Neptune Analytics, so it is outside this plotted Database offering.
- [Neptune engine releases](https://docs.aws.amazon.com/neptune/latest/userguide/engine-releases.html): 1.5.0.1 is listed in current active releases.
- [Neptune document history](https://docs.aws.amazon.com/neptune/latest/userguide/doc-history.html): 1.5.0.1 deployment dated November 12, 2026.
- [Neptune data-access IAM actions](https://docs.aws.amazon.com/neptune/latest/userguide/iam-dp-actions.html): Separate graph read/write/delete and stream access actions.

Official mark source: https://d1.awsstatic.com/onedam/marketing-channels/website/public/shared/architecture-icon-release/Icon-package_07312026.5846e92413caa21490223536cc97f1269e44fa92.zip

## ArangoDB · DB

Editorial coordinate: (18, 20).

**Evaluated offering:** ArangoDB core database, stable 3.12 documentation; AutoGraph/AutoRAG excluded

**Company / maintainer:** Arango

**Edition, version and deployment:** ArangoDB core database, stable 3.12 documentation; AutoGraph/AutoRAG excluded; Currently documented core multimodel database.

**Availability and status:** Currently documented core multimodel database.

**Supplied memory workflow:** Supplies graph/document/search query primitives; this scoped core offering does not include the separate extraction or memory applications.

**Time and history:** Current-document revisions and conditional writes support concurrency control; a revision token is not a historical snapshot interface.

**Exact temporal semantics:** Applications can store time properties; the evaluated core contract emphasizes current document state.

**Provenance:** Evidence can be modeled with documents and graph edges; it is application-defined.

**Identity resolution:** Document keys/IDs and application resolution. Broader platform entity handling is outside this DB boundary.

**Corrections and invalidation:** Document updates support revision checks and optionally returning the previous document.

**Permissions:** Users have database and collection access levels. Contextual Data Platform RBAC introduced in 3.12.11 must not be attributed wholesale to a plain DB deployment.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Database APIs/SDKs can support agent retrieval; complete ingestion/extraction/recall lifecycle belongs to an application or a separately named platform.

**Native functionality / integration boundary:** Documentation separates the core from AutoGraph, AutoRAG and Contextual Data Platform; those are not silently combined here.

**Uncertainty and limits:** Moderate confidence; this is a scoped current-state contract assessment, not proof that temporal applications cannot be built.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Current-state emphasis (0–20).

**Evidence date:** 30 November 2026.

### Public sources

- [Arango Documentation](https://docs.arango.ai/): The documentation distinguishes the core database from AutoGraph, AutoRAG and the wider contextual-data platform.
- [ArangoDB Documentation](https://docs.arango.ai/arangodb/stable/): Core AQL combines graph, JSON, search, vector and geographic data operations.
- [HTTP API for documents](https://docs.arango.ai/arangodb/stable/develop/http-api/documents/): Document revisions and If-Match guards protect updates; returnOld can return the pre-update document.
- [Documents and revisions](https://docs.arango.ai/arangodb/3.12/concepts/data-structure/documents/): No automatic document version history; _rev cannot retrieve old content.
- [User management](https://docs.arango.ai/arangodb/stable/operations/administration/user-management/): Database and collection permission model.
- [What is new in 3.12](https://docs.arango.ai/arangodb/3.12/release-notes/version-3.12/whats-new-in-3-12/): Newer RBAC support is qualified by Contextual Data Platform availability.
- [ArangoDB product](https://arango.ai/products/arangodb/): Database is the foundation of the broader contextual data platform.
- [Arango company evolution](https://arango.ai/blog/the-next-evolution-of-arango-powering-the-age-of-contextual-ai/): Current company/brand identity distinct from database product.

Official mark source: https://avatars.githubusercontent.com/u/5547849?s=60&v=4

## Cognee · FW

Editorial coordinate: (85, 38).

**Evaluated offering:** Cognee open-source remember/recall/improve memory stack

**Company / maintainer:** Cognee

**Edition, version and deployment:** Cognee open-source remember/recall/improve memory stack; Current documentation; temporal mode differs from legacy releases

**Availability and status:** Current documentation; temporal mode differs from legacy releases

**Supplied memory workflow:** Integrated ingestion, scoped recall, sessions and conflict workflows go beyond a graph wrapper.

**Time and history:** Time-window retrieval and retained superseded facts are established; historical database-state reads are not.

**Exact temporal semantics:** Timestamp nodes anchor dated content; temporal search adds and reranks candidates within a parsed window, with hybrid fallback.

**Provenance:** Source-labelled data items and graph evidence support conflict review.

**Identity resolution:** Entity/relationship extraction depends on configured pipeline; current keyless GLiNER path and LLM pipeline are different evaluations.

**Corrections and invalidation:** Explicit resolution preserves rejected facts as superseded and affects subsequent recall.

**Permissions:** User-owned datasets and user/session scoping; multi-tenant access controls documented. Explicit single-user demo settings differ.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Maintained agent integrations and MCP plus SDK/HTTP retrieval return memory; no end-to-end consumption guarantee inferred.

**Native functionality / integration boundary:** Current Cognee SDK behavior, not the discontinued temporal_cognify event graph.

**Uncertainty and limits:** Old node/document content is not retained and recall has no as-of selector. Timestamp-window search is not reconstruction of historical state.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Temporal Knowledge Graph](https://docs.cognee.ai/guides/temporal-knowledge-graph): Explains timestamp extraction, window ranking, fallback and legacy-mode migration.
- [Resolve Conflicting Facts](https://docs.cognee.ai/guides/resolve-conflicts): Documents retained superseded facts and persistent human resolution.
- [Cognee core documentation index](https://docs.cognee.ai/llms-core.md): Lists scoped memory, session and ingestion operations.
- [Memory Versioning](https://docs.cognee.ai/core-concepts/further-concepts/memory-versioning.md): Explicitly distinguishes conflict/version markers from retained old content and as-of recall.
- [Cognee current repository](https://github.com/topoteretes/cognee): Memory operations, keyless/LLM paths, integrations and deployment scope.
- [Remember](https://docs.cognee.ai/core-concepts/main-operations/remember.md): Permanent/session memory, user ownership and asynchronous bridge.
- [Recall](https://docs.cognee.ai/core-concepts/main-operations/recall.md): Temporal routing and reranking/fallback behavior.
- [Pinned TemporalHybridRetriever](https://github.com/topoteretes/cognee/blob/f63e43e4bc7df671ed3ca32a3dc4cdec616fb805/cognee/modules/retrieval/temporal_hybrid_retriever.py): Inspected implementation expands/reranks by Timestamp anchors; no historical-state reconstruction.

Official mark source: https://raw.githubusercontent.com/topoteretes/cognee/f63e43e4bc7df671ed3ca32a3dc4cdec616fb805/cognee-frontend/src/app/icon.svg

## DuckDB + DuckPGQ · DB

Editorial coordinate: (12, 15).

**Evaluated offering:** DuckDB 2.0.1 + community DuckPGQ extension, source revision 7e300af593, for embedded Linux x86_64; SQL/PGQ and graph analytics.

**Company / maintainer:** DuckDB Foundation / DuckDB Labs; CWI Database Architectures / Daniël ten Wolde (DuckPGQ)

**Edition, version and deployment:** DuckDB 2.0.1 (source 8d78114e90); community DuckPGQ source 7e300af593519e7fa673680f588ae1a03b41c7f8; reviewed source a0f9bf366f9c6122af2db426c03e319b7c43a05b. Embedded Linux x86_64 scope. Descriptor version 1.0.0 and source revisions identify different aspects of the distribution.

**Availability and status:** Public MIT-licensed extension available through the DuckDB community extension registry; compatibility is version-specific.

**Supplied memory workflow:** Relational ingestion, property-graph declarations, graph queries and analytics provide data building blocks. User/agent/session scoping and a coherent memory lifecycle require a separately declared application.

**Time and history:** The documented property graph maps current relational tables. Historical fact validity and knowledge-time selection require additional application modeling; they are not established as a supplied memory interface in this evaluated composition.

**Exact temporal semantics:** Current table contents queried through a property-graph declaration. Timestamp properties and database transaction snapshots are distinct from a documented historical-knowledge interface.

**Provenance:** Relational properties, keys and graph results can carry source identifiers. Evidence and source-version relationships require an explicitly modeled application schema.

**Identity resolution:** Property-graph keys and labels map relational records. Semantic entity resolution and stable external identity policies remain application responsibilities.

**Corrections and invalidation:** Changes to the source tables affect graph queries. Retained superseded facts, correction policy and dependent-work review require separately modeled application behavior. The documented graph definition also requires endpoint consistency in the underlying tables.

**Permissions:** Embedded database/extension scope. Agent, user and tenant authorization require a declared application or service boundary.

**Agent-delivery evidence:** This public comparison establishes a graph-query interface. It does not establish a supplied agent-delivery workflow or observed use of retrieved context by an agent.

**Native functionality / integration boundary:** DuckPGQ supplies graph syntax and operators within DuckDB. A named memory application can add temporal history, evidence links, scoping and lifecycle operations; those capabilities must be assessed as that separate composition.

**Uncertainty and limits:** SQL/PGQ support is a documented subset and depends on the engine/extension version. Read the pinned conformance inventory and compatibility metadata; this editorial map makes no performance, production-readiness or universal temporal guarantee.

**Evidence basis:** Public project documentation, community registry metadata and pinned repository source.

**X band:** Storage and graph/SQL query building blocks (0–20).

**Y band:** Current-table graph interpretation (0–20).

**Evidence date:** 30 November 2026.

### Public sources

- [DuckPGQ official site](https://duckpgq.org/): SQL/PGQ extension identity, installation and 2.0 grammar activation.
- [Official community extension registry](https://duckdb.org/community_extensions/extensions/duckpgq): Maintainer, installable research extension and compatibility scope.
- [Property graphs](https://duckpgq.org/documentation/property_graph/): Persistent graph definition over current base tables; endpoint checks at creation and subsequent consistency responsibility.
- [SQL/PGQ tutorial](https://duckpgq.org/documentation/sql_pgq/): Graph/SQL composition and the documented pattern/path subset; use the pinned conformance inventory for the evaluated source boundary.
- [Pinned conformance inventory](https://github.com/cwida/duckpgq-extension/blob/a0f9bf366f9c6122af2db426c03e319b7c43a05b/docs/SQLPGQ_CONFORMANCE.md): Exact implemented/partial/rejected path and pattern features; not full standard conformance.
- [Pinned community descriptor](https://github.com/duckdb/community-extensions/blob/5124a14de162196fa2e22312203575f92819609d/extensions/duckpgq/description.yml): Community distribution metadata identifies source revision 7e300af593519e7fa673680f588ae1a03b41c7f8.
- [Pinned factorized-join implementation notes](https://github.com/cwida/duckpgq-extension/blob/a0f9bf366f9c6122af2db426c03e319b7c43a05b/docs/FACTORIZED_JOINS.md): Documented aggregation rewrites, preconditions and fallback limits within the pinned source.

## Engram (Softmax) · MS

Editorial coordinate: (88, 39).

**Evaluated offering:** Engram open-source portable context database

**Company / maintainer:** Softmax Data, Inc.

**Edition, version and deployment:** Engram open-source portable context database; Current main-branch documentation; package caveat noted

**Availability and status:** Current main-branch documentation; package caveat noted

**Supplied memory workflow:** Commit, curate, materialize, lifecycle management and receipts form an integrated memory workflow.

**Time and history:** Queryable delta audit and rollback deserve partial-history credit, not bitemporal placement.

**Exact temporal semantics:** Delta batches and activity records support audit, synchronization and rollback.

**Provenance:** Original inputs and materialization receipts connect memory operations to context use.

**Identity resolution:** Typed bullets/concept schemas and dedup/merge. General real-world identity resolution was not independently established.

**Corrections and invalidation:** Curated delta operations; archive, restore, purge and rollback.

**Permissions:** Self-hosted OSS README states no account authentication; deployment must supply appropriate controls. Cloud account authentication is separate.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Materialize returns prompt text within budget; SDK/local MCP bridge and Cloud connectors exist. Corrected source installation caveat retained.

**Native functionality / integration boundary:** OSS server evaluated; hosted edition authentication is separate.

**Uncertainty and limits:** Version 0.4.5 wheel lacks the MCP module entry point; corrected source checkout is required for that path.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Softmax Data Engram repository](https://github.com/softmaxdata/engram): Documents context lifecycle, delta APIs, provenance and release caveat.
- [Engram official product site](https://engram.so/): Maintainer identity, typed memory, version-history positioning.
- [Pinned materialize route](https://github.com/softmaxdata/engram/blob/a38ca1948765828e73997d0089deac0b726e9269/engram/server/routes/materialize.py): Source inspected: present-context materialization request, no dual-time selectors.

Official mark source: https://engram.so/images/logo-icon.png

## FalkorDB + GraphRAG · FW

Editorial coordinate: (56, 20).

**Evaluated offering:** FalkorDB GraphRAG SDK backed by FalkorDB

**Company / maintainer:** FalkorDB

**Edition, version and deployment:** FalkorDB GraphRAG SDK backed by FalkorDB; Currently documented first-party SDK and graph database.

**Availability and status:** Currently documented first-party SDK and graph database.

**Supplied memory workflow:** Supplies ingestion, hybrid retrieval, tenant-bound tools, evidence citations and incremental updates; the SDK explicitly leaves the agent loop external.

**Time and history:** Source-aware replacement and stale-relation cleanup establish current-state maintenance. Provenance alone earns no historical-read credit.

**Exact temporal semantics:** Content changes are detected and applied in place; historical fact validity requires additional modeling.

**Provenance:** Documents, chunks and entity/relation source references support retrieval evidence.

**Identity resolution:** Not separately established for this evaluated offering in the compact source record.

**Corrections and invalidation:** Updates replace old chunks and remove stale relations/orphaned entities that lose their supporting source.

**Permissions:** Not separately established for this evaluated offering in the compact source record.

**Agent-delivery evidence:** No agent input delivery or correct agent use was independently observed in this review.

**Native functionality / integration boundary:** Explicit database-plus-SDK composition; do not attribute this entire workflow to the bare storage engine.

**Uncertainty and limits:** High confidence in documented update semantics; no untested claims about atomic whole-graph rollback or bitemporal history.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Substantial workflow components (41–60).

**Y band:** Current-state emphasis (0–20).

**Evidence date:** 30 November 2026.

### Public sources

- [Incremental Updates](https://docs.falkordb.com/graphrag/incremental-updates): Content hashes and source links drive in-place replacement and cleanup of unsupported graph material.
- [Agentic Retrieval](https://docs.falkordb.com/graphrag/agentic-retrieval): The SDK supplies scoped retrieval/ingestion tools and evidence handling, while an external agent controls the loop.
- [FalkorDB Documentation](https://docs.falkordb.com/): Core database and GraphRAG SDK are documented as distinguishable components.

Official mark source: https://avatars.githubusercontent.com/u/140048192?s=60&v=4

## GraphDB · DB

Editorial coordinate: (43, 56).

**Evaluated offering:** GraphDB 11.5 with Data History and Versioning plugin and documented Talk to Your Graph integration

**Company / maintainer:** Graphwise / Ontotext

**Edition, version and deployment:** GraphDB 11.5 with Data History and Versioning plugin and documented Talk to Your Graph integration; Current 11.5 documentation; Talk to Your Graph is marked experimental

**Availability and status:** Current 11.5 documentation; Talk to Your Graph is marked experimental

**Supplied memory workflow:** Integrated GraphRAG agents combine retrieval methods and retain chats, alongside enterprise graph infrastructure. Automatic general-purpose memory write/consolidation is not demonstrated.

**Time and history:** The history plugin exposes previous RDF states and changes through queryable history. It tracks repository transactions rather than an independently modeled fact-validity clock.

**Exact temporal semantics:** Optional, persisted RDF history with transaction IDs/timestamps; collection filters and trimming bound coverage.

**Provenance:** Tracked change history and visible retrieval queries provide traceability; source-claim evidence needs a graph model.

**Identity resolution:** Not separately established for this evaluated offering in the compact source record.

**Corrections and invalidation:** Tracked updates preserve earlier states while collection is enabled and history retained.

**Permissions:** Not separately established for this evaluated offering in the compact source record.

**Agent-delivery evidence:** No agent input delivery or correct agent use was independently observed in this review.

**Native functionality / integration boundary:** Includes first-party history plugin and experimental GraphRAG chat; caller configures model and repository.

**Uncertainty and limits:** History collection is disabled by default. Filtered, trimmed or untracked statements cannot imply complete historical coverage.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Substantial workflow components (41–60).

**Y band:** User-queryable historical versions within a stated scope (41–60).

**Evidence date:** 30 November 2026.

### Public sources

- [What is GraphDB?](https://graphdb.ontotext.com/documentation/11.5/): Current Graphwise GraphDB RDF/SPARQL database with reasoning and GraphRAG capabilities.
- [Data history and versioning](https://graphdb.ontotext.com/documentation/11.5/data-history-and-versioning.html): Persisted, queryable RDF history with optional collection, filters and trimming.
- [Talk to Your Graph](https://graphdb.ontotext.com/documentation/11.5/talk-to-graph.html): Experimental configured agents combine graph/text/similarity retrieval and server-retained conversations.

Official mark source: https://graphdb.ontotext.com/documentation/home/images/visual_Logo_GraphDB_02_12_2015.png

## Graphicle · MS

Editorial coordinate: (91, 84).

**Evaluated offering:** Graphicle Core local SQLite memory application; runtime 0.1.20 source snapshot at 5db5a9992a8025dd56ec3a9fc361c45d76f8395b (29 November 2026).

**Company / maintainer:** KarLex AI, Inc. / Graphicle-AI

**Edition, version and deployment:** Graphicle Core local SQLite memory application; runtime 0.1.20 source snapshot at 5db5a9992a8025dd56ec3a9fc361c45d76f8395b (29 November 2026). Public source snapshot; runtime manifest 0.1.20, MCP registry manifest 0.1.13. Release-channel parity and runtime behavior not executed.

**Availability and status:** Public source snapshot; runtime manifest 0.1.20, MCP registry manifest 0.1.13. Release-channel parity and runtime behavior not executed.

**Supplied memory workflow:** Project ingestion, source retrieval, reviewed notes, refresh and coding-agent integration supply a coherent documented local memory workflow.

**Time and history:** Pinned docs and journal-wiring source implement separate validity/knowledge selectors for recorded graph history and reviewed structured-note revisions. Credit is confined to those objects and operations.

**Exact temporal semantics:** graph.as_of selects retained episode OR valid_at/known_at/branch. memory.search uses as_of and known_at over note revisions; validity intervals are half-open. Historical notes still require current source permission, review and freshness.

**Provenance:** File/line excerpts, source revisions, note evidence and memory_support coverage. Results explicitly do not claim semantic entailment verification.

**Identity resolution:** Code symbol identity plus explicitly supplied note names/aliases/scopes. Structured-note recall does not infer general entities or classify arbitrary documents.

**Corrections and invalidation:** Explicit supersedes with expected_revision atomically closes the older note interval; stale/inaccessible/conflicting targets fail. Code-bound memories become stale when relevant code changes.

**Permissions:** Repository/workspace read capabilities and current source access gate even historical retrieval; semantic scopes do not grant access.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. search_project_memory MCP, context tools and documented client setup/session hooks. Agent-proposed notes await review; no all-agent-consumption guarantee.

**Native functionality / integration boundary:** Packaged local memory system with SQLite journal and MCP; source-snapshot qualification applies. This is not a universal bitemporal graph database.

**Uncertainty and limits:** Manual graph.observe/graph.hyperedge and Git commit/ancestry recording are explicitly outside this source release. Lost pre-migration history is not reconstructed. Current eligibility means historical query may omit old inaccessible or stale notes. Runtime Cargo version 0.1.20 differs from MCP package manifest 0.1.13; no installed binary tested.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Separate valid-time and recorded/known-time selection within recorded graph episodes and structured notes (81–100 band).

**Evidence date:** 30 November 2026.

### Public sources

- [Graphicle repository](https://github.com/graphicle-ai/graphicle): Product boundary, install, memory, source citations and agent integrations.
- [Pinned historical graph contract](https://github.com/Graphicle-AI/graphicle/blob/5db5a9992a8025dd56ec3a9fc361c45d76f8395b/crates/graphicle/TEMPORAL_HISTORY.md): Episodes, source revisions, dual selectors and explicit unavailable operations.
- [Pinned structured-memory contract](https://github.com/Graphicle-AI/graphicle/blob/5db5a9992a8025dd56ec3a9fc361c45d76f8395b/crates/graphicle/STRUCTURED_MEMORY.md): Valid/known-time recall, evidence gates and atomic supersession.
- [Structured-memory runtime](https://github.com/Graphicle-AI/graphicle/blob/5db5a9992a8025dd56ec3a9fc361c45d76f8395b/crates/graphicle/src/structured_memory.rs): Reads repo_memory_revisions at known_at and applies current eligibility.
- [Temporal graph runtime](https://github.com/Graphicle-AI/graphicle/blob/5db5a9992a8025dd56ec3a9fc361c45d76f8395b/crates/graphicle/src/temporal_graph.rs): Selects recorded graph assertions using valid and recorded cutoffs.
- [MCP registry package manifest](https://github.com/Graphicle-AI/graphicle/blob/5db5a9992a8025dd56ec3a9fc361c45d76f8395b/server.json): Still declares 0.1.13; source and installation-channel versions must not be conflated.

Official mark source: https://raw.githubusercontent.com/Graphicle-AI/graphicle/5db5a9992a8025dd56ec3a9fc361c45d76f8395b/packaging/mcpb/icon.svg

## Graphiti · FW

Editorial coordinate: (78, 89).

**Evaluated offering:** Graphiti open-source temporal knowledge graph framework

**Company / maintainer:** Zep

**Edition, version and deployment:** Graphiti open-source temporal knowledge graph framework; Current official v4 documentation; implementation not executed

**Availability and status:** Current official v4 documentation; implementation not executed

**Supplied memory workflow:** Extraction, invalidation and hybrid retrieval form a coherent memory SDK; deployment still composes models and a graph backend.

**Time and history:** Documented bitemporal facts and historical retrieval justify upper-band placement.

**Exact temporal semantics:** Fact validity and system history are separate; this does not establish replay of every derived artifact.

**Provenance:** Episodes connect extracted facts to source inputs.

**Identity resolution:** Entity and edge deduplication/resolution in ingestion; model-assisted extraction and resolution can err.

**Corrections and invalidation:** Fact invalidation preserves temporal context.

**Permissions:** group_id is a partition/filter, not an authorization boundary. Current reference MCP README explicitly states no authentication or authorization.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. SDK returns retrieved facts; MCP tools expose memory operations. No evidence here that every agent actually consumed a given update.

**Native functionality / integration boundary:** Graphiti framework only; Neo4j, FalkorDB and Neptune capabilities are not inherited by their own chart points.

**Uncertainty and limits:** Documentation-based placement; extraction accuracy and full-view reproducibility untested.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Coherent memory SDK or lifecycle integration (61–80).

**Y band:** Separate validity and knowledge-time behavior, with coverage limits (81–100).

**Evidence date:** 30 November 2026.

### Public sources

- [Graphiti overview](https://help.getzep.com/v4/graphiti/getting-started/overview): Documents extraction, bitemporal modeling, invalidation, hybrid search and supported storage integrations.
- [Graphiti repository](https://github.com/getzep/graphiti): Memory framework, dependencies and source provenance.
- [Pinned search filters](https://github.com/getzep/graphiti/blob/343a7bb1fa950946a3c43ebbdf5bffeb00ff843e/graphiti_core/search/search_filters.py): Source inspected: created_at, valid_at, invalid_at and expired_at edge predicates.
- [Pinned edge model](https://github.com/getzep/graphiti/blob/343a7bb1fa950946a3c43ebbdf5bffeb00ff843e/graphiti_core/edges.py): Source inspected: four temporal edge fields and episode references.
- [Graphiti reference MCP server](https://github.com/getzep/graphiti/blob/main/mcp_server/README.md): Memory tools, groups and explicit reference-only security scope.

## HelixDB · DB

Editorial coordinate: (44, 38).

**Evaluated offering:** HelixDB database and documented memory modeling guidance; excludes separate Foundry offering

**Company / maintainer:** Helix DB, Inc.

**Edition, version and deployment:** HelixDB database and documented memory modeling guidance; excludes separate Foundry offering; Current public database and SDK documentation; not runtime-tested

**Availability and status:** Current public database and SDK documentation; not runtime-tested

**Supplied memory workflow:** Graph-scoped vector/BM25 retrieval, tenant filtering and lifecycle fields supply substantial memory infrastructure. Extraction, embeddings, ranking fusion and lifecycle policy remain application responsibilities.

**Time and history:** Documented timestamps, lifecycle fields and supersession guidance support partial application-managed history. A complete historical-validity contract was not established for the database offering.

**Exact temporal semantics:** Application-defined event/write timestamps and version edges; no automatic time model claimed.

**Provenance:** Source and entity edges are application-modeled.

**Identity resolution:** Schema/IDs and application extraction/resolution; model-generated identities are not native database behavior.

**Corrections and invalidation:** Guidance recommends retained supersession chains rather than silent replacement.

**Permissions:** Application queries can enforce tenant/source scope through indexed filters and traversal. Cloud sharing controls are excluded from this self-hosted/embedded point.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Typed SDKs and query interfaces are real integration surfaces. Runtime Cloud MCP and documentation MCP are distinct and are not treated as a complete memory service.

**Native functionality / integration boundary:** Typed database SDKs and atomic scoped retrieval; callers compute embeddings and combine rankings.

**Uncertainty and limits:** Some vendor guides are explicitly marked AI-written for SEO. Prefer current database FAQ; temporal implementation depth remains less certain than the documented modeling intent.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Substantial workflow components (41–60).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [HelixDB — The Database for AI Memory](https://www.helix-db.com/database): Current FAQ describes memory nodes, lifecycle/provenance edges, scoped graph/vector/BM25 retrieval and caller-owned embeddings.
- [How to Evaluate AI Agent Memory](https://www.helix-db.com/content/guides/how-to-evaluate-ai-agent-memory-longmemeval-and-locomo): Time ranges and supersession must be modeled by the application; proposes separate event/write times.
- [Agent memory graph vs vector store](https://www.helix-db.com/content/guides/agent-memory-graph-vs-vector-store-for-multi-hop-reasoning): Explicitly says temporal modeling is application-defined, using ordinary fields/indexes.
- [HelixDB repository](https://github.com/HelixDB/helix-db): Current v3-generation SDK and query boundary differs from archived HelixQL.
- [HelixDB releases](https://github.com/HelixDB/helix-db/releases): Direct current release lists CLI v3.7.0, 5be60bd, Docker v0.0.16; older cached snippets were superseded.

Official mark source: https://avatars.githubusercontent.com/u/189895202?s=60&v=4

## Hindsight · MS

Editorial coordinate: (92, 39).

**Evaluated offering:** Hindsight self-hosted memory API

**Company / maintainer:** Vectorize

**Edition, version and deployment:** Hindsight self-hosted memory API; Current official Vectorize repository documentation

**Availability and status:** Current official Vectorize repository documentation

**Supplied memory workflow:** Retain, recall and reflect APIs with scoped banks and consolidation form an integrated memory system.

**Time and history:** Event-time-aware ranking in one recall strategy is explicit; fused results are not constrained to the temporal window. No knowledge-time reconstruction credited.

**Exact temporal semantics:** temporal_window ranks memories overlapping the inferred event-time interval in a recall strategy; it does not hard-filter fused results. query_timestamp anchors relative time/recency, not a historical knowledge snapshot.

**Provenance:** Recall can return original chunks alongside distilled memories.

**Identity resolution:** Retain unifies entity name variations and builds entity/temporal/semantic/causal links; model extraction is not ground truth.

**Corrections and invalidation:** Observations are consolidated; historical revision semantics require further validation.

**Permissions:** Banks and tags provide scoping; tenant/auth configuration depends on deployment. Tag filters alone are not treated as an authorization guarantee.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. SDK/REST/CLI/MCP and documented integrations supply fact/context retrieval. Independently demonstrating universal agent consumption is outside this review.

**Native functionality / integration boundary:** Hindsight memory product; Vectorize's other offerings are excluded.

**Uncertainty and limits:** Out-of-window memories can return through fusion. Event-time relevance is different from reconstructing what the system knew before a correction.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Hindsight README](https://github.com/vectorize-io/hindsight/blob/main/README.md): Defines memory banks and retain/recall/reflect workflow.
- [Hindsight retrieval](https://github.com/vectorize-io/hindsight/blob/main/skills/hindsight-docs/references/developer/retrieval.md): Specifies temporal-window selection, fusion and source-chunk expansion.
- [Recall API](https://hindsight.vectorize.io/developer/api/recall): Explicitly states temporal_window ranks rather than filters; out-of-window results may be returned.
- [Hindsight repository](https://github.com/vectorize-io/hindsight): Product identity, self-hosted service and clients.
- [Retain architecture](https://hindsight.vectorize.io/developer/retain): Extraction and entity/temporal links.
- [Documents API](https://hindsight.vectorize.io/developer/api/documents): Same-ID replacement and history limits.

Official mark source: https://raw.githubusercontent.com/vectorize-io/hindsight/c828c7e41527d0c4916cac0ba2b56334fed4a79d/hindsight-docs/static/img/icons/hindsight.png

## JanusGraph · DB

Editorial coordinate: (14, 31).

**Evaluated offering:** JanusGraph with configured user transaction logging

**Company / maintainer:** JanusGraph project

**Edition, version and deployment:** JanusGraph with configured user transaction logging; Currently documented open-source distributed graph database.

**Availability and status:** Currently documented open-source distributed graph database.

**Supplied memory workflow:** A graph persistence/query foundation with pluggable backends; application authors supply memory ingestion and recall behavior.

**Time and history:** User transaction logs enable change processing/replay, but do not themselves expose fact-validity or bitemporal graph queries.

**Exact temporal semantics:** Change records can feed forensic processing and downstream consumers.

**Provenance:** Application graph data can record evidence; mutation logs record database changes.

**Identity resolution:** Graph identifiers, schema constraints and application logic; no generic semantic entity resolution credited.

**Corrections and invalidation:** Configured user logging captures mutations. Consumers must handle repeated delivery and processing-order limits.

**Permissions:** Gremlin Server supports configurable HTTP Basic and SASL authentication. Fine-grained memory/tenant authorization was not separately qualified.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Gremlin/query interfaces and log-processing APIs are documented; no integrated agent-memory lifecycle was qualified.

**Native functionality / integration boundary:** User transaction logs are distinct from the internal write-ahead log; logging is not assumed enabled for every application.

**Uncertainty and limits:** Moderate confidence; backend/log configuration affects operational behavior and custom historical materializations.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [JanusGraph Documentation](https://docs.janusgraph.org/): JanusGraph provides distributed property-graph storage and Gremlin traversal over pluggable persistence/index systems.
- [Transaction Log](https://docs.janusgraph.org/advanced-topics/transaction-log/): User logs support change processing from a time position; delivery and processor ordering require care.
- [JanusGraph Bus](https://docs.janusgraph.org/advanced-topics/janusgraph-bus/): Application change logging and triggers are distinct from internal transactional recovery mechanisms.
- [JanusGraph releases](https://github.com/JanusGraph/janusgraph/releases): 1.2.0 release, repository commit 5e3e7bc, and supported storage versions.
- [Advanced schema](https://docs.janusgraph.org/master/schema/advschema/): TTL provides expiration rather than historical recall.
- [JanusGraph Server](https://docs.janusgraph.org/operations/server/): Configurable HTTP Basic/SASL authentication.

Official mark source: https://avatars.githubusercontent.com/u/23411090?s=60&v=4

## MegaMemory · MS

Editorial coordinate: (84, 28).

**Evaluated offering:** MegaMemory local coding-agent project memory

**Company / maintainer:** 0xK3vin / open-source project

**Edition, version and deployment:** MegaMemory local coding-agent project memory; Current public repository; replacement for archived rawcontext Engram

**Availability and status:** Current public repository; replacement for archived rawcontext Engram

**Supplied memory workflow:** MCP tools, local persistence, embeddings, editor setup and explorer provide a packaged project-memory workflow.

**Time and history:** Soft-delete history and branch conflict records provide partial history.

**Exact temporal semantics:** Current concepts plus preserved removal history; no documented dual-time historical-read contract.

**Provenance:** Concepts can carry file references supplied by the coding agent.

**Identity resolution:** Agent-defined concept IDs and merge conflict handling by ID. The agent acts as indexer; no automatic entity-resolution pipeline implied.

**Corrections and invalidation:** Updates regenerate embeddings; merge conflicts are resolved against current source.

**Permissions:** Local project SQLite path and MCP process boundary. A multi-user permission system was not documented in the evaluated package.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Nine MCP tools and installer configurations for coding clients; durable recall across sessions is documented, not all-agent update acknowledgement.

**Native functionality / integration boundary:** Agent supplies conceptual extraction; product is not an AST/code-symbol index.

**Uncertainty and limits:** Agent-authored concepts depend on workflow discipline; historical-state reconstruction unestablished.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [MegaMemory official repository](https://github.com/0xK3vin/MegaMemory): Documents local memory loop, update/removal tools, integrations and merge behavior.
- [Pinned SQLite persistence](https://github.com/0xK3vin/MegaMemory/blob/e0bb3c270d7fb4f6f280ae4685e0c538eb225d93/src/db.ts): Source inspected: current concept update and soft-delete fields.
- [Pinned MCP tool implementation](https://github.com/0xK3vin/MegaMemory/blob/e0bb3c270d7fb4f6f280ae4685e0c538eb225d93/src/tools.ts): Source inspected: supported retrieval, update, delete and conflict operations.

## Memgraph Context Graph · FW

Editorial coordinate: (86, 48).

**Evaluated offering:** Memgraph Context Graph: supported-agent hooks, recall, and opt-in shared memory backed by Memgraph

**Company / maintainer:** Memgraph

**Edition, version and deployment:** Memgraph Context Graph: supported-agent hooks, recall, and opt-in shared memory backed by Memgraph; Currently documented first-party installable memory product; deployment is not limited to a managed service.

**Availability and status:** Currently documented first-party installable memory product; deployment is not limited to a managed service.

**Supplied memory workflow:** Supplies session recording, cross-session recall and an opt-in shared memory backend for supported agents.

**Time and history:** Memory files retain 20 versions as graph nodes; this is narrower than graph-wide bitemporal fact semantics.

**Exact temporal semantics:** Session context plus bounded memory-file revision history.

**Provenance:** Recall is grounded in recorded sessions; project-scoped memory is stored separately.

**Identity resolution:** GLiNER2 extracts entities and reconciliation connects recurring people/things across sessions. Project identity is derived from git origin or directory fallback.

**Corrections and invalidation:** Edits check prior text and fail on concurrent changes; previous file contents are retained.

**Permissions:** User/project paths and retrieval scopes are documented. Enterprise spaces are distinct; scope metadata must not be interpreted as a proven security boundary.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Documented hooks and MCP tools for coding agents capture interactions and deliver recall/resume context. This was documentation-qualified, not executed here.

**Native functionality / integration boundary:** The point is Context Graph, not a claim that the bare Memgraph database automatically implements these workflows.

**Uncertainty and limits:** Medium-high confidence. Versioning scope is memory files; no graph-wide valid-time/knowledge-time contract is inferred.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** User-queryable historical versions within a stated scope (41–60).

**Evidence date:** 30 November 2026.

### Public sources

- [AI memory / Context Graph](https://memgraph.com/docs/ai-ecosystem/ai-memory): First-party setup records agent sessions and provides recall, with optional shared memory and custom-agent integration.
- [Recall and memory](https://memgraph.com/docs/ai-ecosystem/ai-memory/recall-and-memory): Memory supports file operations, project/user scopes, optimistic text checks, and the last 20 versions stored as MemoryVersion nodes.
- [Context graph schema](https://memgraph.com/docs/ai-ecosystem/ai-memory/graph): Source-message links, entity reconciliation and project/user keys.

Official mark source: https://avatars.githubusercontent.com/u/17707542?s=60&v=4

## NebulaGraph · DB

Editorial coordinate: (16, 17).

**Evaluated offering:** NebulaGraph core database, 3.8 documentation

**Company / maintainer:** NebulaGraph

**Edition, version and deployment:** NebulaGraph core database, 3.8 documentation; Documented distributed graph database; evaluation is pinned to the cited 3.8 core contract.

**Availability and status:** Documented distributed graph database; evaluation is pinned to the cited 3.8 core contract.

**Supplied memory workflow:** Supplies distributed graph storage and nGQL operations; an agent-memory lifecycle is an application layer in this scope.

**Time and history:** Time properties and TTL expiration support current-state management; expiration removes visibility rather than preserving historical assertions.

**Exact temporal semantics:** TTL filters expired data and eventual compaction reclaims it.

**Provenance:** Source relationships are application-defined graph data.

**Identity resolution:** Explicit vertex identifiers and application entity modeling; semantic resolution pipeline not qualified.

**Corrections and invalidation:** CRUD and TTL change the visible graph; retaining earlier facts requires explicit modeling.

**Permissions:** Built-in GOD/ADMIN/DBA/USER/GUEST roles apply to graph-space permissions; no custom roles in the reviewed 3.8 documentation.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. nGQL clients/connectors support applications. No end-to-end memory delivery qualification or transfer from a newer edition.

**Native functionality / integration boundary:** Core database only; separate enterprise products, partner frameworks and bespoke applications are not credited.

**Uncertainty and limits:** Moderate confidence in scoped primitives; low placement is not a claim that temporal schemas are impossible.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Current-state emphasis (0–20).

**Evidence date:** 30 November 2026.

### Public sources

- [What is NebulaGraph?](https://docs.nebula-graph.io/3.8.0/1.introduction/1.what-is-nebula-graph/): The core product is a distributed graph database with typed graph data and nGQL operations.
- [TTL](https://docs.nebula-graph.io/3.8.0/3.ngql-guide/8.clauses-and-options/ttl-options/): TTL governs expiration, query filtering and later deletion; it is not retained historical graph state.
- [NebulaGraph Community releases](https://github.com/vesoft-inc/nebula/releases): 3.8.0 release and fa92893 commit boundary.
- [nGQL cheat sheet](https://docs.nebula-graph.io/3.8.0/2.quick-start/6.cheatsheet-for-ngql/): Current graph insert/update/upsert/delete operations.
- [Date and time](https://docs.nebula-graph.io/3.8.0/3.ngql-guide/3.data-types/4.date-and-time/): Temporal scalar types in Community 3.8.
- [Roles and privileges](https://docs.nebula-graph.io/3.8.0/7.data-security/1.authentication/3.role-list/): Built-in role model within graph spaces.

Official mark source: https://docs-cdn.nebula-graph.com.cn/figures/favicon.ico

## Neo4j Agent Memory · FW

Editorial coordinate: (78, 65).

**Evaluated offering:** Neo4j Agent Memory Python SDK 0.8.0 via Bolt; NAMS is a different backend

**Company / maintainer:** Neo4j

**Edition, version and deployment:** Neo4j Agent Memory Python SDK 0.8.0 via Bolt; NAMS is a different backend; Neo4j Labs; maintained but not officially supported

**Availability and status:** Neo4j Labs; maintained but not officially supported

**Supplied memory workflow:** The SDK supplies conversation, entity, recorded-action and context interfaces, with extraction and framework integration; the application still wires model use.

**Time and history:** The Bolt preference API preserves superseded preferences and supports an as_of selector over valid_from/valid_until. This supports explicit validity retrieval within preferences, without establishing whole-graph or independent knowledge-time replay.

**Exact temporal semantics:** get_preferences_for(as_of=...) selects a preference validity interval; supersede_preference preserves the old preference. add_fact validity fields do not imply an as-of selector for every fact API.

**Provenance:** Messages link to entities and recorded steps/tool calls.

**Identity resolution:** Extraction and deduplication are framework features; entities can be shared across sessions/users. Exact behavior depends on chosen extraction/backend configuration.

**Corrections and invalidation:** Preference supersession retains the previous node and bounds validity. Broader dependency propagation and historical context replay are not established.

**Permissions:** Bolt credentials/database privileges plus framework scopes. Current backend-capability docs warn that search_messages session_id is not applied in Cypher; scoping is not a security guarantee.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Python integrations and MCP/context APIs are documented. The calling application must actually inject recalled content; no end-to-end behavior was independently run.

**Native functionality / integration boundary:** Evaluated separately from Neo4j Database; Bolt exposes capabilities that NAMS may not.

**Uncertainty and limits:** Neo4j Labs support boundary remains. Preference validity history is scoped; two independently selectable temporal axes and complete historical context reconstruction are not established. No runtime test in this review.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Coherent memory SDK or lifecycle integration (61–80).

**Y band:** Explicit valid-time history within the preference interface (61–80 band).

**Evidence date:** 30 November 2026.

### Public sources

- [Neo4j Agent Memory](https://neo4j.com/labs/agent-memory/): Three memory types, SDK routes and Labs support status.
- [Backend capabilities and data scope](https://neo4j.com/labs/agent-memory/reference/backend-capabilities/): Bolt and NAMS have distinct operation boundaries.
- [Graph memory architecture](https://neo4j.com/labs/agent-memory/explanation/graph-architecture/): Timestamped messages, source relationships and application-owned query models.
- [Long-term preference API](https://neo4j.com/labs/agent-memory/reference/api/long-term-preferences/): Documents get_preferences_for(as_of), validity intervals, and preserved superseded preferences.
- [Long-term entities API](https://neo4j.com/labs/agent-memory/reference/api/long-term-entities/): Entity/fact/relationship API boundaries and temporal fields.
- [Agent Memory repository](https://github.com/neo4j-labs/agent-memory): Public source, Apache-2.0 and current release-family boundary.

Official mark source: https://avatars.githubusercontent.com/u/201120?s=60&v=4

## Neo4j DBMS · DB

Editorial coordinate: (28, 28).

**Evaluated offering:** Neo4j DBMS Enterprise / eligible AuraDB tiers, with first-party GraphRAG building aids; Agent Memory SDK excluded

**Company / maintainer:** Neo4j

**Edition, version and deployment:** Neo4j DBMS Enterprise / eligible AuraDB tiers, with first-party GraphRAG building aids; Agent Memory SDK excluded; Currently documented commercial database; CDC availability depends on edition and tier.

**Availability and status:** Currently documented commercial database; CDC availability depends on edition and tier.

**Supplied memory workflow:** A graph database with supported GraphRAG construction/retrieval aids; application authors still compose the agent-memory lifecycle.

**Time and history:** Temporal properties and Enterprise CDC expose time values and mutations, rather than an automatic fact-history contract.

**Exact temporal semantics:** Date/time properties plus downstream change capture; application schema determines valid-time semantics.

**Provenance:** GraphRAG examples connect entities and chunks to documents; application-defined evidence graph.

**Identity resolution:** Database identifiers and constraints are building blocks; semantic entity extraction/resolution belongs to an added application or framework.

**Corrections and invalidation:** CRUD mutations can appear in CDC; retained historical assertions require an explicit application design.

**Permissions:** Enterprise supports database/graph privileges through GRANT, DENY and REVOKE. User/session memory scopes are application data, not automatically created by the DB.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Official drivers and query interfaces deliver graph results. A separate memory framework can use them; no agent workflow was executed in this review.

**Native functionality / integration boundary:** Do not transfer capabilities from the separately plotted Neo4j Agent Memory SDK. Aura management-API quotas are not Cypher throughput limits.

**Uncertainty and limits:** Moderate confidence in editorial position. CDC is edition-dependent; custom temporal schemas can exceed this baseline.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** First-party building aids and guidance (21–40).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Change Data Capture](https://neo4j.com/docs/cdc/current/): CDC exposes node/relationship creation, updates and deletion for downstream processing, on specified Enterprise/Aura tiers.
- [Temporal values](https://neo4j.com/docs/cypher-manual/current/values-and-types/temporal/): Native date/time/duration values can be stored on nodes and relationships; property types alone do not promise historical fact retention.
- [GraphRAG](https://neo4j.com/labs/genai-ecosystem/graphrag/): Official building guidance connects documents, chunks and extracted entities for graph retrieval.
- [CDC on self-managed Neo4j](https://neo4j.com/docs/cdc/current/get-started/self-managed/): CDC must be enabled; DIFF/FULL before-and-after representations and continuity constraints.
- [Manage privileges](https://neo4j.com/docs/operations-manual/current/authentication-authorization/manage-privileges/): Enterprise database and graph access controls.
- [Database release notes](https://neo4j.com/release-notes/database/): 2026.10.2 release establishes evaluated current release family.

Official mark source: https://avatars.githubusercontent.com/u/201120?s=60&v=4

## PuppyGraph + SCD2 · DB

Editorial coordinate: (28, 68).

**Evaluated offering:** PuppyGraph 1.20 family querying source-retained SCD2 tables with temporal mappings

**Company / maintainer:** PuppyGraph

**Edition, version and deployment:** PuppyGraph 1.20 family querying source-retained SCD2 tables with temporal mappings; Current documentation and November 2026 releases.

**Availability and status:** Current documentation and November 2026 releases.

**Supplied memory workflow:** Graph query engine plus first-party AI/schema tools provides building aids; source and agent-memory lifecycle remain external.

**Time and history:** Native SnapShotTime queries filter node/edge versions by effective/expiration windows in mapped SCD2 history.

**Exact temporal semantics:** Exposed validity intervals and historical time slices depend on retained source rows.

**Provenance:** Graph entities map to underlying tables; claim-level source evidence requires application modeling.

**Identity resolution:** Graph identifiers come from table keys/mappings; semantic entity consolidation is handled by the source pipeline/application.

**Corrections and invalidation:** Source-system SCD2 maintenance determines retained corrections; PuppyGraph reads the mapped history.

**Permissions:** RBAC/SSO and row-level entitlements can apply to source scans and traversals when configured. Coverage must be defined for each source table.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Documented graph query/MCP integration supports agents. No automatic memory lifecycle or independent end-to-end test was credited.

**Native functionality / integration boundary:** A temporal query engine over external history, not automatic history capture or an inferred bitemporal memory product.

**Uncertainty and limits:** High confidence in SCD2 query support. Timestamp formats/configuration matter; two independent temporal axes are not established.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** First-party building aids and guidance (21–40).

**Y band:** Explicit fact validity or reconstructed state timelines (61–80).

**Evidence date:** 30 November 2026.

### Public sources

- [Work With SCD2 Table](https://docs.puppygraph.com/reference/work-with-scd2/): Effective/expiration mappings support historical node/edge queries using SnapShotTime. Current-flag-only mappings do not enable past-time queries.
- [AI Integrations](https://docs.puppygraph.com/ai/ai-integrations/): First-party integrations help agents connect sources, build schemas and inspect the resulting graph.
- [PuppyGraph releases](https://docs.puppygraph.com/releases/): The 1.20 release family is documented in November 2026.
- [Row-level security](https://docs.puppygraph.com/security/row-level-security/): Entitlement filters applied to source reads/traversals; per-source configuration matters.
- [Graph modeling](https://docs.puppygraph.com/modeling/): External source-table mapping defines the graph.

Official mark source: https://avatars.githubusercontent.com/u/131501899?s=200&v=4

## Raphtory · DB

Editorial coordinate: (17, 75).

**Evaluated offering:** Raphtory temporal graph engine for Rust/Python, including event and persistent graph semantics

**Company / maintainer:** Pometry

**Edition, version and deployment:** Raphtory temporal graph engine for Rust/Python, including event and persistent graph semantics; Current public v0.17 documentation

**Availability and status:** Current public v0.17 documentation

**Supplied memory workflow:** Temporal graph ingestion, views and analysis are powerful foundations. A supplied extraction/consolidation/recall agent-memory workflow is not documented in this evaluated engine.

**Time and history:** Native temporal graphs expose update histories, event windows and persistent state until deletion. A separate knowledge-time axis is not established.

**Exact temporal semantics:** EventGraph models discrete events; PersistentGraph models ongoing state; at/window views inspect their timelines.

**Provenance:** Node/edge update histories retain ordered temporal events; source evidence must be modeled separately.

**Identity resolution:** Node identifiers; semantic entity matching not assumed.

**Corrections and invalidation:** Updates and deletions are represented within graph timelines; application decides how a late correction affects domain interpretation.

**Permissions:** Embedded/library access and deployment controls; fine-grained policy not assessed.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Python/Rust temporal views can be queried by applications; no memory service contract credited.

**Native functionality / integration boundary:** Temporal graph engine/library, categorized as a data foundation rather than an integrated memory product.

**Uncertainty and limits:** Event ordering and history must not be relabeled as independent valid/system-time bitemporality.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Explicit fact validity or reconstructed state timelines (61–80).

**Evidence date:** 30 November 2026.

### Public sources

- [Raphtory 5-Minute Quickstart](https://www.raphtory.com/v0.17/docs/getting-started/quickstart): Rust/Python temporal graph engine and application setup.
- [Time semantics](https://www.raphtory.com/v0.17/docs/persistent-graph): Event versus persistent graph state and temporal view semantics.
- [History](https://docs.raphtory.com/v0.17/docs/querying/history): Node and edge histories expose timestamps plus ordered event identifiers.
- [Time semantics](https://docs.raphtory.com/v0.17/docs/persistent-graph): Explicit event/persistent history and node/deletion limitations.
- [Raphtory releases](https://github.com/Pometry/Raphtory/releases): Time semantics changes and valid/active distinction.

Official mark source: https://avatars.githubusercontent.com/u/67148275?s=200&v=4

## Redis Agent Memory · MS

Editorial coordinate: (94, 29).

**Evaluated offering:** Redis Iris Agent Memory service

**Company / maintainer:** Redis

**Edition, version and deployment:** Redis Iris Agent Memory service; Current service; GA announced November 4, 2026

**Availability and status:** Current service; GA announced November 4, 2026

**Supplied memory workflow:** Session capture, summarization, extraction, scoped recall and memory updates form an integrated service.

**Time and history:** Retrievable retained sessions and explicit event/storage chronology earn bounded retained-history credit. Revisioned source provenance alone does not establish historical memory-state retrieval.

**Exact temporal semantics:** Retained session events expose event/storage times and retrievable conversation content, bounded by TTL and summarization. Mutable long-term memory revision tokens implement concurrency checks, not an as-of memory-state selector.

**Provenance:** Agent Memory MemoryETL records immutable document/extractor revisions, source/ingestion identity, chunks or optional UTF-8 spans, and forward/reverse evidence links. Reverse source lookup is document-only. Extraction evidence does not prove entailment; source bytes can be removed while provenance remains.

**Identity resolution:** Stable owner/session/namespace IDs supplied by application; semantic extraction into memory types is separate from generalized entity resolution.

**Corrections and invalidation:** expectedRevision protects conditional writes. ETL-managed content is protected from generic overwrite; a new source revision does not promise removal of every older memory. TTL and summarization affect retained content.

**Permissions:** Store API key plus application authorization of each memory request. Owner/namespace filters do not replace access checks.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. remember/recall and as_prompt plus REST/CLI/MCP are documented. No cross-agent consumption or downstream invalidation guarantee assumed.

**Native functionality / integration boundary:** Agent Memory only, without importing other Iris services' features.

**Uncertainty and limits:** API v1 and documented SDK range are not a pinned running-service build. No general as-of memory state or downstream consumption invalidation established; conditional HTTP fields are not all exposed by the Python SDK.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Redis Agent Memory](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/): Documents integrated session and long-term memory workflow.
- [Long-term memory](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/long-term-memory/): Details mutable records, timestamps, conditional writes, TTL and API limitations.
- [Redis Iris expansion announcement](https://redis.io/press/redis-expands-redis-iris-to-give-ai-agents-the-memory-context-and-messaging-they-need-to-get-to-production/): Identifies current Agent Memory availability.
- [MemoryETL](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/memory-etl/): Source/extractor revisions, evidence APIs and explicit supersession/entailment limitations.
- [Sessions](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/sessions/): Retained content, event/storage time, TTL and summarization boundaries.
- [Agent Memory deployment](https://redis.io/docs/latest/operate/iris/agent-memory/): Managed Cloud and self-managed Kubernetes options.
- [Pinned official Sessions documentation](https://github.com/redis/docs/blob/159bc5e00cd160f75acc410d81cb0ab4b5a7cda4/content/develop/ai/context-engine/agent-memory/sessions/_index.md): Source pin for retained session message retrieval, createdAt/systemTimestamp, TTL and summarization limits. This is a documentation commit, not a service release.
- [Pinned official MemoryETL documentation](https://github.com/redis/docs/blob/159bc5e00cd160f75acc410d81cb0ab4b5a7cda4/content/develop/ai/context-engine/agent-memory/memory-etl.md): Source pin for immutable revision identity, source evidence cleanup and non-automatic memory supersession. Does not establish historical memory-state selection.

Official mark source: https://avatars.githubusercontent.com/u/1529926?s=512&v=4

## Relate · DB

Editorial coordinate: (47, 83).

**Evaluated offering:** Relate embedded database with first-party agent-memory, bitemporal-decision and provenance recipes

**Company / maintainer:** Relate

**Edition, version and deployment:** Relate embedded database with first-party agent-memory, bitemporal-decision and provenance recipes; Public database, executable cookbook and SDKs; recipes inspected, not independently executed

**Availability and status:** Public database, executable cookbook and SDKs; recipes inspected, not independently executed

**Supplied memory workflow:** Agent-oriented SDK/MCP surfaces and concrete recall, correction and audit recipes supply substantial workflow components. The application still assembles and runs the memory agent.

**Time and history:** Executable first-party composition distinguishes valid and record intervals and queries late corrections, rejected decisions and historical beliefs. Credit applies to this declared recipe stack.

**Exact temporal semantics:** Cypher application schema uses validFrom/validTo and recordedAt/closedAt. This is documented composition, not automatic engine-wide bitemporal enforcement.

**Provenance:** Companion recipe records tool calls and TOUCHED links beside memory, including read/write outcomes.

**Identity resolution:** Not separately established for this evaluated offering in the compact source record.

**Corrections and invalidation:** Close prior decisions, link replacements with SUPERSEDES and record rejecting reviews; retain history.

**Permissions:** Not separately established for this evaluated offering in the compact source record.

**Agent-delivery evidence:** No agent input delivery or correct agent use was independently observed in this review.

**Native functionality / integration boundary:** Embedded graph engine plus published application recipes and agent skill; deployment and temporal write discipline remain caller-owned.

**Uncertainty and limits:** High temporal placement requires adopting the documented schema and queries. Generic Relate graphs do not automatically acquire those guarantees.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Substantial workflow components (41–60).

**Y band:** Separate validity and knowledge-time behavior, with coverage limits (81–100).

**Evidence date:** 30 November 2026.

### Public sources

- [Know what an agent believed, and when](https://relatedb.ai/cookbook/bitemporal-decisions/): Runnable valid/record-time decision ledger with correction, rejection and as-of examples.
- [Audit where an agent's memories came from](https://relatedb.ai/cookbook/tool-call-provenance/): First-party tracer records memory writes/reads and tool-call lineage.
- [Pick up where the last session left off](https://relatedb.ai/cookbook/agent-memory/): Cross-session facts/decisions, replacement and recall recipe.
- [Relate — The Embedded, Agent-Native Graph Database](https://neo4j.com/labs/genai-ecosystem/relate/): Documents embedded Rust engine, Cypher, language bindings and optional MCP/Bolt/HTTP surfaces.

Official mark source: https://relatedb.ai/favicon.svg

## RushDB · DB

Editorial coordinate: (65, 63).

**Evaluated offering:** RushDB with first-party native memory adapters, event contract and temporal modeling recipe

**Company / maintainer:** RushDB

**Edition, version and deployment:** RushDB with first-party native memory adapters, event contract and temporal modeling recipe; Current public docs updated November 2026; integration behavior documented, not independently tested

**Availability and status:** Current public docs updated November 2026; integration behavior documented, not independently tested

**Supplied memory workflow:** Native agent adapters supply recall/persistence hooks and a shared memory schema with scoping, idempotency and supersession. This exceeds database-only primitives.

**Time and history:** Published state/event composition retains versions, uses effective-since times and reconstructs past state. Separate knowledge-time validity is not established.

**Exact temporal semantics:** Application-modeled STATE/EVENT history plus first-party memory-fact supersession; no native universal bitemporal contract.

**Provenance:** Memory event contract includes source identity, provenance, trust/origin classes and visibility.

**Identity resolution:** Not separately established for this evaluated offering in the compact source record.

**Corrections and invalidation:** Adapters create new active facts, deactivate predecessors and retain supersedesFactId; temporal recipe appends states/events transactionally.

**Permissions:** Not separately established for this evaluated offering in the compact source record.

**Agent-delivery evidence:** No agent input delivery or correct agent use was independently observed in this review.

**Native functionality / integration boundary:** Placement includes supported native adapters; an MCP-only connection does not automatically provide the same lifecycle.

**Uncertainty and limits:** Embedding readiness is asynchronous. Tenant isolation and per-record scope have different boundaries. Temporal composition must be adopted explicitly.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Coherent memory SDK or lifecycle integration (61–80).

**Y band:** Explicit fact validity or reconstructed state timelines (61–80).

**Evidence date:** 30 November 2026.

### Public sources

- [Agent memory overview](https://docs.rushdb.com/learn/agent-memory/): Graph records, schema discovery, vectors and scoped retrieval supply memory building blocks.
- [Agent memory quickstart](https://docs.rushdb.com/learn/agent-memory/quickstart/): Native OpenClaw/Hermes adapters add lifecycle behavior beyond MCP alone.
- [Agent memory event contract](https://docs.rushdb.com/learn/agent-memory/event-contract/): Canonical scoped facts/episodes, idempotent IDs, provenance and retained supersession.
- [Temporal graphs — Modeling state and event time together](https://docs.rushdb.com/learn/tutorials/graph-modeling/temporal-graphs/): Executable state/event pattern with effective-since timestamps and historical reconstruction.

Official mark source: https://rushdb.com/favicon.svg

## SelfGraph · FW

Editorial coordinate: (77, 84).

**Evaluated offering:** SelfGraph Python/TypeScript graph memory SDK

**Company / maintainer:** HydraDB / hydra-db

**Edition, version and deployment:** SelfGraph Python/TypeScript graph memory SDK; Current public main branch; implementation not executed

**Availability and status:** Current public main branch; implementation not executed

**Supplied memory workflow:** A coherent extraction, ontology and retrieval SDK over selectable graph backends.

**Time and history:** Separate as_of and known_at selectors support bitemporal reads, with explicit coverage limits.

**Exact temporal semantics:** Valid-time and knowledge-time reads cover versioned relations, preferences, source passages and recorded certification.

**Provenance:** Source versions and passages are retained when supplied during insertion.

**Identity resolution:** Derived IDs, name/alias matching, optional LLM-confirmed resolution; merges/unmerges available but not rewound by known_at.

**Corrections and invalidation:** Retirement and revision history supports backdated corrections.

**Permissions:** Namespaces provide scope; database/hosting authorization remains separate. Raw Cypher accesses physical backend layout.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. SDK, CLI and MCP expose context retrieval with token budget. No independent proof of all agents receiving updates.

**Native functionality / integration boundary:** SDK behavior across supported adapters; no backend feature transfer.

**Uncertainty and limits:** Deletes, merges/unmerges, decay, decision edits and changed entity properties are not undone by known_at.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Coherent memory SDK or lifecycle integration (61–80).

**Y band:** Separate validity and knowledge-time behavior, with coverage limits (81–100).

**Evidence date:** 30 November 2026.

### Public sources

- [SelfGraph repository](https://github.com/hydra-db/selfgraph): Documents SDK, extraction, ontology and integration surface.
- [SelfGraph retrieval](https://github.com/hydra-db/selfgraph/blob/main/docs/retrieval.md): Specifies both time selectors and historical-read limitations.
- [Pinned retrieval contract](https://github.com/hydra-db/selfgraph/blob/cf6e95bce88b27fe07f6f274d9cecd74600c8f86/docs/retrieval.md): Exact as_of/known_at semantics and historical exclusions.
- [Pinned source ingestion](https://github.com/hydra-db/selfgraph/blob/cf6e95bce88b27fe07f6f274d9cecd74600c8f86/docs/inserting.md): Source versions and replacement/evidence behavior.
- [Schema and contradiction policies](https://github.com/hydra-db/selfgraph/blob/main/docs/schema.md): Warn, supersede and LLM behavior; certified/source-retirement rules.

Official mark source: https://raw.githubusercontent.com/hydra-db/selfgraph/cf6e95bce88b27fe07f6f274d9cecd74600c8f86/assets/logo.png

## Stardog · DB

Editorial coordinate: (24, 37).

**Evaluated offering:** Stardog database with transaction logging; excludes separately scoped Voicebox preview

**Company / maintainer:** Stardog

**Edition, version and deployment:** Stardog database with transaction logging; excludes separately scoped Voicebox preview; Current public Stardog documentation; transaction-log facilities documented since version 12.0

**Availability and status:** Current public Stardog documentation; transaction-log facilities documented since version 12.0

**Supplied memory workflow:** Knowledge-graph query, virtualization and reasoning are application-building aids. This evaluated database profile does not include Voicebox's agent orchestration.

**Time and history:** Inspectable transaction updates and backup/log replay preserve recoverable change history. Point-in-time recovery is distinct from direct historical fact queries.

**Exact temporal semantics:** Transaction UUID/time logs and configured retention; replay onto a backup reconstructs earlier database state.

**Provenance:** Transaction and query logs provide operational audit; evidence-level provenance remains modeled.

**Identity resolution:** Not separately established for this evaluated offering in the compact source record.

**Corrections and invalidation:** Updates are captured when transaction logging is enabled; retained slices enable replay.

**Permissions:** Not separately established for this evaluated offering in the compact source record.

**Agent-delivery evidence:** No agent input delivery or correct agent use was independently observed in this review.

**Native functionality / integration boundary:** Database tools and administrative history; no automatic memory consolidation asserted.

**Uncertainty and limits:** Standalone transaction logging is disabled by default. Older versioning discussions do not establish current bitemporal support.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** First-party building aids and guidance (21–40).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Stardog Documentation](https://docs.stardog.com/): Database query/search, virtualization, inference and constraints are documented product surfaces.
- [Transaction Logs](https://docs.stardog.com/operating-stardog/database-administration/transaction-logs): Current inspect/replay APIs, transaction updates and retention/configuration limits.
- [Point-in-Time Recovery](https://docs.stardog.com/tutorials/point-in-time-recovery): Restore a full backup and replay contiguous transaction-log slices to a chosen point.

Official mark source: https://www.stardog.com/img/safari-pinned-tab.svg

## SurrealDB / SurrealKV · DB

Editorial coordinate: (18, 58).

**Evaluated offering:** SurrealDB with versioned SurrealKV enabled; SurrealMX explicitly excluded

**Company / maintainer:** SurrealDB

**Edition, version and deployment:** SurrealDB with versioned SurrealKV enabled; SurrealMX explicitly excluded; Currently documented versioned datastore configuration.

**Availability and status:** Currently documented versioned datastore configuration.

**Supplied memory workflow:** The scoped offering is a database with graph/document query primitives, not a complete agent-memory workflow.

**Time and history:** VERSION queries expose retained record states at past write times; this is stronger than timestamps but does not itself establish two independent temporal dimensions.

**Exact temporal semantics:** Write-time record history and point-in-time table queries require versioned SurrealKV.

**Provenance:** Source attribution remains application data.

**Identity resolution:** Record IDs and schema/query logic; no general memory entity-resolution pipeline credited.

**Corrections and invalidation:** Version-enabled writes preserve prior record states for historical queries; changefeeds provide separately configured write history.

**Permissions:** Table/field/record permission rules are documented; system-user authorization is handled by roles and is distinct from record-user filtering.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. SDK/query interfaces can deliver historical graph data to an agent. No end-to-end memory workflow was executed or credited.

**Native functionality / integration boundary:** Current reference says SurrealMX rejects versioned queries; older SurrealMX marketing claims must not override that contract.

**Uncertainty and limits:** High confidence in current backend restriction. No valid-time plus knowledge-time semantics are inferred from VERSION alone.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** User-queryable historical versions within a stated scope (41–60).

**Evidence date:** 30 November 2026.

### Public sources

- [SELECT / VERSION clause](https://surrealdb.com/docs/reference/query-language/statements/select): Versioned SurrealKV supports historical record-state queries. Current docs explicitly state SurrealMX does not support them.
- [SurrealDB Book, chapter 14](https://surrealdb.com/learn/book/chapter-14): Historical queries depend on a version-capable backend; the database exposes record and graph modeling primitives.
- [Changefeeds](https://surrealdb.com/docs/learn/querying/real-time/changefeeds): Opt-in changefeeds retain writes for downstream consumption under configured retention.
- [SurrealDB releases](https://surrealdb.com/releases): 4.0.1 released November 9, 2026.
- [VERSION graph traversal issue](https://github.com/surrealdb/surrealdb/issues/7245): Earlier 3.0.5 traversal limitation closed as completed April 14, 2026, through #7198.
- [VERSION schema lookup and traversal work](https://github.com/surrealdb/surrealdb/pull/7198): Fix propagates VERSION through relevant graph traversal behavior; do not retain dated limitation as permanent.
- [Graph asset inventory](https://surrealdb.com/blog/your-asset-inventory-is-a-graph-query-it-like-one?from_theconsensus=1): Official examples query historical relationship state.
- [Permissions and row-level security](https://surrealdb.com/docs/learn/security/authorization/permissions-and-row-level-security): Record/table/field policy scope differs from system-user roles.

Official mark source: https://avatars.githubusercontent.com/u/10982346?s=60&v=4

## Tentris · DB

Editorial coordinate: (14, 28).

**Evaluated offering:** Tentris commercial disk-based RDF database, current 1.6.0 documentation

**Company / maintainer:** Tentris GmbH

**Edition, version and deployment:** Tentris commercial disk-based RDF database, current 1.6.0 documentation; Current commercial product documentation; distinct from older research prototype

**Availability and status:** Current commercial product documentation; distinct from older research prototype

**Supplied memory workflow:** Documented RDF loading, SPARQL querying and updates provide data foundations. A supplied agent-memory lifecycle was not established in this offering.

**Time and history:** Named/automatic snapshots preserve recoverable past state. Documented access is administrative rollback, which does not establish online historical-fact querying.

**Exact temporal semantics:** Recovery snapshots and MVCC versions; snapshots are managed or restored rather than exposed as bitemporal records.

**Provenance:** RDF can represent source metadata, but automatic evidence lineage is not established.

**Identity resolution:** Not separately established for this evaluated offering in the compact source record.

**Corrections and invalidation:** SPARQL updates mutate state; rollback discards later changes unless separately snapshotted.

**Permissions:** Not separately established for this evaluated offering in the compact source record.

**Agent-delivery evidence:** No agent input delivery or correct agent use was independently observed in this review.

**Native functionality / integration boundary:** Commercial RDF engine and operational tools; application assembles memory behavior.

**Uncertainty and limits:** This position describes the verified public contract, not a claim that additional temporal capabilities are impossible. Do not identify it as the old academic prototype.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Tentris Documentation](https://docs.tentris.io/): Current 1.6.0 docs identify Tentris GmbH's disk-based RDF database.
- [SPARQL](https://docs.tentris.io/sparql.html): Public query and update interfaces for the commercial database.
- [Snapshots](https://docs.tentris.io/binary/snapshot_rollback.html): Automatic/manual named snapshots and administrative rollback with loss-of-later-changes warning.

Official mark source: https://docs.tentris.io/favicon.svg

## TerminusDB · DB

Editorial coordinate: (35, 60).

**Evaluated offering:** TerminusDB core graph database and documented branch-per-agent workflow; 12.1 release-candidate vector features excluded

**Company / maintainer:** TerminusDB

**Edition, version and deployment:** TerminusDB core graph database and documented branch-per-agent workflow; 12.1 release-candidate vector features excluded; Public open-source database; current docs separately identify 12.1 vector features as release candidate

**Availability and status:** Public open-source database; current docs separately identify 12.1 vector features as release candidate

**Supplied memory workflow:** Concrete agent-branch, review, merge and undo guidance supplies useful memory-building workflow aids; the agent extraction and recall lifecycle remains application-owned.

**Time and history:** Native immutable commit history supports direct historical reads, diff and branch operations. This is rich versioned-state access, not demonstrated valid/system-time fact intervals.

**Exact temporal semantics:** Every write produces an immutable commit; historical commit queries do not modify the current branch.

**Provenance:** Commit/branch history traces data changes; source-evidence metadata remains domain-specific.

**Identity resolution:** Schema key strategies and stable document IDs; semantic entity resolution not implied.

**Corrections and invalidation:** Review an agent branch's diff before merge; preserve earlier commits and inspect or restore state.

**Permissions:** Authentication/capabilities; scoped authorization noted in 12.0.9 release; exact application policy not assessed.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Same HTTP/Python/TypeScript APIs read current and historical commits; agent workflows are documented.

**Native functionality / integration boundary:** Database and version-control APIs plus application guide; no fully supplied autonomous memory service.

**Uncertainty and limits:** Current marketing includes versioned vector search from a release candidate; this placement does not count it as stable functionality.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** First-party building aids and guidance (21–40).

**Y band:** User-queryable historical versions within a stated scope (41–60).

**Evidence date:** 30 November 2026.

### Public sources

- [A Knowledge Graph for AI Agents with Git-style Branching](https://terminusdb.com/docs/knowledge-graph-for-ai-agents/): Describes per-run branches, diff review and merge for agent-written facts.
- [How to Time-Travel — Query Historical Data](https://terminusdb.com/docs/time-travel-howto/): Historical immutable commits can be queried without changing current state.
- [Set Up TerminusDB with an AI Agent](https://terminusdb.com/docs/ai-agent-setup/): Identifies Versioned Search as part of the 12.1 release candidate.
- [12.0 changelog](https://terminusdb.com/docs/releases/12-0-changelog/): Stable 12.0.9 and Gettier maintenance identity.

Official mark source: https://terminusdb.com/icon.svg?0ab8faf8d8fdbb70

## TigerGraph · DB

Editorial coordinate: (36, 25).

**Evaluated offering:** TigerGraph database with official MCP/context-graph tutorial

**Company / maintainer:** TigerGraph

**Edition, version and deployment:** TigerGraph database with official MCP/context-graph tutorial; Currently documented database and first-party agentic-memory building guidance.

**Availability and status:** Currently documented database and first-party agentic-memory building guidance.

**Supplied memory workflow:** The official context-graph tutorial provides a substantial starting pattern through MCP; it still asks developers to build the memory application.

**Time and history:** Documented temporal support centers on datetime properties/functions and application-modeled context.

**Exact temporal semantics:** Time-bearing graph data can be queried; the cited offering does not establish automatic retained bitemporal assertions.

**Provenance:** Evidence relationships are part of the graph model assembled by the application.

**Identity resolution:** Primary vertex identities and user-defined consolidation logic; no generic memory entity-resolution pipeline credited.

**Corrections and invalidation:** Application mutations/modeling determine whether changes overwrite values or preserve prior assertions.

**Permissions:** Role-based control can cover global, graph, type and attribute access when authentication/authorization are configured.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Official tigergraph-mcp exposes database/schema/query/vector operations; this is real supported connectivity, not evidence of automatic memory lifecycle.

**Native functionality / integration boundary:** A supported MCP integration/tutorial is not equivalent to a turnkey persistent-memory service.

**Uncertainty and limits:** Moderate confidence; placement reflects the scoped database and tutorial, not every possible customer temporal schema.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** First-party building aids and guidance (21–40).

**Y band:** Timestamps, event-time filtering, audit or recovery history (21–40).

**Evidence date:** 30 November 2026.

### Public sources

- [Context Graph Agentic Memory Tutorial](https://www.tigergraph.com/blog/context-graph-agentic-memory-tutorial/): Official tutorial builds an agent-memory context graph with TigerGraph and MCP through a developer-defined workflow.
- [Datetime Functions](https://jp.docs.tigergraph.com/gsql-ref/current/querying/func/datetime-functions): GSQL exposes datetime arithmetic and comparison functions; these support modeled temporal data without establishing automatic historical fact versions.
- [TigerGraph documentation](https://www.tigergraph.com/docs/home/): 4.2.6 released November 11, 2026.
- [Connect agents using MCP](https://www.tigergraph.com/docs/savanna/main/get-started/connect-agent-mcp): Official MCP tools cover graph/database operations, including self-managed connection settings.
- [GSQL data modification](https://jp.docs.tigergraph.com/gsql-ref/current/querying/data-modification-statements): Insert/update/delete are graph mutation operations; deleting vertices removes incident edges.
- [Access control model](https://www.tigergraph.com/docs/tigergraph-server/4.2/user-access/access-control-model): Role-based controls at graph and finer schema levels.

Official mark source: https://avatars.githubusercontent.com/u/2395167?s=200&v=4

## TuringDB · DB

Editorial coordinate: (30, 58).

**Evaluated offering:** TuringDB graph database with immutable graph commits and historical query checkout

**Company / maintainer:** TuringDB

**Edition, version and deployment:** TuringDB graph database with immutable graph commits and historical query checkout; Public Community database and current documentation

**Availability and status:** Public Community database and current documentation

**Supplied memory workflow:** Provides graph/vector building blocks and explicitly supports versioned agent memory, while applications own extraction, recall orchestration and memory policy.

**Time and history:** Historical commits can be checked out and queried through supported interfaces. This is strong graph-version access, not demonstrated dual fact-validity and knowledge-time querying.

**Exact temporal semantics:** Immutable commits, isolated Changes and checkout/time travel over graph snapshots.

**Provenance:** Commit lineage records graph changes; source-evidence semantics require application modeling.

**Identity resolution:** Graph identifiers/queries; semantic identity resolution is application logic.

**Corrections and invalidation:** Updates create commits; conflicting Changes can be rejected; prior commits remain queryable.

**Permissions:** Deployment-specific controls not assessed; not scored from absence.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Python, JavaScript and REST can deliver a selected graph commit; separate Alan MCP exposes vector_search/graph_query.

**Native functionality / integration boundary:** Graph engine, SDK and query interfaces rather than supplied autonomous memory lifecycle.

**Uncertainty and limits:** Do not equate commit history or snapshot isolation with complete bitemporal facts.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** First-party building aids and guidance (21–40).

**Y band:** User-queryable historical versions within a stated scope (41–60).

**Evidence date:** 30 November 2026.

### Public sources

- [What is TuringDB?](https://docs.turingdb.ai/concepts/overview): Positions an analytics/AI graph engine with GraphRAG and versioned agent graph memory.
- [Version Control in TuringDB](https://docs.turingdb.ai/concepts/versioning_system): Documents immutable commits, Changes, checkout and submission conflicts.
- [Time travelling](https://docs.turingdb.ai/graph_dev/time_travelling): Historical commits are loadable/queryable; SDK and REST loading behavior differs.
- [JavaScript SDK reference](https://docs.turingdb.ai/jssdk/reference): Server/client 3.1 compatibility and commit query semantics.
- [TuringDB README](https://github.com/turing-db/turingdb/blob/882afa19fde039dd96a1fd53cf20bbf4964dd917/README.md): Engine and deployment boundary.
- [Alan endpoints](https://turing-db.github.io/askalan/server/endpoints/): Separate MCP application; /query is a stub.

Official mark source: https://turingdb.ai/assets/icon-512.png

## XTDB · DB

Editorial coordinate: (13, 95).

**Evaluated offering:** XTDB bitemporal relational database, included as a temporal data-foundation comparator

**Company / maintainer:** XTDB

**Edition, version and deployment:** XTDB bitemporal relational database, included as a temporal data-foundation comparator; Current public XTDB documentation; explicitly not classified as a graph database

**Availability and status:** Current public XTDB documentation; explicitly not classified as a graph database

**Supplied memory workflow:** Strong temporal SQL storage/query infrastructure; applications supply memory extraction, selection and agent lifecycle.

**Time and history:** Native valid-time and system-time ranges support historical as-of queries and preserve the distinction between effective facts and when the database knew them.

**Exact temporal semantics:** Tables expose system/valid start/end ranges; system time is maintained automatically and valid time expresses application semantics.

**Provenance:** Temporal audit records when stored information changed; source-evidence provenance still requires application fields.

**Identity resolution:** Stable _id rows; semantic identity resolution custom.

**Corrections and invalidation:** Corrections can change past valid-time facts while retaining their earlier system-time history.

**Permissions:** Deployment authentication/policy not assessed in temporal sources; not part of placement.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. SQL clients retrieve selected temporal states; no default agent memory policy credited.

**Native functionality / integration boundary:** Relational temporal database, not a supplied graph-memory or agent-memory product.

**Uncertainty and limits:** Included only under a scope that admits temporal data foundations. High Y is not a general quality ranking.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Storage and query building blocks (0–20).

**Y band:** Separate validity and knowledge-time behavior, with coverage limits (81–100).

**Evidence date:** 30 November 2026.

### Public sources

- [What is XTDB?](https://docs.xtdb.com/intro/what-is-xtdb.html): Officially described as a bitemporal dynamic relational database.
- [Time in XTDB](https://docs.xtdb.com/about/time-in-xtdb.html): Current and historical views distinguish valid time from system time.
- [Key concepts](https://docs.xtdb.com/concepts/key-concepts.html): Documents paired validity and system-time columns and their maintenance.
- [Time in finance](https://docs.xtdb.com/tutorials/financial-usecase/time-in-finance.html): Worked late-correction and historical knowledge-cutoff examples.
- [SQL Transactions](https://docs.xtdb.com/reference/main/sql/txs): Temporal DML and all-history ERASE exception.
- [Queries and temporal filters](https://docs.xtdb.com/reference/main/xtql/queries.html): Repeatable snapshot basis and defaults.

Official mark source: https://xtdb.com/shared/favicon.svg

## Zep · MS

Editorial coordinate: (95, 92).

**Evaluated offering:** Zep v4 managed Context Lake / agent context API

**Company / maintainer:** Zep

**Edition, version and deployment:** Zep v4 managed Context Lake / agent context API; Current managed product documented on v4

**Availability and status:** Current managed product documented on v4

**Supplied memory workflow:** Integrated ingestion, scoped memory and retrieval workflow; hosting alone earns no credit.

**Time and history:** Fact validity and system timestamps are independently filterable.

**Exact temporal semantics:** valid_at/invalid_at track inferred validity; created_at/expired_at track system lifecycle. Temporal filters apply to edges.

**Provenance:** Facts retain source episode relationships.

**Identity resolution:** Managed ingestion resolves entities and facts into Context Graphs; model-derived claims and times are not proof of truth.

**Corrections and invalidation:** Contradictions can invalidate earlier facts while preserving history.

**Permissions:** Documented policy-based agent/user-group access and application authorization of shared graphs; feature availability may vary by plan.

**Agent-delivery evidence:** Documentation/source inspection only; no product runtime, deployed prompt delivery or cross-agent receipt was independently observed in this research. Context blocks and graph results are agent-facing. API activity logs are explicitly not a complete answer audit trail.

**Native functionality / integration boundary:** Managed Zep offering on König; neither König nor Graphiti is substituted for this product.

**Uncertainty and limits:** Temporal filters exclude nodes, episodes, observations and thread summaries; inferred times may be wrong.

**Evidence basis:** Public documentation and cited repository source; qualification remains scoped to each claim.

**X band:** Integrated memory workflow/product (81–100).

**Y band:** Separate validity and knowledge-time behavior, with coverage limits (81–100).

**Evidence date:** 30 November 2026.

### Public sources

- [Facts](https://help.getzep.com/v4/facts): Defines four fact timestamps and source-derived validity.
- [Searching the graph](https://help.getzep.com/v4/searching-the-graph): Documents temporal edge predicates and unsupported search scopes.
- [Graphiti and Zep overview](https://help.getzep.com/v4/graphiti/getting-started/overview): Distinguishes managed Zep Context Lake from the open framework.
- [Zep v4 overview](https://help.getzep.com/v4/overview): Managed context product and distinct Context Lake/Konig/Graphiti roles.
- [Source traceability](https://help.getzep.com/v4/source-traceability): Episode links; application must retain retrieval record for answer provenance.

Official mark source: https://avatars.githubusercontent.com/u/132832125?s=512&v=4

---

# AI Memory — public methodology

Publication: 1 December 2026 · Evidence reviewed: 30 November 2026 · Revision 2026-12-01-r3

## Purpose and scope

This selected comparison contains 31 evaluated offerings. It describes supplied memory workflow and documented temporal behavior within each named offering. It is an editorial map, not a runtime benchmark or overall quality ranking. AtoposDB is in development and unscored.

We continually update our research and acknowledge inaccuracies when we find them. A useful correction identifies the offering, edition, exact claim and supporting primary documentation or repository source.

## Axes

X runs from Data building blocks to Ready-to-use agent memory. Credit depends on the ingestion, retrieval, scoping, updates and lifecycle interfaces the named offering supplies. Hosting, price and company size do not determine position.

Y runs from Current-state recall to Time-aware memory. Preserve distinctions between timestamps, retained events, queryable versions, fact validity and independent recorded/knowledge-time selection. Backups and internal database versioning alone do not establish rich historical knowledge retrieval.

| Editorial band | X: supplied workflow | Y: time and history |
|---|---|---|
|0–20|Storage and query building blocks|Current-state emphasis|
|21–40|First-party building aids and guidance|Timestamps, event-time filtering, audit or recovery history|
|41–60|Substantial workflow components|User-queryable historical versions within a stated scope|
|61–80|Coherent memory SDK or lifecycle integration|Explicit fact validity or reconstructed state timelines|
|81–100|Integrated memory workflow/product|Separate validity and knowledge-time behavior, with coverage limits|

The values reproduce this edition. They are not measured scores. The center is a visual divider, not a pass/fail threshold. Positions from the previous four-band edition are not a like-for-like measure of capability change.

## Boundaries and evidence

DB means data foundation/graph platform; FW means framework/SDK; MS means memory system. These categories do not describe hosting or maturity. A dagger identifies a named configuration, integration or recipe; the star identifies Graphicle's source-snapshot qualification.

Each record identifies its edition, deployment, temporal object scope, sources and uncertainty. Provenance, identity resolution, corrections, permissions and actual agent-delivery evidence remain separate fields. A framework does not donate capabilities to its underlying database. A source snapshot is not evidence of release-channel parity or production qualification.

Missing evidence creates uncertainty rather than an automatic low position. The 16 pending/reference entries carry no coordinates. A composed alternative must name its components and identify which component supplies each behavior.

## Source coverage and dates

Prior research supported candidate discovery and corrections. Complete chronological recovery of all referenced research conversations was not established. This selected roster is not an exhaustive market inventory.

Public primary sources accompany each offering. Focused reconciliation covered DuckPGQ, Neo4j Agent Memory, Graphicle, Hindsight and Redis Agent Memory. Other entries retain their dated evidence. Publication on 1 December 2026 does not imply a new source audit or runtime assessment of every offering.

## Graphic and reproducibility

The selected 31-offering graphic and its fixed coordinate lock are preserved. Dots fix placement; labels and logos move for legibility. The master PNG is 3600×2400, the preview 1200×800, and the SVG embeds its artwork and fonts. Plain text is used when no suitable verified mark is included. Official marks identify their respective products and imply no endorsement.

The page, downloadable companion, CSV and JSON use the same public dataset. The bundle contains only the public comparison, sources and methodological explanations. Its checksum file covers the listed bundle contents.

## Publisher

Published by Lateral Thinking Machines, the team building AtoposDB. Its development inset is a design target, not shipped capability. Read the public overview at https://lateralthinkingmachines.ai/overview/.


---

# AI Memory — pending and reference offerings

Revision 2026-12-01-r3 · Evidence reviewed 30 November 2026. All entries below are unscored.

## TrustGraph

**Placement pending**

Placement remains pending while the release, backend and documented interface boundary are reconciled. Prior public Cassandra source identifies graph-history behavior; this is not a finding that temporal support is absent.

**Boundary:** TrustGraph open-source context orchestration platform

Sources: [1](https://docs.trustgraph.ai/learn/how-it-works.html) · [2](https://docs.trustgraph.ai/guides/explainable-ai/) · [3](https://docs.trustgraph.ai/reference/apis/rest.html) · [4](https://docs.trustgraph.ai/reference/apis/python.html) · [5](https://docs.trustgraph.ai/reference/cli/tg-show-extraction-provenance.html) · [6](https://github.com/trustgraph-ai/trustgraph/blob/4b67b10394ef106de0048792e786afb60576974d/trustgraph-cli/trustgraph/cli/query_graph.py) · [7](https://github.com/trustgraph-ai/trustgraph/blob/4b67b10394ef106de0048792e786afb60576974d/trustgraph-cli/pyproject.toml) · [8](https://github.com/trustgraph-ai/trustgraph/blob/4b67b10394ef106de0048792e786afb60576974d/trustgraph-flow/trustgraph/query/triples/cassandra/service.py)

## Engram (rawcontext)

**Archived reference**

Archived on August 18, 2026; retained as a historical research reference, replaced by MegaMemory.

**Boundary:** Archived Engram coding-agent memory system

Sources: [1](https://github.com/rawcontext/engram)

## PostgreSQL + Apache AGE + pgvector

**Eligible composed baseline / omitted from main roster if space constrained**

Components provide transactional graph+SQL+vector retrieval. Scope can be PostgreSQL 18 + AGE 1.8.0 PG18 + pgvector 0.8.7; installation compatibility was not executed here. Add a declared temporal ledger and scoped memory application to evaluate richer behavior; MVCC/PITR alone is not that layer. Exclusion is about a missing evaluated application/pin, not inability to implement the workflow.

**Boundary:** AGE adds graph querying; pgvector adds vector search; memory lifecycle and history are application responsibilities in this named base composition.

Sources: [1](https://age.apache.org/overview/) · [2](https://www.apache.org/foundation/board/minutes/AGE.html) · [3](https://github.com/pgvector/pgvector) · [4](https://www.postgresql.org/docs/current/routine-vacuuming.html)

## DeltaDB within Delta

**Reference / not plotted**

Records code edits and conversations together with CRDT causal history inside the Delta coding collaboration product. This is a meaningful adjacent design, but not independently established as a general graph database or agent-memory offering with the same documented ingestion/recall boundary.

**Boundary:** Zed DeltaDB inside Delta; early-access/private-beta status in August announcement, current product page says delivered with Delta.

Sources: [1](https://zed.dev/blog/introducing-delta) · [2](https://delta.dev/deltadb)

## delta-db/deltadb

**Excluded**

Older unrelated offline-first JavaScript database; README says development suspended. Must not transfer its status, semantics or benchmarks to Zed DeltaDB.

**Boundary:** github.com/delta-db/deltadb only.

Sources: [1](https://github.com/delta-db/deltadb)

## König / Konig

**Reference / not separately plotted**

Zep identifies it as its proprietary graph database service beneath managed Zep; Graphiti constructs context graphs. No separately evaluated standalone offering is established here, so a third point would double-count the managed product backend.

**Boundary:** Managed Zep data plane; distinct from open-source Graphiti and the public Zep service interface.

Sources: [1](https://www.getzep.com/platform/agent-knowledge-graph/) · [2](https://help.getzep.com/v3/graph-overview)

## Relate + official bitemporal memory recipe

**Represented within the main Relate† composition**

Represented by the explicitly named Relate recipe composition in this edition. The application adopts the schema and query contract; the recipe does not establish native engine-wide historical graph semantics.

**Boundary:** Relate 1.4.1 engine; current browser examples recorded with 1.4.0; supplied schema/query recipe plus external embeddings and extraction.

Sources: [1](https://relatedb.ai/docs/guides/agents/model-agent-memory/) · [2](https://relatedb.ai/docs/get-started/agent-memory/)

## Mem0

**Unevaluated coverage candidate / no placement**

A candidate for a broader coverage pass. No offering boundary or placement is established in this edition. Absence from the selected chart is not a negative capability judgment.

**Boundary:** Not yet evaluated; resolve the exact offering, edition, deployment and current primary sources before assigning bands.

Sources: Not assessed in this edition.

## Letta

**Unevaluated coverage candidate / no placement**

A candidate for a broader coverage pass. No offering boundary or placement is established in this edition. Absence from the selected chart is not a negative capability judgment.

**Boundary:** Not yet evaluated; resolve the exact offering, edition, deployment and current primary sources before assigning bands.

Sources: Not assessed in this edition.

## Supermemory

**Unevaluated coverage candidate / no placement**

A candidate for a broader coverage pass. No offering boundary or placement is established in this edition. Absence from the selected chart is not a negative capability judgment.

**Boundary:** Not yet evaluated; resolve the exact offering, edition, deployment and current primary sources before assigning bands.

Sources: Not assessed in this edition.

## LangMem

**Unevaluated coverage candidate / no placement**

A candidate for a broader coverage pass. No offering boundary or placement is established in this edition. Absence from the selected chart is not a negative capability judgment.

**Boundary:** Not yet evaluated; resolve the exact offering, edition, deployment and current primary sources before assigning bands.

Sources: Not assessed in this edition.

## Omnigraph

**Researched alternative; not selected for this edition**

Retained as a researched alternative in this selected edition. Its absence from the graphic is a roster decision, not a low-confidence coordinate or a negative capability judgment.

**Boundary:** Omnigraph 0.17.0 local/self-hosted engine + official server/MCP, repo ef3d6561e86dee9d1813b430bc15a445c7b3ef32. Cloud private preview excluded.

Sources: [1](https://www.omnigraph.dev/) · [2](https://www.omnigraph.dev/docs/branching) · [3](https://www.omnigraph.dev/docs/operations/mcp) · [4](https://github.com/ModernRelay/omnigraph/blob/ef3d6561e86dee9d1813b430bc15a445c7b3ef32/README.md)

## Utopia

**Researched alternative; not selected for this edition**

Retained as a researched alternative in this selected edition. Its absence from the graphic is a roster decision, not a low-confidence coordinate or a negative capability judgment.

**Boundary:** Self-hosted deeplethe/utopia, Rust + PostgreSQL/pgvector knowledge substrate; source 04b5e2418d9b5e7370fc037c8c629b2e9c7cefa9.

Sources: [1](https://github.com/deeplethe/utopia/blob/04b5e2418d9b5e7370fc037c8c629b2e9c7cefa9/README.md) · [2](https://github.com/deeplethe/utopia/blob/04b5e2418d9b5e7370fc037c8c629b2e9c7cefa9/web/src/docs/mcp.md)

## Engraph

**Placement pending / adjacent vault application**

A distinct Rust/SQLite vault application retained for a future boundary-specific assessment. It is separate from both Engram projects and has no coordinate in this edition.

**Boundary:** Local Rust/SQLite/FTS5/sqlite-vec vault app; f9a95bc96accc792c02ee384d9e6bf768a88c8c8.

Sources: [1](https://github.com/devwhodevs/engraph/blob/f9a95bc96accc792c02ee384d9e6bf768a88c8c8/README.md)

## Memgraph

**Researched alternative; not selected for this edition**

The main point is Memgraph Context Graph, a separately named framework. The bare database remains a distinct comparison boundary; the framework does not donate memory behavior to it.

**Boundary:** Memgraph 3.14.0 Enterprise, self-hosted transactional graph database; excludes the separately installed Memgraph Context Graph framework.

Sources: [1](https://memgraph.com/docs/fundamentals/storage-memory-usage) · [2](https://memgraph.com/docs/release-notes) · [3](https://memgraph.com/docs) · [4](https://memgraph.com/docs/ai-ecosystem/ai-memory)

## FalkorDB

**Researched alternative; not selected for this edition**

The main point is FalkorDB GraphRAG SDK. The bare database in the other edition is distinct and does not inherit the SDK memory workflow.

**Boundary:** FalkorDB 6.2.0, self-hosted graph database, default Valkey-based distribution. Graphiti/Cognee are additional components, excluded from this point.

Sources: [1](https://docs.falkordb.com/commands/graph.query) · [2](https://github.com/FalkorDB/FalkorDB/releases) · [3](https://www.falkordb.com/blog/building-temporal-knowledge-graphs-graphiti/) · [4](https://falkordb.github.io/docs-staging/agentic-memory/) · [5](https://falkordb.github.io/docs-staging/commands/acl/)


---

# AI Memory — public revision and correction log

## Revision 2026-12-01-r3 — published 1 December 2026

Evidence review date: 30 November 2026.

This is a revised editorial edition with a changed roster, several newly explicit offering boundaries and five placement bands. The preceding public edition used four bands. Coordinates are not a like-for-like capability benchmark across these editions.

- Added DuckDB + DuckPGQ as a named database/extension composition.
- Brought NebulaGraph, JanusGraph and Tentris into the graphic from the researched alternatives.
- Evaluated FalkorDB GraphRAG SDK separately from the previously plotted FalkorDB database.
- Moved Memgraph database, FalkorDB database, Omnigraph and Utopia to reference material.
- Kept TrustGraph pending while its release/backend/interface boundary is reconciled, retaining the prior public graph-history evidence.
- Made Relate's temporal/provenance recipe stack, RushDB's temporal recipe, and GraphDB's history/experimental Talk to Your Graph configuration explicit. Stardog's current point excludes Voicebox.
- Expanded Neo4j DB's former self-managed Enterprise scope to Enterprise/eligible AuraDB tiers with first-party GraphRAG building aids, keeping its Agent Memory SDK separate. Tentris uses commercial 1.6.0 documentation in place of the prior 1.2.0 assessment.
- Reconciled scoped temporal descriptions for Neo4j preferences and Graphicle history, and retained the Hindsight ranking and Redis history/provenance distinctions.
- Clarified DB as data foundation/graph platform, FW as framework/SDK, and MS as memory system. Graphicle, Hindsight, Softmax Engram and MegaMemory are classified as memory systems; this is not a maturity claim.
- Kept AtoposDB unscored and in development.

Both public editions contain 31 plotted offerings, but 26 identities continue in the plot and all 26 coordinate pairs differ under the revised rubric. These editorial differences do not imply that every product's capabilities changed. Every new position is locked before annotations are laid out.

The current data contains 31 evaluated offering records and 16 unscored pending/reference entries. Source lists are attached to individual records. This publication does not claim a new runtime assessment of all products.

The JSON includes prior public positions, normalized to 0–100 solely for publication traceability. Interpret differences through the changed rubric and offering boundaries, not as benchmark deltas.

## Previous public edition — 2026-11-30-r2

The preceding public edition included a retained-session-history correction for Redis Agent Memory and used four placement bands. Its existing Neo4j preference, Graphicle history, Hindsight ranking and Redis provenance qualifications inform the reconciled records in this edition.

## Submit a correction

Use https://github.com/LateralThinkingMachine/atoposdb/issues/new?template=ai-memory-correction.yml.

Identify the offering, edition/deployment, exact claim, primary source and proposed correction. For temporal claims, state the retained object, selector, correction behavior and retention/access limits. Evidence can change a researched placement; label layout cannot.
