# FleetFX v2.1 — Android

Released 2 January 2027. Successor to FleetFX v2.

## Download

- [Lite](FleetFX-v2.1-Lite.tme) — 1.05 MB
- [Performance](FleetFX-v2.1-Performance.tme) — 1.23 MB
- [Detail](FleetFX-v2.1-Detail.tme) — 1.49 MB

Install **one edition only**. Fully quit Aerofly FS Global, remove previous FleetFX and standalone A330 Realism packs, install the chosen TME, then restart. Your purchased aircraft must already be installed. To roll back, remove v2.1 and reinstall one [v2 edition](../v2/README.md).

## Changes

- Stability: Fleet-wide wing vapor sampling and shared animation calculations, based on the A350 Vulkan orbit test. Fewer overlapping emitters on heavy aircraft and optimized multi-bogie touchdown smoke and startup haze.
- Stock exterior lighting: Removed all FleetFX exterior lighting overrides and 150 added lighting cones per edition. Smoke, vapor, sparks, startup haze, brake glow and skidding smoke remain.
- Contrails: Independent engine N1 activation. Power ramps from zero through 45% N1 to full at 60%; delayed trail zones stop at or below 45%. Existing atmospheric conditions and trail lengths remain.
- Detail: Sheet and main wing-vapor size increased by 7.5% to compensate for sparser sampling. Visual density and Vulkan stability require further device validation.
- Aircraft loading: A320ceo and Learjet 45 moved to the front of the archive and lighting dependencies removed. Both are included; device confirmation is pending.
- All three editions retain 42 engine trail channels, 177 wheel origins and 60 startup outlets across the 19 aircraft definitions.

## Compatibility

Aerofly FS Global on Android. Original exterior lighting is retained. Remove previous FleetFX and standalone A330 Realism packs before installing. All 57 packaged systems passed offline checks. The earlier RC2 A350 test succeeded on Vulkan; v2.1 itself has not been runtime-tested across the fleet. A320ceo and Learjet 45 effect loading remains unconfirmed. PC/Mac unsupported. Automatic split-scimitar selection remains experimental. N1 is fan speed, an approximation of thrust, and may remain above 45% at flight idle. Visual effects remain implemented using additive graphics emitters. Other installed mods may change lighting or affect compatibility.

## Supported aircraft definitions

- Airbus — A319, A320ceo, A320neo, A321, A321XLR, A330-300, A350-1000, A380.
- Boeing — B737 Classic, B737-800, B737-900, B737 MAX 9, B747-400, B777-300ER, B777F, B787-8, B787-9.
- Bombardier — CRJ900 and Learjet 45.

## Verification

The three packages are byte-identical to the Android RC3 test builds. All hashes and ZIP CRC checks were verified before publication. See [SHA256SUMS](SHA256SUMS). No universal runtime or FPS guarantee.

[Community license](LICENSE.md) · [Website](https://dayanisek457.github.io/aerofly-mods/?mod=fleetfx)
