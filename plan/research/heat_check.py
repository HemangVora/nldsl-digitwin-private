#!/usr/bin/env python3
"""Heat-balance and quality-budget checks for the Lane Twin demo scenarios.

Standard library only.  Run:  python3 heat_check.py
Every constant carries its source. "ASSUMED" = no source opened, must be fitted or measured on site.
Source keys are listed in 03-model-parameters.md.
"""
from math import exp, log, sqrt, pi
import random

# ---------------------------------------------------------------- constants
# Potato store
BAG_KG = 50.0            # kg; NHB cs1.pdf p.38 "50kg Bags"; PotatoPro on Deesa "50-kg". Modasa: CONFIRM
BAGS = 10_000            # about 50,000 bags / 5 chambers (Stage 1 note)
CP_POTATO = 3433.0       # J/kg K; NHB cs1.pdf p.51
Q3, Q15 = 0.018, 0.027   # W/kg respiration at 3 and 15 C; NHB cs1.pdf p.51 (quoting ASHRAE 2006)
Q_LOW_FACTOR = 0.0117 / 0.0190   # 42 kJ/t/h at 4.5 C, Sutton Bridge Report 6 pt 2 (1973) Table 1 (= 0.0117 W/kg)
Q_HIGH_FACTOR = 0.0356 / 0.0194  # 12 mg CO2/kg/h at 5 C, USDA AH66 intro table (= 0.0356 W/kg)
J_PER_MG_CO2 = 2.55 * 4.184      # J per mg CO2; USDA AH66 "1 mg of CO2 yields 2.55 cal"
NHB_T, NHB_VOL = 1250e3, 21 * 16 * 13.7   # kg, m3 per chamber; NHB cs1.pdf p.38
NHB_TRANS_W, NHB_DT = 12350.0, 42.0 - 3.0  # W at 42 C outside, 3 C inside; NHB cs1.pdf pp.50-52
NHB_PULLDOWN_W, NHB_HOLD_W = 84450.0, 32930.0  # W per 1250 t chamber; NHB cs1.pdf pp.40-41
RHO_TUBER = 1089.0       # kg/m3; Empa engrXiv 2292 Table 2.5
K_TUBER = 0.518          # W/m K; same table
PILE_POROSITY = 0.40     # ASSUMED
H_NAT = 3.0              # W/m2 K, air to bags with fans off. ASSUMED
A_EXPOSED = (500.0, 3000.0)      # m2 of bag face seen by room air, low/high. ASSUMED
INSUL_FACTOR = (1.0, 2.0, 3.0)   # x NHB wall gain: new-build, worn, poor. ASSUMED
ACH_DAY = (0.0, 2.7, 24.0)       # air changes/day: sealed; FAO V3630E ch.8 example; door ajar (ASSUMED)
APP_TAU_H = 18.3         # h, "Room 1" time constant shown by the JediSense app; plan/research/05-jedisense-today.md
# Weather: design day
T_OUT, T_WET = 42.0, 22.1        # C dry / wet bulb, Delhi 0.4 %; NHB cs1.pdf p.50
# Vehicles
K_IR, K_IN = 0.40, 0.70          # W/m2 K, insulation class limits; Tassou (Brunel) DEFRA transport slides
K_AGED = 0.70 * 1.5              # same slides: transmission load up 50 % over life
A_REEFER = 75.0                  # m2 outer surface, 20 ft class box. ASSUMED geometry
SOLAR_BOX = 8.0                  # K added to outside air, mean over body in full sun. ASSUMED
SOLAR_TARP = 10.0                # K, same for dark tarpaulin. ASSUMED
H_TARP = 8.0                     # W/m2 K tarpaulin to bags. ASSUMED
# Vaccine
U_VAX = (0.17, 0.25)             # W/m2 K hot zone / temperate limit; WHO PQS E001/CR-FR01.3 cl. 4.2.8
CP_VAX = 3000.0                  # J/kg K, packed vaccine. ASSUMED
VVM = {"VVM30": ((37, 30), (25, 193)), "VVM14": ((37, 14), (25, 90)), "VVM7": ((37, 7), (25, 45)),
       "VVM2": ((37, 2), (5, 225))}   # (C, days to end point); WHO/PQS/E006/IN05.4 Table 1a
