# AI Memory — revision and correction log

## Revision 2026-11-30-r2 — 30 November 2026

This revision reconciles one product classification and makes the same selected comparison easier to inspect publicly. It does not rerun every external source or execute product acceptance tests.

### Redis Agent Memory: Y1 to Y2

Official session interfaces return retained message content by session ID and through conversation.transcript. That meets the existing Y2 retained-history threshold. The earlier rationale incorrectly required a historical memory-state query for Y2. TTL and automatic summarization bound the retained raw history; long-term revision tokens and MemoryETL provenance still do not establish Y3 historical-state selection or Y4 independent valid/recorded-time retrieval.

- X4 and x = 0.93 are unchanged.
- Y changes from Y1 to Y2; editorial y changes from 0.22 to 0.29, the retained-history level already used for Neptune Database and Memgraph Context Graph.
- Every other product's coordinate and every axis meaning is unchanged.
- Evidence: [official Sessions docs](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/sessions/), [official MemoryETL docs](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/memory-etl/), and the two pinned documentation files in the Redis record. The documentation commit is 159bc5e00cd160f75acc410d81cb0ab4b5a7cda4; it is not a running-service release pin.

Original placement lock: `3a3232a88bd78133ceaa78b06df639c96cab2c5f63232aa0c7b08c7977b4b4e2`.

Revision placement lock: `bf4d6ebbc71dc343bd32f964cf367736f2c5959f76522559d2255ca101445ddf`.

### Interpretation and publication changes

- Added selected-offering scope, an explicit dot/offset-label legend and a Memgraph Context Graph connector.
- Refined the AtoposDB inset to recorded decisions and source versions while retaining development status outside the axes.
- Added workflow-versus-maturity, temporal-object and qualitative-distance explanations beside the figure.
- Linked SVG labels to evidence records and provided a stable public evidence URL on the graphic.
- Added publisher affiliation, downloads, public correction instructions, publication metadata and a public explanation of private starting material.
- Added a boundary-selection rationale to each full record.
- Added Mem0, Letta, Supermemory and LangMem as unevaluated coverage candidates, with no bands or coordinates.
- Added a proposed common evaluation scenario and explicit evidence labels; no execution is claimed.
- Added initial-fragment opening and search across all record fields and evidence claims.

The data now contains **36 full records, 10 pending/reference/coverage records, 161 primary-evidence entries and 158 distinct evidence URLs**. The four new candidates carry no unverified evidence entries; the two additional links pin the Redis documentation.

## Original edition — 30 November 2026

The first edition contained 31 plotted offerings, 36 full records, six pending/reference records, 159 primary-evidence entries and 156 distinct evidence URLs. Its placement lock remains available as source/placement_lock_original.json. Source coverage and the incomplete six-conversation recovery disclosure are preserved.

## Submit a correction

Use [the evidence-correction form](https://github.com/LateralThinkingMachine/atoposdb/issues/new?template=ai-memory-correction.yml) with the title **AI Memory evidence correction: [offering]**. Include the fields below so a challenged claim can be assessed individually.

1. Offering, edition, deployment and source/version date.
2. The exact claim or X/Y band being challenged.
3. Primary documentation, repository pin or a reproducible example.
4. For time behavior: retained object types, selector/query, correction behavior, retention/deletion and current-permission limits.
5. For workflow: supplied ingestion, retrieval, scoping, updates and lifecycle interfaces.
6. The proposed correction and what remains uncertain.

Evidence revisions can change a placement. Label/layout refinements cannot. Any accepted placement change will identify the prior coordinate, revised coordinate, rationale, evidence and new lock in this log.
