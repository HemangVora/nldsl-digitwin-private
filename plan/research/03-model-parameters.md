# 03. One engine for many cargoes: physics and parameters

17 Dec 2026. Results come from `heat_check.py`. [n] = source opened. "Assumed" = no source.

## Verdict

**One heat model: yes. One shelf-life formula: no.** Each cargo needs its own damage rule.

**A 6-hour night cut in a full potato chamber is the wrong emergency demo.** 10,000 bags at 50 kg is 500 t. Constant 42 °C outside, all cooling lost, start 4 °C:

| Case | Pulp 6 h | 24 h | 72 h | Hours to +1 °C | Air after 1 h |
|---|---|---|---|---|---|
| New walls, sealed | +0.15 | +0.6 | +1.8 | 39 | +0.7 |
| Base | +0.2 | +0.9 | +2.7 | 27 | +2.8 |
| Poor walls, door ajar | +0.5 | +1.9 | +5.6 | 13 | +14 |

- The national standard's sample design runs compressors 18 h a day in holding [1], so six hours off is near normal.
- Pulp is an average. If all wall heat hit the outer tenth of the bags, they would gain 0.9 to 2.6 °C in 6 h.
- Recovery takes about a day per °C.
- 50 kg is the standard's bag [1]; one court case had about 80 kg (file 02). Confirm at Modasa.

| Scenario | Realistic? |
|---|---|
| Potato chamber, 6 h cut | No loss. Show a **false alarm avoided**: air moves within the hour, pulp barely |
| Potato chamber, plant down 2 to 5 days | **Yes.** Deesa stock had perished when checked "a few days later" [2] |
| 10 t potato, reefer off, 6 h at 42 °C | Mean +1.0 to +2.3 °C |
| 10 t potato, tarpaulin, 6 h | Mean +2.5 to +3.6 °C; outer 10 cm +12 to +14 °C |
| 10 m³ vaccine room, 43 °C | **Yes.** 8 °C in 1 to 1.5 h with 100 kg, 10 to 15 h with 1,000 kg |
| Vaccine box | Rated 48 or 96 h with frozen packs [3]; about 1 h without coolant |
| Small van, milk or fish, no ice, 6 h | **Yes.** +5 °C at 1 t, +14 °C at 300 kg |

**Best demo:** the same 6 h cut on two profiles. Potato: wait. Vaccine: act now. Opposite decisions show the engine is cargo-neutral.

**Warning on our app.** Its fitted 18.3 h time constant (file 05) suits 3 to 10 t of potato, or an air sensor. A full chamber's is about 900 to 2,800 h. Used there, it would predict +11 °C in 6 h, 20 to 70 times too much.

## Potato: "shelf life left in hours" does not hold

- Storage life is months: 5 to 10 at 4 °C for table use [1]. With sprout suppressant, Indian potatoes lasted 90 to 105 days in heaps and pits at 17 to 33 °C [4].
- The 6 h cut spends 0.03 degree-days above 4 °C. 120 days at 8 °C spends 480.
- Cold damages too: after 120 days, reducing sugar was 612–718 mg/100 g at 4 °C, 191–259 at 12 °C [5]. At 3 to 4 °C it is not reversible [6].
- Sprouting speeds up above 4 °C; blackheart appears above 30 °C with poor air [6].
- "2 to 12 °C" is not one safe band: seed 3, table 4, chips 7.2 to 10 °C [1].

**Use instead:** hours until the warmest pulp leaves its band; degree-days since dormancy broke (sprout length is linear in them [7]); days too cold, for processing lots; sampled grade.

Faster signals: sealed, CO2 could pass the standard's 2,000 ppm holding limit [1] and reach 4,000 in about 2 h. A UK trial saw no fry-colour change up to 10,000 [8], so prompt ventilation, not a loss. Outside air at 32 °C and 80% humidity wets tubers below 28 °C.

## Cargo profiles

| Cargo | Limits | Rate rule | Breaks down |
|---|---|---|---|
| Potato | Band by use; 90–95% RH [1] | Degree-days; sugar rate **to be fitted** | Variety, dormancy, suppressant |
| Vaccine | 2–8 °C; some types must not freeze [9] | VVM2, 7, 14, 30 = days at 37 °C; last three 45, 90, 193 days at 25 °C [10]. Derived Ea 106–119 kJ/mol | Freezing is an event: 6 h at −5 °C *lowers* MKT |
| Pasteurised milk | Life: 30 d at 5 °C, 12 d at 10, 36 h at 15 [11] | Interpolate; or square-root, Tmin −7.8 °C [12] | Square-root gives 226 h at 15 °C. Get Indian data |
| Chilled fish | 0 °C in ice | (1+0.1T)²; tropical e^(0.12T) [13] | Initial quality; ice is the real budget |
| Banana | 13–14 °C, 90–95% RH, ethylene under 0.3 µL/L [6] | Respiration Q10 = 3 [14]; green life **to be fitted** | Chill injury below 13 °C; ripening self-heats |
| Mango | 10–13 °C, 85–90% RH, 14–28 d [6] | **To be fitted** | Injury below 10 °C |

