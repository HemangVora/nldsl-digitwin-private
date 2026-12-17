# Brief: JediSense Lane Twin (restructured from Hemang's message of 17 Dec 2026)

## Goal
Submit the Stage 2 "Detailed Idea" form of the NLDSL DigiTwin Grand Challenge (entry DT26-1457, due
18 Dec 2026), aiming at the Grand Prize, then build the Stage 3 prototype (29 Dec to 18 Jan).

## What the idea must be
1. The same idea as the Stage 1 concept note and draft 2 (JediSense Lane Twin). Not a new idea.
2. Generalised: it solves a logistics digital-twin problem for any condition-sensitive cargo.
   Potato at Modasa is the first proof, not the limit.
3. Built around JediSense, Uvera's own sensor product.
4. Backed by the data sources the organiser lists. Every claim points to a real source.
5. Solves a real, evidenced problem. No filler, no invented numbers, no AI slop.

## What to produce, in this order
1. Research: what the data sources really show, and what the real problem is.
2. A check of the form: every field that must be submitted.
3. A plan, reviewed and agreed by Codex (gpt-6.3-astra) and agy (Gemini 4 Neon). Show it to Hemang.
   >>> STOP HERE for Hemang's approval <<<
4. Stage 2 text and architecture diagram, entered in the portal. Hemang approves the final submit.
5. Stage 3 prototype: a 3D digital twin in three.js on a realistic map, with live status for every
   asset and a simulation of each failure.

## How to work
- Agent roles: master (decides, owns the brief), orchestrator (sequence and hand-offs), manager
  (checks each worker's output against evidence), workers (one per task), design checker (reviews
  every screen), deploy agent (Vercel).
- Codex and agy Neon both review the plan, the simulation and the design. Work repeats until both agree.
- 3D models are our own, made with Sculta. No stock or downloaded models.
- The app, the 3D scenes and the architecture diagram follow the uvera.tech design.
- Use the gstack review skills for plan, design and QA.

## Rules on truth
- Nothing is marked Live unless it runs. Replayed or simulated data is labelled on screen.
- A missing fact is written as missing, never guessed.
- Sources that do not open are listed as not opened.

## Added by Hemang, 17 Dec
- Design verification uses /unslop, and the UI is fixed where it fails.
- No dummy data and no assumed values anywhere. When data is missing, ask Hemang for it.
  (A what-if simulation is allowed only when it starts from real inputs, and it is labelled SIMULATED.)