EA_MKT = 83144.0                 # J/mol default; pharmaguideline.com MKT calculator page
R = 8.314
# Pasteurised milk shelf life, hours (Ziyaina 2018 abstract, J Food Sci 83:409)
MILK = [(5, 720), (7, 576), (10, 288), (13, 72), (15, 36), (19, 24)]
TMIN_PSEUDO = 265.4 - 273.15     # C; Neumeyer thesis, Univ. Tasmania
CP_WATERY = 3600.0               # J/kg K milk or fish, rounded. ASSUMED


# ---------------------------------------------------------------- helpers
def respiration(t, factor=1.0):
    """W/kg, exponential through the two NHB points."""
    return factor * Q3 * exp(log(Q15 / Q3) / 12.0 * (t - 3.0))


def p_sat(t):                    # Pa, Magnus
    return 611.2 * exp(17.62 * t / (243.12 + t))


def humidity_ratio(tdb, twb):
    ws = 0.622 * p_sat(twb) / (101325 - p_sat(twb))
    return ((2501 - 2.326 * twb) * ws - 1.006 * (tdb - twb)) / (2501 + 1.86 * tdb - 4.186 * twb)


def enthalpy(t, w):              # kJ/kg dry air
    return 1.006 * t + w * (2501 + 1.86 * t)


def dew_point(w):
    p = w * 101325 / (0.622 + w)
    x = log(p / 611.2)
    return 243.12 * x / (17.62 - x)


def chamber(hours, t0=4.0, insul=1.0, ach_day=2.7, a_exp=1000.0, q_factor=1.0, mass=BAGS * BAG_KG,
            t_out=T_OUT, dt=20.0):
    """Two nodes: room air and lumped potatoes, refrigeration and fans off. Returns a list of (h, air, pulp)."""
    vol = mass / (NHB_T / NHB_VOL)
    ua = insul * NHB_TRANS_W / NHB_DT * (mass / NHB_T) ** (2 / 3)
    v_air = vol - mass / RHO_TUBER
    c_air = v_air * 1.2 * 1006
    w_out = humidity_ratio(t_out, T_WET)
    air = pulp = t0
    out, steps = [(0.0, air, pulp)], int(hours * 3600 / dt)
    for i in range(1, steps + 1):
        w_in = 0.622 * p_sat(air) * 0.9 / 101325
        q_inf = ach_day / 86400 * v_air * 1.2 * 1000 * max(0, enthalpy(t_out, w_out) - enthalpy(air, w_in))
        q_ab = H_NAT * a_exp * (air - pulp)
        air += dt * (ua * (t_out - air) + q_inf - q_ab) / c_air
        pulp += dt * (q_ab + respiration(pulp, q_factor) * mass) / (mass * CP_POTATO)
        if i % int(3600 / dt) == 0:
            out.append((i * dt / 3600, air, pulp))
    return out


def hours_to(series, idx, target):
    for a, b in zip(series, series[1:]):
        if b[idx] >= target:
            return a[0] + (target - a[idx]) / (b[idx] - a[idx]) * (b[0] - a[0])
    return None


def lumped(hours, t0, t_env, ua, c, gen_w=0.0):
    tau = c / ua
    t_inf = t_env + gen_w / ua
    return t_inf - (t_inf - t0) * exp(-hours * 3600 / tau)


