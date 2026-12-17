# Neon Vice 2099

A 3D browser open-world vehicle and action game built with **Three.js** and **Vite**. Drive supercars and tanks, fly aircraft and helicopters, sail ocean vessels, explore distinct city districts and landmarks, and switch between multiple visual worlds.

## Current Release — v2.0.0

### Progression & Level System
- **Levels Over Standalone Missions:** Reworked progression around player levels (`LEVEL 1` through `LEVEL 4 ★`) with a live level dock, progress bar, and level-up banners when completing stages (`Mission 1` → Level 2, `Mission 2` → Level 3, `Mission 3` → Level 4, and `Mission 4` for full city completion).
- **Level-Gated Locations & Security Gates:** Added physical 3D laser security gates with warning signs and smooth bounce-back physics (`syncSecurityGates` & `enforceLockedZoneAccess`) that lock major sectors until you reach the required level:
  - **West Grand Prix Stadium (`TRK`):** Unlocks at **Level 2**.
  - **Neon Vice International Airport (`AIR`):** Unlocks at **Level 3**.
  - **South Neon Bay Harbor & Islands (`BAY`):** Unlocks at **Level 4**.
- **Mission Waypoints & Reworked Delivery Trail:** Added mission tracking waypoints on the circular minimap and a zero-collision road-centerline delivery trail guiding you through Emerald Grand Parking, Grand HQ VIP Bay (with relay car spawn), and Magenta VIP Tower.

## Zones & Modes

* **City & HQ Estate:** Downtown blocks, boulevards, avenues, rooftop helipads, and the HQ compound/dealership.
* **North Auto Depot:** Staging area and multi-floor parking logistics zone.
* **West Racetrack:** Grand Prix stadium circuit and paddock garage.
* **East Airport:** Hangars, taxiways, runway, and aerial sky rings.
* **South Bay & Ocean:** Waterfront pier, watercraft, and island routes.

## Controls

* **Move / Steer / Fly:** `W A S D` or Arrow keys (`Space` to brake/fire/climb, `C` to descend in aircraft)
* **Boost / Overdrive:** `Shift`
* **Enter / Exit Vehicle:** `F`
* **Interact / Zone Action:** `E`
* **HQ Dealership:** `B`
* **Missions:** `M`
* **World Theme:** `L`
* **Radio:** `R` (`[` and `]` to adjust volume)
* **Horn:** `G`
* **Help / Cheats:** `H`

## Running Locally

```bash
npm install
npm run dev