MKT = (Ea/R) / −ln(mean of e^(−Ea/RTᵢ)), kelvin, default Ea 83.144 kJ/mol [15]. Neither VVM nor MKT clears a product for use.

## Equations

- Air: C_a·dT_a/dt = UA(T_out − T_a) + Q_leak + Q_fans − hA(T_a − T_p) − Q_cooling
- Pulp: m·c·dT_p/dt = hA(T_a − T_p) + m·q(T_p)
- Budget: dB/dt = −rate(T_p), plus event flags (frozen, chilled, wet)

Stacks and trucks need a third "outer bags" node.

| Constant | Value |
|---|---|
| Potato specific heat | 3,433 J/kg·K [1] |
| Respiration heat | 0.018 W/kg at 3 °C, 0.027 at 15 °C [1]; others 0.012 [16] to 0.036 [6] near 5 °C |
| Wall / roof / floor U | 0.27 / 0.24 / 0.29 W/m²K, new build [1] |
| Wall gain | 12.35 kW per 1,250 t chamber [1], scaled to 172 W/K |
| Vehicle K | 0.40 or 0.70 W/m²K, worsening 3 to 5% a year [17] |
| Vaccine room U | 0.17 to 0.25 W/m²K [18] |
| Air leakage | 2.7 changes a day, FAO example [19] |

Check: a near-empty reefer off for 8 h at 45 °C warmed 20 °C at its worst sensor [20]; the model gives 15 to 23.

## Making it a true twin

A Kalman filter corrects air and pulp at each reading. Nightly, refit wall gain, leakage, air-to-bag transfer and respiration. Take stock mass from the bag count, or only ratios can be found. Publish blind error against "nothing changes".

| Published model | Error | Data |
|---|---|---|
| Banana boxes [14] | 0.04 °C (fit) | Two transports |
| Lab freezers [21] | 0.11–0.19 °C, measured inputs | Normal operation |
| Small truck chamber [22] | 86% fit | 18.4 h |
| Reefer air [23] | Not in °C | 3 to 5 days |
| Citrus truck [24] | Missed a 3 °C core rise | One trip |

I found no blind 24 h forecast for bagged potato. Proposed target, unproven: pulp within 0.5 °C at 24 h. Normal cycling barely moves pulp, so passive logging may not be enough. Ask for one supervised 12 to 24 h cooling-off test.

## Fit or measure on site

Wall gain, leakage, air-to-bag transfer, respiration, cooling per compressor-hour, bag weight and count, variety and use. Put pulp probes in top, middle and door-side bags. Assumed in the script: exposed bag area, porosity, solar gain, vehicle and box sizes.

## Draft changes

- Potato: replace "shelf-life bar" with time to band exit and degree-days.
- Forecast chambers 24 to 72 h ahead, not 2 to 12.
- Replace feature 2 with the paired cut plus a multi-day failure.

## Sources

1. nhb.gov.in/documents/cs1.pdf, pp. 3, 10, 38–41, 50–52
2. potatopro.com/node/3165
3. WHO PQS E004/CB05.3
4. agris.fao.org 65de2fd5b766d82b18fc7d9b (abstract)
5. agris.fao.org 65ded2a80f3e94b9e5d1c7ce (abstract)
6. USDA Handbook 66, ars.usda.gov/is/np/CommercialStorage/CommercialStorage.pdf
7. doi 10.1017/S0021859600060147 (abstract, seed potato)
8. horticulture.ahdb.org.uk/knowledge-library/potato-store-atmosphere-co2-and-processing-quality
9. WHO/IVB/06.10
10. WHO/PQS/E006/IN05.4
11. doi 10.1111/1750-3841.13981 (abstract)
12. doi 10.25959/23230412 (abstract)
13. fao.org/4/v7180e/V7180E0c.htm
14. Jedermann 2014, icia.uni-bremen.de
15. pharmaguideline.com calculator (secondary)
16. ageconsearch.umn.edu/record/324408
17. grimsby.ac.uk/documents/defra/08Jun10_Transport.pdf
18. WHO PQS E001/CR-FR01.3
19. fao.org/4/V3630E/V3630E09.htm
20. edepot.wur.nl/563043
21. arXiv 2306.07772
22. doi 10.1016/j.applthermaleng.2022.119719 (abstract)
23. scitepress.org/Papers/2010/28801/28801.pdf
24. admin.ch/en/newnsb/xjaPhlpg798S

Did not open: ICAR repository, MDPI, FSSAI milk checklist, TU Wien 303519, DOAJ.
