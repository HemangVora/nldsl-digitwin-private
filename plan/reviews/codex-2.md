VERDICT: CHANGES NEEDED

SCORE: 8.5/10

MUST FIX:

1. **A — Supporting vaccine simulation. Round 1 #2 partially closed.** “Vaccine inputs are published WHO figures plus stated loads” is inaccurate. `heat_check.py` explicitly marks vaccine heat capacity (3,000 J/kg·K) as assumed. Room geometry and loads are illustrative. The SIMULATED label alone cannot satisfy the brief’s no-assumptions rule.

   **Replace with:** “Supporting SIMULATED comparison, conditional on documented room geometry, load, thermal properties and starting conditions. Show how thermal mass affects holdover time. If inputs remain unavailable, demonstrate the vaccine rule on the recorded trace only.”

2. **A/D — Warmest-lot prediction. Round 1 #7 partially closed.** I ran `heat_check.py`. The base case reproduces +0.22°C mean pulp warming and +3.0°C air warming in six hours. The 0.9–2.6°C outer-bag figures are hypothetical bounds. The chamber model has one pulp node. It cannot predict which lot exits first.

   **Replace with:** “Fit separate thermal responses for monitored zones using measured pulp temperatures. Associate lots with zones. Report the earliest predicted band exit among validated zones. Where only chamber-average data exists, suppress lot-level rankings.”

3. **C — Benefits. Round 1 #4 partially closed.** “Measured in weeks 1 to 4” and “To be confirmed by the site” are measurement plans. “Nine of 11 alarms can be bypassed” measures capability, whereas the target measures logging coverage. The form explicitly penalises missing baselines.

   **Replace with:** “Current same-limit alarm warning: 0 hours. Y1 target: ≥2 hours before confirmed band exits, subject to validated forecasts. Measure excursion capture, complete dispatch records and bypass-change logging against matched pilot records before claiming improvements.” Omit unsupported benefit rows if measurements remain unavailable.

4. **C/D — Prototype commitments. Round 1 #6 partially closed.** The form assesses delivery against declared features. “Then: feature 5” makes a declared commitment optional. The feature table also lacks the required demonstration-method column.

   **Replace with:** “Commit to features 1–5. Demonstrate the existing interface, synchronised chamber, measured-input outage, recorded handover and same-trace profile switch. Supporting vaccine-room simulation remains outside the committed features.” Add a demonstration method per row.

5. **D/F — Delivery dependency.** “Features 2 to 4 run on any real cold room we can instrument” overpromises. A room alone supplies neither cargo validation nor a genuine vehicle handover.

   **Replace with:** “Secure an instrumented room, identified cargo, independent pulp measurements and one participating vehicle before Stage 3. If unavailable, disclose exactly which demonstrations use recorded evidence and which remain unvalidated.”

SHOULD FIX:

1. **Round 1 #1, #3 and #5 closed.** Same core idea as draft 2, genuinely general framework, responsible safety wording and honest Live/Concept separation. Original Stage 1 note remains unavailable for independent comparison.
2. **Round 1 #6 novelty closed.** Restore “for refrigerated bulk stores” to the differentiation claim. The remaining form checklist covers all major sections.
3. **Round 1 minor points closed.** Evidence order, planned IMD, ULIP registration, HiveMQ disclosure and commercial pathway improved. Pricing and the free pilot remain unverified against research 01–07.
4. **B/D.** Describe 24–72 hours as an intended forecast horizon. A short supervised test cannot validate three-day predictions.
5. **C.** Use ULIP’s documented `AGMARKET/01` name. Include map attribution and distinguish planned access from working integrations.

CUT: The revised 3D scope fits 21 days conditionally. Keep one Gujarat lane, one store and one truck. Freeze visual scope early. Defer extra faults, price feeds, ULIP integration and automated panel bypass monitoring. Protect time for physical testing.

BEST ADDITION: Upgrade the adopted witnessed prediction challenge into a signed pilot acceptance report. Record operator, persistence and twin predictions before revealing independent measurements. Include errors, the resulting operational decision and whether the owner would pay the proposed subscription. This directly addresses prototype readiness and market readiness, together worth 40% of the indicative final rubric.