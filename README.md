# Neon Vice 2099

A 3D browser open-world vehicle and action game built with **Three.js** and **Vite**. Drive supercars and tanks, fly aircraft and helicopters, sail ocean vessels, explore distinct city districts and landmarks, and switch between multiple visual worlds.

## Current Release — v1.1.1

* **Vehicles & Physics:** Refined `CyberCar` wheel and steering behavior (including Lamborghini Aventador SVJ and Plasma Phantom boost/exhaust tuning) and added building collapse animation when destroyed by the tank.
* **World & Performance:** Added zone visibility/LOD gating across North Cargo, West Racetrack, and East Airport along with static mesh optimizations to keep frame rates steady during gameplay.
* **GitHub Release:** Tagged and published as `v1.1.1` on `main`.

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
