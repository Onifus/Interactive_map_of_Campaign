# Licenses and source study

## Azgaar's Fantasy Map Generator

- Repository: https://github.com/Azgaar/Fantasy-Map-Generator
- License: MIT
- The project documents a separation between state, generators, editors and renderers.
- A built v1.162.0 runtime is embedded under `public/Fantasy-Map-Generator/`; its upstream source and license are documented in `AZGAAR_INTEGRATION.md` and `FWS-INTEGRATION-NOTICE.txt`.
- Future adapters must preserve the MIT copyright notice and license text.

## Watabou TownGeneratorOS

- Repository: https://github.com/watabou/TownGeneratorOS
- License: GPL-3.0
- The repository is a separate OpenFL/Haxe source base and explicitly lacks some features of the current hosted generator.
- No source or compiled GPL artifact is integrated into this project. A future integration must be treated as a deliberate GPL boundary and reviewed before distribution.

## Generated design reference

The initial UI direction was generated as a private visual concept for this project. It is not shipped as a runtime dependency; the map visuals are code-native SVG and CSS.