def slab(hours, t0, t_env, h, k, depth, n=48):
    """1-D conduction into a still bag stack; returns (mean, mean of outer 10 cm)."""
    dx = depth / n
    rho_c = RHO_TUBER * (1 - PILE_POROSITY) * CP_POTATO
    dt = 0.4 * dx * dx * rho_c / k
    u = [t0] * n
    g = 1 / (1 / h + dx / 2 / k)
    for _ in range(int(hours * 3600 / dt)):
        q = [g * (t_env - u[0])] + [k * (u[i] - u[i + 1]) / dx for i in range(n - 1)] + [0.0]
        u = [u[i] + dt * (q[i] - q[i + 1]) / (rho_c * dx) for i in range(n)]
    m = max(1, round(0.10 / dx))
    return sum(u) / n, sum(u[:m]) / m


def arrhenius_ea(p1, p2):
    (t1, d1), (t2, d2) = p1, p2
    return R * log(d2 / d1) / (1 / (t2 + 273.15) - 1 / (t1 + 273.15))


def mkt(profile, ea=EA_MKT):
    """profile: [(hours, C)] -> mean kinetic temperature in C (Haynes)."""
    tot = sum(h for h, _ in profile)
    s = sum(h * exp(-ea / R / (t + 273.15)) for h, t in profile) / tot
    return ea / R / -log(s) - 273.15


def milk_life(t):
    """Log-linear interpolation of the measured points, hours."""
    pts = MILK
    for (a, la), (b, lb) in zip(pts, pts[1:]):
        if t <= b or b == pts[-1][0]:
            return exp(log(la) + (log(lb) - log(la)) * (t - a) / (b - a))


# ---------------------------------------------------------------- report
def section(s):
    print("\n" + s + "\n" + "-" * len(s))


