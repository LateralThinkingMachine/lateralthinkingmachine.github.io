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
