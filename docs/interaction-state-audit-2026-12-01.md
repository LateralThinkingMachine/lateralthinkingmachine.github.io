# Website interaction and state audit

**Date:** 1 December 2026  
**Website:** https://lateralthinkingmachines.ai/  
**Baseline:** `708c4d021081a4a57b8e2d0420b3538454789346`

## Scope and conclusion

This audit examines the public website's interface behavior. It does not establish implementation of the AtoposDB database, agent memory, authorization, or replay features described in the research. The homepage's correction walkthrough is an explicitly illustrative, static sequence. The controlled-recall article contains a small client-side teaching example.

The inventory covers all 22 deployable HTML documents: eight homepages, eight technical overviews, three current research pages, the custom 404, the compatibility redirect, and the dated downloadable research companion. It also covers the five standalone JavaScript controllers, the landscape's inline controller and archived copy, the redirect scripts, native disclosure elements, and relevant CSS media states. Templates are reviewed as the source of generated pages.

The website has no application server, sign-in flow, payment flow, database requests, or background data-fetching controller in this source. Its state lives in native DOM controls, document URLs, timers, animation frames, and browser lifecycle events. The key maintenance risk is disagreement between these sources of state after restoration, delayed events, or navigation.

The requested footer change uses a GitHub mark with its visible name and a plain typographic **M** with the name **Medium**. All five footer services share the existing spacing, wrapping, color, and accessible target behavior. Header GitHub and Medium links remain text links. Sources are recorded in [the icon attribution document](../assets/SOCIAL-ICON-SOURCES.md).

## Findings and disposition

| Finding | Consequence | Disposition |
| --- | --- | --- |
| GitHub and Medium were the only footer services without marks. | The five links used inconsistent visual patterns. | Add both marks through the shared renderer and regenerate all 20 current site shells. |
| The landscape page lacked the shared favicon. | Its browser-tab presentation differed from the other current pages. | Add the existing favicon reference. |
| A pending header hover callback did not recheck pointer capability. | A menu could open after the device stopped supporting fine-pointer hover. | Recheck capability when the delayed action executes; retain native click and tap. |
| Controlled-recall output relied on static initial HTML and change events. | Restored non-default controls could disagree with the displayed access/result explanation. | Derive output from the controls on initialization and page restoration. |
| Research controls did not consistently reconcile browser-restored values. | Filters, counts, the selected offering, and rendered panels could disagree after restoration. | Reconcile the current controls on the relevant lifecycle events. |
| The landscape intercepted modified evidence-link clicks. | Ctrl/Cmd/Shift/Alt activation could lose normal browser link behavior. | Enhance only an ordinary, unmodified activation. |
| An enhanced evidence link scrolled without transferring keyboard focus. | The next Tab could return the reader to controls above the destination. | Focus the opened record's summary for deliberate link activation. |
| Landscape controls and chart button semantics were exposed without JavaScript. | Readers could encounter controls that looked active but could not update the page. | Expose enhancements after successful initialization; retain readable static content. |
| The interactive chart retained the semantics of a single image. | Assistive technology could treat its enabled child buttons as part of one atomic image. | Use a labeled group after enhancement and expose each offering's selected state with `aria-pressed`. |

The dated downloadable companion remains an archival artifact. Its old controller is inventoried below, but its bytes and publication identity are preserved. Changes to current research UI do not silently rewrite a versioned download.

## 1. Shared header and hover intent

**Sources:** [navigation.js](../navigation.js), [layout template](../templates/layout.html), [styles.css](../styles.css).

The native `open` properties of two `<details>` elements are authoritative. The three legal panel combinations are both closed, menu open, or language selector open. Both disclosures share a native group name, so exclusivity is available without JavaScript. Expanded ARIA state, localized open/close labels, trigger artwork, and the backdrop are derived from these properties.

| Event | Transition and guard |
| --- | --- |
| Summary activation | Preserve native click/Enter/Space behavior and close the sibling panel. |
| Native `toggle` | Read the current `open` state; synchronize the label and sibling. Do not replay an obsolete queued event state. |
| Pointer enters the menu trigger | Schedule opening after 140 ms only for a fine, hover-capable, non-touch pointer. |
| Opening timer expires | Recheck visibility, pointer capability, dismissal suppression, and focus in another panel before opening. |
| Pointer leaves/re-enters the menu | Cancel pending opening; schedule closing after 220 ms; cancel closing on re-entry. |
| Closing timer expires | Keep the panel open while it contains keyboard focus. |
| Escape | Close panels and return focus to the active panel's trigger. Suppress immediate hover reopening until departure. |
| Outside pointer action or focus exit | Close panels without cancelling the outside action or trapping focus. |
| Hidden document or pointer cancellation | Cancel pending hover work; hidden documents close the panels. |