def main():
    mass = BAGS * BAG_KG
    c = mass * CP_POTATO
    section("1. Potato chamber, 10,000 bags, total refrigeration loss at a constant 42 C outside")
    print(f"mass {mass/1e3:.0f} t, heat capacity {c/1e9:.2f} GJ/K, volume {mass/(NHB_T/NHB_VOL):.0f} m3, "
          f"wall gain {NHB_TRANS_W/NHB_DT*(mass/NHB_T)**(2/3):.0f} W/K (NHB insulation)")
    for f, name in ((Q_LOW_FACTOR, "low"), (1.0, "NHB"), (Q_HIGH_FACTOR, "high")):
        print(f"  respiration alone, {name:4s}: {respiration(4, f)*mass/1e3:5.1f} kW = "
              f"{respiration(4, f)*86400/CP_POTATO:.2f} K/day")
    print("  case                                  pulp rise 6 h / 24 h / 72 h   air rise 1 h / 6 h   h to pulp +1 / 8 C / 10 C")
    cases = [("best: NHB walls, sealed, low resp.", 1, 0.0, 3000, Q_LOW_FACTOR),
             ("base: NHB walls, 2.7 ach/day", 1, 2.7, 1000, 1.0),
             ("worn walls x2, 2.7 ach/day", 2, 2.7, 1000, 1.0),
             ("poor walls x3, door ajar 24 ach/day", 3, 24.0, 500, Q_HIGH_FACTOR)]
    for name, ins, ach, a_exp, qf in cases:
        s = chamber(24 * 12, insul=ins, ach_day=ach, a_exp=a_exp, q_factor=qf)
        g = [s[h][2] - 4 for h in (6, 24, 72)]
        x = [hours_to(s, 2, v) for v in (5, 8, 10)]
        print(f"  {name:38s}{g[0]:5.2f} /{g[1]:5.2f} /{g[2]:5.2f} K      "
              f"{s[1][1]-4:5.1f} /{s[6][1]-4:5.1f} K     " + " / ".join(f"{v:.0f}" if v else ">288" for v in x))
    s = chamber(6, t_out=30.0)
    print(f"  base case on a 30 C night: pulp +{s[6][2]-4:.2f} K in 6 h, air +{s[6][1]-4:.1f} K")
    ua = NHB_TRANS_W / NHB_DT * (mass / NHB_T) ** (2 / 3)
    for ins in (1, 3):
        hot = ins * ua * 38 / (0.1 * c) * 86400 + respiration(4) * 86400 / CP_POTATO
        print(f"  hot-spot bound: all wall heat (x{ins}) lands on the outer 10 % of bags: {hot:.1f} K/day, {hot/4:.1f} K in 6 h")
    print(f"  stock time constant (heat capacity / wall gain): {c/ua/3600:.0f} h new walls, {c/ua/3/3600:.0f} h poor walls")
    print(f"  JediSense app's fitted {APP_TAU_H} h would mean only {APP_TAU_H*3600*ua/CP_POTATO/1e3:.0f}-{APP_TAU_H*3600*ua*3/CP_POTATO/1e3:.0f} t of potato behind those walls,"
          f" and would predict +{38*(1-exp(-6/APP_TAU_H)):.0f} K in 6 h")
    surplus = (NHB_PULLDOWN_W - NHB_HOLD_W) * mass / NHB_T
    print(f"  recovery: spare cooling about {surplus/1e3:.0f} kW -> {c/surplus/3600:.0f} h to pull the stock back 1 K")
    v_air = mass / (NHB_T / NHB_VOL) - mass / RHO_TUBER
    ppm_h = respiration(4) * 3600 / J_PER_MG_CO2 * mass / 1e6 / 1.9 / v_air * 1e6
    print(f"  CO2 with no ventilation: +{ppm_h:.0f} ppm/h -> from 2000 to 4000 ppm in {2000/ppm_h:.1f} h")
    dp = dew_point(humidity_ratio(T_OUT, T_WET))
    print(f"  dew point: {dp:.1f} C at 42/22.1 C; {dew_point(0.622*0.8*p_sat(32)/(101325-0.8*p_sat(32))):.1f} C at 32 C, 80 % RH"
          " -> tubers colder than this get wet when outside air reaches them")
    s = chamber(6)
    dd = sum(max(0, x[2] - 4) for x in s[1:]) / 24
    print(f"  day-degrees above 4 C spent in the 6 h cut: {dd:.3f}; same lot held 120 days at 8 C: 480; "
          f"90 days in a farm heap near 25 C: {90*21}")

    section("2. Loaded truck held 6 h at 42 C, refrigeration off")
    m = 10_000.0
    for name, k in (("reefer K=0.40", K_IR), ("reefer K=0.70", K_IN), ("reefer aged K=1.05", K_AGED)):
        t = lumped(6, 4, T_OUT + SOLAR_BOX, k * A_REEFER, m * CP_POTATO, respiration(6) * m)
        print(f"  10 t potato, {name:20s}: mean pulp +{t-4:.1f} K")
    for k_eff in (0.15, 0.5):
        mean, skin = slab(6, 10, T_OUT + SOLAR_TARP, H_TARP, k_eff, 0.48)
        print(f"  10 t potato, tarpaulin, still air, k={k_eff:.2f}: mean +{mean-10:.1f} K, outer 10 cm +{skin-10:.1f} K (start 10 C)")
    tau = BAG_KG * CP_POTATO / (H_TARP * 1.5)
    print(f"  loose 50 kg bag in moving 42 C air: time constant {tau/3600:.1f} h, +{32*(1-exp(-6*3600/tau)):.0f} K in 6 h (start 10 C)")
    for name, kg, area, t0 in (("1 t milk or fish, small van, no ice", 1000, 25, 4), ("300 kg, small van, no ice", 300, 25, 4)):
        t = lumped(6, t0, T_OUT + SOLAR_BOX, K_IN * area, kg * CP_WATERY)
        print(f"  {name}: +{t-t0:.1f} K in 6 h")
    ice = K_IN * 25 * (T_OUT + SOLAR_BOX) * 6 * 3600 / 334e3
    print(f"  ice needed to hold that van at 0 C for 6 h: {ice:.0f} kg")
    for c_shell in (0.0, 1.5e6):
        t = lumped(8, 5, 45, 0.4 * 135, 1040 * 1700 + 80e3 + c_shell)
        print(f"  check vs WUR report 1621 (near-empty 40 ft reefer, 45 C, 8 h off, warmest sensor +20 K), shell {c_shell/1e6:.1f} MJ/K: model +{t-5:.0f} K")

    section("3. Vaccine store and box, 43 C outside, power lost at 5 C")
    area = 28.0                       # m2, 10 m3 room 2.5 x 2 x 2 m
    for kg in (100, 300, 1000):
        for u in U_VAX:
            ua = u * area
            cc = kg * CP_VAX + 10 * 1.2 * 1006
            print(f"  10 m3 room, {kg:4d} kg, U={u:.2f}: {-cc/ua*log((43-8)/(43-5))/3600:5.1f} h to 8 C")
    ua_box = 0.023 / 0.08 * 1.2       # PUF k (NHB cs1 p.10), 8 cm wall, 1.2 m2. ASSUMED geometry
    print(f"  passive box, 5 kg, coolant gone: {-5*CP_VAX/ua_box*log(35/38)/3600:.1f} h to 8 C"
          "  (WHO cold life with frozen packs at 43 C: 48 h short range, 96 h long range)")

    section("4. Quality budget spent by the same 6 h hold")
    for n, (a, b) in VVM.items():
        ea = arrhenius_ea(a, b)
        life42 = a[1] * exp(ea / R * (1 / 315.15 - 1 / 310.15))
        print(f"  {n:5s}: Ea {ea/1e3:.0f} kJ/mol, 6 h at 42 C spends {100*0.25/life42:.1f} % of the VVM")
    print(f"  MKT of 30 days at 5 C with 6 h at 25 C: {mkt([(714, 5), (6, 25)]):.2f} C; with 6 h at -5 C: {mkt([(714, 5), (6, -5)]):.2f} C"
          " (a freeze LOWERS the MKT)")
    for t in (4, 10, 15, 19):
        rr = ((t - TMIN_PSEUDO) / (5 - TMIN_PSEUDO)) ** 2
        print(f"  pasteurised milk at {t:2d} C: measured life {milk_life(t):4.0f} h, square-root model {720/rr:4.0f} h, 6 h spends {100*6/milk_life(t):4.1f} %")
    for t in (5, 10, 15):
        print(f"  chilled fish at {t:2d} C: 6 h spends {6*(1+0.1*t)**2/24:.1f} ice-days (temperate), {6*exp(0.12*t)/24:.1f} (tropical)")

    section("5. SYNTHETIC filter test: learn the net heat gain, then forecast the pulp")
    random.seed(1)
    rate, noise, step = 0.030, 0.10, 1 / 12   # K/h true warming, K sensor noise, h step
    for hrs in (3, 6, 12, 24):
        errs = []
        for _ in range(200):
            temp, q, p = 4.0, 0.0, [[1.0, 0.0], [0.0, 0.01]]        # state: pulp C, warming K/h
            for i in range(1, int(hrs / step) + 1):
                temp += q * step                                    # predict
                p00 = p[0][0] + step * (p[0][1] + p[1][0]) + step * step * p[1][1]
                p01, p11 = p[0][1] + step * p[1][1], p[1][1] + 1e-8
                z = 4.0 + rate * i * step + random.gauss(0, noise)  # correct
                s_ = p00 + noise ** 2
                k0, k1 = p00 / s_, p01 / s_
                e = z - temp
                temp, q = temp + k0 * e, q + k1 * e
                p = [[(1 - k0) * p00, (1 - k0) * p01], [(1 - k0) * p01, p11 - k1 * p01]]
            errs.append(temp + 12 * q - (4.0 + rate * (hrs + 12)))
        print(f"  after {hrs:2d} h of 5-min data: 12 h forecast RMSE {sqrt(sum(e*e for e in errs)/len(errs)):.2f} K")
    print("  (ideal noise and a perfect model; real error will be larger and must be measured)")


if __name__ == "__main__":
    main()
