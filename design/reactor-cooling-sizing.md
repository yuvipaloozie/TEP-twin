# Preliminary reactor cooling hydraulics

**Status** · Screening estimate for the synthetic benchmark. Lines CW-001, CW-002 and CW-003 and return valve TCV-102 are the study boundary. Current drawing and register specifications remain open.

**Working size:** NPS 6 (DN 150), Schedule 40 carbon-steel bore as a calculation basis for all three external line segments. This is a hydraulic candidate. The final schedule, material, class and valve body remain open. For TCV-102 the **required flowing Cv** is about **166** at the 105 m³/h nominal case and **248** at 120 m³/h with the nominal header pressures. Compare installed valve curves at these operating points and at the verified minimum-flow case before choosing a rated Cv.

## Basis and assumptions

| Input | Working basis |
| --- | --- |
| Flow at supply | Approx. 93 and 102 m³/h from the normal and disturbed model cases. 105 m³/h is the calculation nominal. 120 m³/h is an assumed upper design case. Minimum controllable, startup and upset flows remain open. |
| Water properties | Approx. 992 kg/m³ and 0.653 mPa·s at 40 °C. Approx. 962 kg/m³ and 0.297 mPa·s at 95 °C. The model holds mass flow constant, so the hot leg carries about 124 m³/h at 120 m³/h supply. |
| Routing | CW-001 supply: 35 m and fitting K = 5. CW-002 coil outlet to valve: 15 m and K = 4. CW-003 valve to return: 20 m and K = 4. K excludes the control valve and coil. Roughness 0.045 mm. Zero net elevation difference assumed, with the valve at the header elevation for reported port pressures. |
| Coil | 50 kPa at 105 m³/h cold-side reference flow, scaled with flow squared. This is a placeholder until a pressure-drop curve or geometry is available. |
| Utility ties | Low 360 / 260 kPa(a), nominal 440 / 310 kPa(a), high 500 / 325 kPa(a), supply / return measured at the study boundaries. Corresponding differentials are 100, 130 and 175 kPa. Each pair is an assumed scenario. |
| Screening criteria | 2.0 m/s line velocity target for this comparison and a 30 kPa provisional valve pressure-drop allowance at the upper flow case. |

The operating temperature and duty basis come from the [cooling design basis](reactor-cooling-basis.md). The 1993 paper reports a base-case reactor cooling flow of 93.37 m³/h and reactor heat removal of 6,468.7 kW, which agree with the existing checkpoint to screening precision. [Downs & Vogel, Table 1](https://users.abo.fi/khaggblo/RS/Downs.pdf#page=3) · [Line list](../plant/line-list.csv) · [NIST water properties](https://www.nist.gov/srd/nistir-5078)

## Pipe size and pressure budget

Darcy–Weisbach with Haaland friction and local fitting losses. These values exclude the coil and control valve.

| Schedule 40 candidate | Bore | Peak hot-side velocity at 120 m³/h supply | Pipe and fitting loss |
| --- | ---: | ---: | ---: |
| NPS 4 | 102.3 mm | 4.19 m/s | 203.7 kPa |
| NPS 5 | 128.2 mm | 2.66 m/s | 73.7 kPa |
| **NPS 6** | **154.1 mm** | **1.84 m/s** | **32.7 kPa** |

NPS 6 meets the working velocity screen. At 120 m³/h, its pipe and fitting losses split approximately 13.8 kPa on CW-001, 9.0 on CW-002 and 9.9 on CW-003. With the assumed coil load added, fixed loss is about 98 kPa. [Pipe dimensions](https://www.inflectionpointengineering.com/library/references/pipe-schedule-b36-10) · [ASHRAE pipe design](https://handbook.ashrae.org/Handbooks/F21/SI/f21_ch22/f21_ch22_si.aspx)

## TCV-102 sizing points

| Supply flow | Header differential | Pipes + fittings | Coil | Valve drop available | Approx. required Cv |
| --- | ---: | ---: | ---: | ---: | ---: |
| 93 m³/h | 130 kPa | 19.7 kPa | 39.2 kPa | 71.0 kPa | 129 |
| 102 m³/h | 130 kPa | 23.7 kPa | 47.2 kPa | 59.1 kPa | 155 |
| 105 m³/h | 130 kPa | 25.1 kPa | 50.0 kPa | 54.9 kPa | 166 |
| 120 m³/h | 130 kPa | 32.7 kPa | 65.3 kPa | 32.0 kPa | 248 |
| 120 m³/h | 100 kPa | 32.7 kPa | 65.3 kPa | 2.0 kPa | ~990, poor control margin |
| 120 m³/h | 175 kPa | 32.7 kPa | 65.3 kPa | 77.0 kPa | 160 |

The non-choked liquid estimate is Cv = flow in US gpm × √(specific gravity / valve drop in psi), using the hot-side flow and density. The ~990 result is a sign of a starved pressure budget. At 120 m³/h, approximately **128 kPa at the tie-ins** is needed just to cover fixed losses and leave 30 kPa across the valve, before adding any allowance for uncertainty or fouling. Confirm a guaranteed differential above that floor or revisit the flow envelope, coil or routing. [Fisher liquid valve sizing](https://www.emerson.com/is/content/emerson/en/final-control/isolation-valves/documents/control-valve-handbook-en-3661206.pdf)

At the nominal 120 m³/h point the estimated valve inlet/outlet pressures are about 352/320 kPa(a). The outlet is above the approximate 95 °C water vapor pressure of 85 kPa(a). Verify local pressure at pipe high points and the valve vena contracta with the actual elevation profile, reducer factors, vendor recovery and cavitation data, and operating envelope. Check hot-return utility acceptance, available header differential during coincident demand, startup and loss-of-flow cases, and coil differential pressure against the reactor side. The worksheet covers operating hydraulics. Mechanical design pressure, thermal expansion, valve fail action and protection remain open.

Reproduce the 12-case calculation with `node design/reactor-cooling-sizing.mjs`.