The timer substate includes idle, opening intent pending, closing intent pending, and deliberate-dismissal suppression. `pointerInMenu` and `suppressHover` are distinct from panel visibility.

**Confirmed regression:** a mouse hover was queued, the fine-pointer media match changed to false after 50 ms, and the original callback opened the menu at 140 ms. The repaired callback leaves it closed. The regression also checks that normal activation still opens the panel.

This header is a **nonmodal disclosure**. It intentionally does not trap focus, make the page inert, or lock body scrolling. Its noninteractive backdrop and outside-dismiss behavior are consistent with that choice. A modal redesign is not required by the observed defect.

## 2. Locale and page navigation

**Sources:** [build script](../scripts/build.mjs), [layout template](../templates/layout.html), and [locale files](../locales/).

The URL selects one of eight locales and one of two translated page families: home or technical overview. Real anchors navigate between these documents; there is no SPA router or stored language preference. The build derives language, visible copy, current-page markers, canonical metadata, and reciprocal language alternates from that route.

Changing languages preserves the page family. It does not preserve an arbitrary query or section fragment; that is the current navigation contract rather than a demonstrated defect. Research is English-only, and its language choices lead to the translated main site rather than nonexistent research translations.

Local links and anchor targets are checked across the complete HTML inventory. The common 404 is an actual not-found document with shared navigation, not a client-side replacement for valid routes.

## 3. Homepage headline rotation

**Sources:** [headline.js](../headline.js), [homepage template](../templates/index.html), [styles.css](../styles.css).

The controller tracks the active message index, hover, focus within the hero copy, intersection visibility, page activity, and two timer handles. Its effective phases are static fallback, paused, dwelling, fading, and advancing.

The normal cycle dwells for 6,000 ms, fades for 240 ms, advances modulo the 14 messages, and starts another dwell. Rotation pauses while hovered, focused, offscreen, hidden, or page-inactive. A scheduling pass cancels both timers and removes fading, preventing a pause from leaving the current message invisible.

Reduced motion resets the visible message to the opening promise and prevents further rotation. `pagehide` pauses; `pageshow` permits scheduling again. Missing browser capabilities leave the static heading intact. The visual messages are hidden from assistive technology, while one stable accessible heading remains available.

No confirmed defect was found in this controller. Its lifecycle was inspected in source; the repository did not previously have a dedicated headline behavioral test suite. That distinction matters when interpreting coverage.

## 4. Enny pointer response

**Sources:** [enny.js](../enny.js), [Enny tests](../tests/enny.test.cjs), [styles.css](../styles.css).

The controller separates eligibility from movement. Eligibility requires connected elements, fine-pointer hover support, no reduced-motion request, onscreen intersection, visible document, window focus, and an undisposed controller.

Effective states are static fallback, ineligible/neutral, eligible awaiting a fresh pointer, easing toward a target, settled, and disposed. State includes the latest pointer, cached bounds, current gaze, tween, pending frame, and last rendered transforms.

Pointer movement schedules at most one frame. Frames continue only while movement needs interpolation. Scroll and resize invalidate geometry. Window blur, a hidden page, pointer exit, offscreen state, or disabling media preference cancels movement and returns the artwork to neutral. Re-entry waits for fresh pointer input. A BFCache page hide resets the presentation without disposing the controller; a nonpersisted departure or disconnected artwork removes observers and listeners.

Movement is bounded: eye displacement is limited to five horizontal and three vertical SVG units, with body movement limited to four horizontal pixels, 2.5 vertical pixels, and seven degrees. The wrapper stays stationary. Tests cover bounds, pointer coalescing, retargeting, no idle loop, resets, fresh-pointer resumption, geometry invalidation, disposal, and unsupported environments.

No confirmed defect was found here.

## 5. Native overview disclosure

**Source:** [overview template](../templates/overview.html).

