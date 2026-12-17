# Lane Twin MVP: build contract

Read ~/nldsl-digitwin/plan/00-brief.md, 10-plan.md and research/03, 05, 06 first. Today's goal: a working MVP for the
NLDSL DigiTwin challenge, deployed to Vercel, honest in every number.

## Truth rules (break one and the work is rejected)
- No dummy data. A missing input shows as "No data" with what is needed. Never fill it.
- Every value on screen carries an origin: MEASURED / PUBLIC / SIMULATED / FORECAST / ENTERED, and a time.
- Constants come from ~/nldsl-digitwin/plan/research/heat_check.py with their source. "ASSUMED" constants are shown as assumed.
- Never say stock is safe or lost. Give time to band exit, uncertainty, and a recommended step under the operator's procedure.
- JediSense readings are from "Room 1, location ADP-01". Never attribute them to Modasa. Air temperature is never called cargo temperature.
- The store scene is a simplified five-chamber layout, not a survey drawing. Say so on screen.

## Design (uvera.tech + unslop)
bg #080808, alt #0b0b0b, panel #111111, hairline #242424, control border #3a3a3a, text #f5f5f5, secondary #8a8a8a, accent #d7ff4f,
watch #e0a43a, act #e5553d. Space Grotesk (700 headings), JetBrains Mono for readings. 0 radius, 1px borders, no shadows, glow,
gradients, emoji or looping pulses. Sentence case. 4px grid. Tabular figures. Status = word + shape + colour.

## File ownership
- engine worker: lib/engine/** only
- model worker: models-src/** and public/models/** only
- lead: everything else (app/, components/, lib/data, data/)

## Engine API (lib/engine/index.ts, pure TypeScript, no dependencies, no I/O)
type CargoId = 'potato-seed'|'potato-table'|'potato-chips'|'vaccine-freeze-sensitive'
type Constant = { value:number; unit:string; source:string; assumed:boolean }
CARGO: Record<CargoId,{name; bandC:[number,number]; cpJkgK:Constant; respires:boolean; rule:string; sources:string[]}>
simulateOutage(i:{cargo:CargoId; massKg:number; airStartC:number; cargoStartC:number; outsideC:number|((h:number)=>number);
  outageHours:number; horizonHours:number; insulation:'new'|'worn'|'poor'; airChangesPerDay:number; recoveryKw?:number})
 => { t:number[]; air:number[]; cargoMean:number[]; cargoOuter:number[]; low:number[]; high:number[];
      bandExitHours:{earliest:number|null; central:number|null; latest:number|null}; airAlarmHours:number|null; constants:Record<string,Constant>; notes:string[] }
  low/high come from running the stated range of uncertain constants, not a made-up percentage.
simulateVehicleHold(i:{cargo; massKg; cargoStartC; outsideC; holdHours; horizonHours; body:'reefer-off'|'tarpaulin'; exposure:Exposure}) => same shape + exposure
applyProfile(trace:{t:string; c:number}[], cargo:CargoId) => { minutesOutside:number; excursions:{start;end;minC;maxC;kind:'warm'|'cold'}[];
  degreeDaysAboveBand:number; freezeEvents:number; mktC:number|null; vvmSpentPct:number|null; advice:string }
fitAirResponse(trace) => { tauHours; holdC; rmse2h; persistence2h; n } | { insufficient:string }  (fit on first 70 %, score on last 30 %)
type Exposure = { degreeDays:number; minutesOutside:number; freezeEvents:number; since:string|null }
recommend(result, cargo) => { level:'ok'|'watch'|'act'; step:string; startWithinHours:number|null; reason:string }
