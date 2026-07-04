# Optimization Changelog — Los Gardios Partner Agreement

This draft was produced by a multi-agent drafting pipeline (Research → Risk → Compliance →
Hierarchy → Draft → 2 rounds of QC/Optimization → Finalize) and reflects two full rounds of
adversarial quality-control review. **A third verification round was not run** (the pipeline
was capped at 2 rounds) — round 2 still found 14 issues, all of which were fixed, but that
fix pass was not itself re-audited by a fresh QC pass. Treat this as a strong first draft that
has survived two genuine rounds of scrutiny, not as a document guaranteed to be free of any
remaining issue. A follow-up QC round can be run on request before this goes to counsel.

## Round 1 — 20 issues found and fixed

**High severity (7):**
1. Monthly-settlement clause (Section 4) contradicted a calendar-year-end-only withdrawal clause (Section 11) — no reconciliation existed between the two payment-timing mechanics.
2. Termination sections introduced "principal/investment/capital at risk" language nowhere else established in the Agreement, contradicting the Recitals' pure-profit-share framing.
3. No "no partnership/joint venture/agency created" disclaimer existed, despite the document being titled a "Partner Agreement" built around profit-sharing — a classic de-facto-partnership risk factor.
4. Section 4(j) (spend authorization) named discipline-specific categories ("ad spend," "client discounting") directly in the universal master body instead of deferring to Exhibit A.
5. Section 1(l) promised Enterprise-Scale/Private-Scale Ideas were "defined in Section 6," but Section 6(f) only stated consequences, never a classification standard.
6. Section 13(e)'s non-arbitrable-claims carve-out didn't address a jurisdiction categorically voiding the entire arbitration clause (not just one claim type).
7. No mechanism existed for calculating accrued-but-unsettled profit share for a Partner terminated mid-project on an active, undelivered engagement.

**Medium severity (11):** a stray "Advertising/Sales" fifth discipline option contradicting the "four co-equal groups" framing; undefined "HQ" and "Conglomerate CEO/Holdings" terms; discipline-specific commentary leaking into Section 14; an internally confused Good-Faith IP Release clause; a Remapping clause silent on cross-discipline carryover of seniority/wallet status; no handling for a Partner holding both Enterprise-Scale and Private-Scale work simultaneously; no Unoccupied Tier Handling rule; an undefined "source protocol" reference; no Partner-Entity liability linkage; missing standard boilerplate (entire-agreement, notices, assignment, waiver, counterparts); and other structural gaps.

**Low severity (2):** an overstated enforceability claim for the methodology non-disclosure restriction; an undefined "Los Gardios Holdings" term; a markdown/HTML-entity typo.

## Round 2 — 14 new issues found and fixed (surfaced by the Round 1 fixes)

**High severity (5):**
1. The compensation waterfall was still internally inconsistent about its own base figure (Section 1(h) "Profits" vs. other references to a "gross profit pool").
2. Section 4(c)(v) and the Unoccupied Tier Handling paragraph described the top ~41% tier inconsistently.
3. Section 1(m)'s cross-reference to the Fixed Retainer Schedule Addendum cited the wrong section number.
4. The Agreement provided only a mutual 30-day no-cause termination right and never stated a right to immediate termination for cause (breach, sabotage, fraud).
5. Discipline-specific illustrations were still leaking into the main body's operative clauses in several places.

**Medium severity (7):** no death/incapacity provision; an internally contradictory Currency Rule for brands with no physical market; inconsistent senior-executive title usage (Group CEO/COO/Country CEO/CEO-track never tied together); confusion between the seniority-ladder "Team-Lead-Eligible" title and the economic "Team Manager Wallet" tier; a liability cap scoped to a single Project Assignment Schedule rather than aggregating concurrent Matrix Pool engagements; no setoff/recoupment mechanism for the Organization to net liquidated damages against accrued profit-share; Remapping still silent on already-active Exhibit B assignments during a cross-discipline transfer.

**Low severity (2):** the Unoccupied Tier Handling default's harsh effect on a solo Execution-Layer partner was not flagged for owner sign-off; no clause governing third-party AI tool input of confidential/client data.

## Result

All 34 identified issues (20 + 14) are fixed in `PARTNER_AGREEMENT_DRAFT.md`. Five items remain
intentionally flagged `[OPEN — PENDING OWNER APPROVAL]` inline in the contract (see
`OPEN_DECISIONS.md`) because they are genuine business decisions, not drafting defects.