Each overview has one independent message-library `<details>` element. Its states are collapsed and expanded; pointer or keyboard summary activation uses native browser behavior. It does not belong to the header disclosure group and does not run a timer. Its supporting ideas remain ordinary readable content.

## 6. Research index filters

**Sources:** [research/index.js](../research/index.js), [index markup](../research/index.html), [index styles](../research/index.css).

The authoritative inputs are topic and search text. The visible-card set, count, and empty-state visibility are derived. Topic matching and all normalized query terms must both match a card.

The important states are unfiltered, topic-filtered, query-filtered, combined filtering, and no matches. Change/input events derive a new result. Reset returns both inputs to their defaults and focuses search. Escape clears a nonempty query; the slash shortcut focuses search only when it does not conflict with composition, modifiers, editable content, or a native input.

Controls start hidden and are revealed only when the controller can initialize. With no JavaScript, both article links remain readable. Page restoration must reconcile the actual input values rather than assume the static default. The search shortcut can leave an open nonmodal header, whose ordinary focus-exit behavior then dismisses it; this is consistent with the header contract.

## 7. Controlled-recall teaching example

**Sources:** [example.js](../research/controlled-recall-memory-policy/example.js), [article](../research/controlled-recall-memory-policy/index.html).

Two selections define four combinations: participant access status and requested historical/corrected view. The two denied combinations share the same denial presentation while retaining the selected view internally.

| Participant | Requested view | Displayed result |
| --- | --- | --- |
| Reviewer with current access | Earlier recorded view | 50,000-order retained forecast and its $100,000 approval. |
| Reviewer with current access | Corrected account | 5,000-order correction; the earlier approval remains a historical event, and the correction provides a reason to review it. |
| Former participant | Earlier recorded view | Request denied. |
| Former participant | Corrected account | Request denied. |

Current access takes precedence over requested date. Switching the date must not turn a denied participant into an allowed participant. Every render derives the access label, title, output, boundary note, and denial styling from the current controls.

Initialization and page restoration now render these controls explicitly, addressing the stale-static-output defect. This is an educational client-side example, **not an authorization boundary** or a connection to private records.

## 8. Landscape offering selection

**Source:** [live landscape](../research/ai-memory-landscape/index.html), its inline controller, and [landscape styles](../research/ai-memory-landscape/landscape.css).

The offering selector is the authoritative selection input. The selected chart label and evidence-summary panel are derived. Selecting an option or activating a chart label synchronizes those views. Keyboard chart activation also moves focus to the selected panel.

There are 31 offering identities in the chart, selector, panel data, and detailed records. They agree; this audit changes no offering positions, research claims, or publication dates. The static selected option matches the static DuckDB + DuckPGQ summary.

Interactive chart semantics and JavaScript-dependent controls are enabled after initialization. The enhanced SVG becomes a labeled group, and each offering button exposes its selected state through `aria-pressed`. Without JavaScript, the chart remains a single image and the complete evidence records remain readable. Restored control values are reconciled rather than overwritten with an unconditional default selection.

## 9. Landscape record filtering and expansion

The evidence browser has independent query/category inputs, a derived visible-record set and count, and native open/closed state on each record. Filtering changes visibility without destroying a record's open state. Reset clears the filters. Expand opens visible offering records; collapse closes all offering records. Reference disclosures remain independently operable.

Zero matches reveals the empty result message. The count derives from the actual record collection. Selection and filtering are related but distinct: choosing an offering updates the upper summary, while deliberately opening an evidence link can clear conflicting filters to reveal its destination.

## 10. Evidence fragments, focus, and browser history

Fragments can address offering records, reference records, methodology, pending research, or supported aliases. The 57 alias targets resolve, and the 16 reference records have valid targets.

An ordinary same-document evidence-link activation can push the fragment, reveal/open the target, align the selected offering, scroll to it, and focus its summary. Modified activation and an already-prevented event retain native browser semantics. Passive restoration does not apply the same focus transfer as a deliberate link activation.

Precedence is explicit:

1. Initialize from the actual controls.
2. A valid explicit fragment can reveal its target and override conflicting filters/selection.
3. Reconcile late form restoration on a normal `pageshow`; reapply a valid fragment only if the reader has made no newer interaction. Newer control choices and deliberate disclosure changes win.
4. A BFCache return preserves current in-page controls when the fragment is unchanged.
5. A real fragment/history change reveals its target. Duplicate notifications for the same fragment must not repeatedly clear a newly chosen filter.

Malformed or unknown fragments do not invent a target or an offering. The preserved native links remain usable when JavaScript is unavailable.

## 11. Compatibility redirect and error routes

**Sources:** [legacy route](../research/ai-memory/index.html), [404 page](../404.html).

`/research/ai-memory/` replaces itself with `/research/ai-memory-landscape/`, preserving the query and fragment in the JavaScript path. `replace` avoids trapping Back navigation in a redirect loop. Without JavaScript, a metadata refresh and readable fallback link reach the canonical page; that fallback does not preserve arbitrary query/fragment state.

Versioned download paths remain at their original locations. Unknown URLs use the custom GitHub Pages 404. HTTP status and host/trailing-slash routing belong to hosting behavior and require live checks; they cannot be proved by a client-side unit test alone.

## 12. Cross-cutting modes and archival behavior

### Responsive layout and reduced motion

CSS derives layout from viewport width. The same open menu reflows rather than being replaced at a breakpoint. Its height is bounded by the viewport and its content can scroll. Footer links wrap without a fixed aggregate width. Language and capability grids reduce their column count as space narrows. Wide technical tables retain a keyboard-focusable scroll region.

Reduced-motion styling removes transitions, and the JavaScript controllers separately honor reduced-motion state. These are preference-dependent presentation modes, not a persisted application setting.

### Printing

Shared research print styles hide site chrome. The landscape additionally hides its filters, offering explorer, and record tools and attempts to expose disclosure bodies; an active filter still determines which records are hidden. The research index and controlled-recall example do not have equivalent rules hiding their form controls. Readers can reset landscape filters before printing a complete evidence collection. These are recorded as current print behaviors, not silently redefined by the icon change.

### Dated research companion

[The downloadable 30 November companion](../research/ai-memory/downloads/AI_Memory_Research_Companion_2026-11-30.html) contains its own copies of selection, filtering, disclosure, and fragment behavior. It is not just a static PDF-like document. The audit identified the same older modifier-click, focus, restoration, and no-JavaScript limitations there. Its dated bytes remain preserved; the live landscape is the maintained reading interface. A future revised download should carry an explicit new edition rather than silently replacing this artifact.

## Validation and maintenance

Validation distinguishes source inspection, deterministic event tests, browser interaction, and live HTTP results. Source inspection alone is not a claim that every browser and assistive technology has been exercised.

After regeneration, the complete Node test suite passed **47/47**: 15 navigation cases, 12 Enny cases, 11 research cases, and nine site-generation/link cases.

- Existing navigation tests cover exclusive panels, native activation, localized labels, focus, hover suppression, timer cancellation, and hidden-page behavior. A new regression covers the changing-pointer race.
- Existing Enny tests cover its movement and lifecycle invariants.
- Existing site tests cover generated-page reproducibility, translated routes and metadata, local destinations, and shared external links. Their footer expectation now requires icons and readable labels while preserving text-only GitHub/Medium headers.
- Research regression cases cover permission/view combinations, restoration, filtering, fragment precedence, modifier handling, destination focus, and progressive enhancement.
- The complete page inventory is checked for missing local references, missing fragment targets, and duplicate IDs.

Browser verification of the generated preview confirmed the five footer marks and labels, the research empty state and reset/focus behavior, denied and authorized corrected recall views, synchronized XTDB selection across the landscape controls and chart, evidence-link focus on the opened record summary, retained selection and disclosure state after navigating away and Back, and exclusive header panels with Escape dismissal. These checks exercised the actual rendered page rather than the test harness. They do not claim exhaustive browser or assistive-technology coverage.

The main content of all 16 home/overview pages is byte-for-byte unchanged from the baseline. The dated downloadable companion is also byte-for-byte unchanged; its SHA-256 is `8b6e3a26d2d8a17a8e0a8a81d7922c8a02ea7c75761910895648e03249a5c5fe`.

No state-machine framework is needed for this release. Keep a single authoritative source for each state, make rendering idempotent, guard delayed work at execution time, and distinguish deliberate navigation from passive restoration. If new asynchronous product features are added later, model their loading, error, cancellation, retry, and ownership transitions before adding UI states.
