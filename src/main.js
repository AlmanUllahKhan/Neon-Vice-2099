import * as THREE from 'three';

import { AudioEngine } from './audio.js';
import { buildCityWorld, updateWorldProps, resolveBuildingCollision } from './world.js';
import { PlayerController } from './player.js';
import { CyberCar, Aircraft, Tank, createExoticRivalMesh } from './vehicles.js';
import { buildSouthZone, Watercraft } from './south.js';

const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  ('ontouchstart' in window && window.innerWidth < 1024);

const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !IS_MOBILE,
  logarithmicDepthBuffer: false,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(IS_MOBILE ? 1 : Math.min(window.devicePixelRatio, 1.15));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = !IS_MOBILE;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.88;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  1.0,
  IS_MOBILE ? 950 : 1450
);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const audio = new AudioEngine();
const world = buildCityWorld(scene, renderer, { isMobile: IS_MOBILE });
const south = buildSouthZone(scene, world);

// Start player in the Grand HQ Courtyard facing their starter car & skyline
const player = new PlayerController(scene);
player.root.position.set(world.hqStartPos.x, 0.16, world.hqStartPos.z);
player.yaw = Math.PI;
let playerFallVel = 0;
let jetpackEnabled = false;

const fleet = [];

function spawnCarByType(type, x, z, yaw = Math.PI, extra = {}) {
  let veh;
  if (type === 'lambo') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: 0xffd000, accentColor: 0x00e5ff, name: 'Lamborghini Aventador SVJ',
      modelUrl: './models/lambo.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.4,
      maxSpeed: 73, boostSpeed: 92, soundProfile: 'v12', boostAudioUrl: './audio/terzo.mp3', ...extra
    });
  } else if (type === 'hyper') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: 0x0ea5e9, accentColor: 0x38bdf8, name: 'Cyber Hypercar',
      modelUrl: './models/car3.glb', modelRotationY: 0, modelYOffset: -0.06, modelSize: 6.7,
      wheelSpinAxis: 'x', wheelSpinSign: -1, wheelSteerAxis: 'y', wheelSteerSign: 1,
      maxSpeed: 125, boostSpeed: 125, accelPower: 68, boostPower: 110,
      soundProfile: 'electric', boostAudioUrl: null, ...extra
    });
  } else if (type === 'car4') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: 0x06b6d4, accentColor: 0x00f0ff, name: 'Plasma Phantom GT',
      modelUrl: './models/car4.glb', modelRotationY: Math.PI, modelYOffset: 0, modelSize: 6.5,
      maxSpeed: 105, boostSpeed: 132, accelPower: 60, boostPower: 98,
      soundProfile: 'plasma', boostAudioUrl: null, ...extra
    });
  } else if (type === 'car5') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: 0xa855f7, accentColor: 0xe879f9, name: 'Quantum Hover RS',
      modelUrl: './models/car5.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.5,
      maxSpeed: 118, boostSpeed: 148, accelPower: 66, boostPower: 112,
      soundProfile: 'quantum', boostAudioUrl: null, ...extra
    });
  } else if (type === 'car6') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: 0xf43f5e, accentColor: 0xfacc15, name: 'Nova Hyperion X',
      modelUrl: './models/car6.glb', modelRotationY: Math.PI, modelYOffset: 0, modelSize: 6.8,
      maxSpeed: 135, boostSpeed: 165, accelPower: 74, boostPower: 125,
      soundProfile: 'hyperion', boostAudioUrl: null, animateWheels: false, ...extra
    });
  } else if (type === 'tank') {
    veh = new Tank(scene, { x, z, yaw });
  } else {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: 0xe11d48, accentColor: 0xffbe0b, name: 'Supercar #2',
      modelUrl: './models/car2.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.4,
      maxSpeed: 82, boostSpeed: 102, soundProfile: 'v10', boostAudioUrl: null, ...extra
    });
  }

  resolveBuildingCollision(veh.root.position, veh.isTank ? 3.5 : 2.1, world.colliders);
  fleet.push(veh);
  return veh;
}

// HQ Starter Car right in the Grand HQ Courtyard
spawnCarByType('car2', 56.5, 42, Math.PI, { name: 'HQ Supercar #2' });

// West Racetrack Starter Car
spawnCarByType('car2', world.raceStartPos.x, world.raceStartPos.z + 10, world.raceStartYaw, {
  name: 'Grand Prix Race Car',
  isRaceStarter: true
});

// North Cargo Hub 5-Bay Fleet (car2, car3/hyper, Lambo in the middle, car3/hyper, car2)
spawnCarByType('car2',  -28, -522, 0, { name: 'Cargo Supercar #2', isDeliveryStarter: true });
spawnCarByType('hyper', -14, -522, 0, { name: 'Cargo Cyber Hypercar', isDeliveryStarter: true });
spawnCarByType('lambo',   0, -522, 0, { name: 'North Express Lambo SVJ', isDeliveryStarter: true });
spawnCarByType('hyper',  14, -522, 0, { name: 'Cargo Cyber Hypercar II', isDeliveryStarter: true });
spawnCarByType('car2',   28, -522, 0, { name: 'Cargo Supercar GT', isDeliveryStarter: true });

// Airport Aircraft + Steamer moored snug alongside the South Pier wooden dock!
fleet.push(
  new Aircraft(scene, { x: 660, z: 120, yaw: Math.PI, type: 'plane' }),
  new Aircraft(scene, { x: 570, z: -35, yaw: -Math.PI / 2, type: 'heli' }),
  new Watercraft(scene, { x: 24, z: 621.5, yaw: Math.PI / 2, type: 'steamer' })
);

if (world.rooftopHelipads) {
  world.rooftopHelipads.forEach((hp, idx) => {
    const heli = new Aircraft(scene, {
      x: hp.roofPos.x,
      z: hp.roofPos.z,
      yaw: (idx * Math.PI) / 2,
      type: 'heli'
    });
    heli.root.position.y = hp.roofPos.y;
    heli.homeRoofY = hp.roofPos.y;
    fleet.push(heli);
  });
}

let activeCar = null;
let started = false;
let cash = 0;

let raceMissionActive = false;
let raceCountdown = 0;
let raceCP = 0;
let aiRacers = [];
let boostPadCooldown = 0;
const trackTotalLen = world.raceTrackCurve.getLength();
const upVec = new THREE.Vector3(0, 1, 0);

let planeMissionActive = false;
let ringsPassed = 0;

let deliveryMissionActive = false;
let deliveryStage = 0;
let parkHoldTimer = 0;

let islandMissionActive = false;
let islandStage = 0;
let islandHoldTimer = 0;

const missionStatus = { raceDone: false, planeDone: false, deliveryDone: false, islandDone: false };

const topRight = document.getElementById('top-right');

const perfBadge = document.createElement('div');
perfBadge.className = 'hud-chip';
perfBadge.style.cssText = 'border-color:rgba(148,163,184,0.45);color:#cbd5e1;font-size:11px;';
perfBadge.textContent = 'FPS: -- | DC: --';
topRight.appendChild(perfBadge);

const cashBadge = document.createElement('div');
cashBadge.className = 'hud-chip';
cashBadge.style.cssText = 'border-color:#22c55e;color:#22c55e;font-weight:bold;';
cashBadge.textContent = 'CASH: $0';
topRight.appendChild(cashBadge);

function addCash(delta) {
  cash += delta;
  cashBadge.textContent = `CASH: $${cash.toLocaleString()}`;
}

const missionsBtn = document.createElement('button');
missionsBtn.className = 'hud-chip';
missionsBtn.style.cssText = 'cursor:pointer;pointer-events:auto;border-color:#ffbe0b;color:#ffbe0b;background:rgba(15,23,42,0.85);font-weight:bold;';
missionsBtn.textContent = 'MISSIONS [M]';
topRight.appendChild(missionsBtn);

const worldBadge = document.createElement('div');
worldBadge.className = 'hud-chip';
worldBadge.style.borderColor = 'rgba(56, 189, 248, 0.5)';
worldBadge.style.color = '#38bdf8';
worldBadge.textContent = `WORLD: ${world.getThemeName()} [L]`;
topRight.appendChild(worldBadge);

const helpBtn = document.createElement('button');
helpBtn.className = 'hud-chip';
helpBtn.style.cssText = 'cursor:pointer;pointer-events:auto;border-color:#e879f9;color:#e879f9;background:rgba(15,23,42,0.85);font-weight:bold;';
helpBtn.textContent = 'HELP / CHEATS [H]';
topRight.appendChild(helpBtn);

const missionHud = document.createElement('div');
missionHud.className = 'hud-chip';
missionHud.style.cssText = 'display:none;border-color:#22c55e;color:#22c55e;font-weight:bold;';
topRight.appendChild(missionHud);

const countdownEl = document.createElement('div');
countdownEl.style.cssText = 'display:none;position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);font:900 76px monospace;color:#ffbe0b;text-shadow:0 0 28px #ff2a85;pointer-events:none;z-index:1002;';
document.body.appendChild(countdownEl);

// --- MISSION SCREEN MODAL ---
const missionModal = document.createElement('div');
missionModal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:480px;max-width:92vw;max-height:88vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #ffbe0b;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;';
document.body.appendChild(missionModal);

function renderMissionModal() {
  const m1Badge = missionStatus.raceDone
    ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>'
    : raceMissionActive ? '<span style="color:#ff2a85;font-weight:bold;">RACING...</span>' : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';

  const m2Badge = missionStatus.planeDone
    ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>'
    : planeMissionActive ? `<span style="color:#00f0ff;font-weight:bold;">IN PROGRESS (${ringsPassed}/10)</span>` : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';

  const m3Badge = missionStatus.deliveryDone
    ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$6,000)</span>'
    : deliveryMissionActive ? `<span style="color:#f97316;font-weight:bold;">STAGE ${deliveryStage + 1}/3</span>` : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';

  const m4Badge = missionStatus.islandDone
    ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$7,500)</span>'
    : islandMissionActive ? `<span style="color:#38bdf8;font-weight:bold;">ISLAND ${islandStage + 1}/5</span>` : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';

  missionModal.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:#ffbe0b;font-size:17px;font-weight:bold;">
      <span>CITY MISSIONS • CASH: $${cash.toLocaleString()}</span>
      <button id="close-missions" style="background:none;border:1px solid #ffbe0b;color:#ffbe0b;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #ff2a85;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#ff2a85;">MISSION 1: MEGA RACETRACK GRAND PRIX</b>${m1Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Enter the parked Race Car at the West Racetrack (or press <b>[E]</b>) to beat Ferrari, Bugatti & McLaren!</div>
      <button id="start-m1-btn" style="background:#ff2a85;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${raceMissionActive ? 'STOP RACE' : 'TELEPORT TO RACETRACK'}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #00f0ff;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#00f0ff;">MISSION 2: SKY RING MASTER (PLANE)</b>${m2Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Enter the Neon Vice Jet at the East Airport to start automatically. Fly through all 10 wide sky loops!</div>
      <button id="go-airport-btn" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">TELEPORT TO AIRPORT RUNWAY</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #f97316;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#f97316;">MISSION 3: MULTI-FLOOR GARAGE PARKING</b>${m3Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Press <b>[E]</b> anywhere in the North Cargo Hub to deliver through Level 1, Level 2, and Level 3 VIP Rooftop!</div>
      <button id="go-north-btn" style="background:#f97316;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${deliveryMissionActive ? 'STOP DELIVERY' : 'TELEPORT TO NORTH CARGO HUB'}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #38bdf8;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#38bdf8;">MISSION 4: 5-ISLAND STEAMER DELIVERY</b>${m4Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Board the Steamer at South Pier and hold <b>5 seconds</b> at each of the 5 themed islands!</div>
      <button id="go-south-btn" style="background:#38bdf8;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${islandMissionActive ? 'STOP ISLAND DELIVERY' : 'TELEPORT TO SOUTH PIER'}</button>
    </div>
    <div style="margin-top:12px;color:#94a3b8;text-align:center;">Press [M] or [ESC] to close</div>
  `;

  document.getElementById('close-missions').addEventListener('click', closeModals);
  document.getElementById('start-m1-btn').addEventListener('click', () => {
    closeModals();
    if (raceMissionActive) stopRaceMission('RACE STOPPED');
    else {
      const pos = activeCar ? activeCar.root.position : player.root.position;
      pos.set(world.raceStartPos.x + 8, 0.09, world.raceStartPos.z + 18);
      showToast('AT RACETRACK! ENTER THE RACE CAR [F] OR PRESS [E]');
    }
  });
  document.getElementById('go-airport-btn').addEventListener('click', () => {
    const pos = activeCar ? activeCar.root.position : player.root.position;
    pos.set(640, 0.09, 120);
    closeModals();
    showToast('AT RUNWAY! PRESS [F] TO ENTER THE JET & START MISSION 2');
  });
  document.getElementById('go-north-btn').addEventListener('click', () => {
    closeModals();
    if (deliveryMissionActive) stopDeliveryMission('DELIVERY MISSION CANCELLED');
    else {
      const pos = activeCar ? activeCar.root.position : player.root.position;
      pos.set(world.northStartPos.x, 0.09, world.northStartPos.z + 14);
      showToast('AT NORTH CARGO HUB! PRESS [E] ANYWHERE TO START DELIVERY');
    }
  });
  document.getElementById('go-south-btn').addEventListener('click', () => {
    closeModals();
    if (islandMissionActive) stopIslandMission('ISLAND DELIVERY CANCELLED');
    else {
      const pos = activeCar ? activeCar.root.position : player.root.position;
      pos.set(22, 0.25, 610);
      showToast('AT SOUTH PIER! PRESS [F] TO BOARD STEAMER & START MISSION 4');
    }
  });
}

// --- CAR DEALERSHIP GARAGE MODAL ---
const garageModal = document.createElement('div');
garageModal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:440px;max-width:92vw;max-height:86vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #facc15;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;';
document.body.appendChild(garageModal);

function renderGarageModal() {
  garageModal.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:#facc15;font-size:17px;font-weight:bold;">
      <span>HQ DEALERSHIP • CASH: $${cash.toLocaleString()}</span>
      <button id="close-garage" style="background:none;border:1px solid #facc15;color:#facc15;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Lamborghini Aventador SVJ</b><br><span style="color:#94a3b8;">V12 Supercar • $3,000</span></div>
      <button class="buy-btn" data-car="lambo" data-cost="3000" style="background:#facc15;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Cyber Hypercar</b><br><span style="color:#94a3b8;">600 KM/H Electric • $6,000</span></div>
      <button class="buy-btn" data-car="hyper" data-cost="6000" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Plasma Phantom GT (Car 4)</b><br><span style="color:#94a3b8;">Plasma Octave Engine • $7,500</span></div>
      <button class="buy-btn" data-car="car4" data-cost="7500" style="background:#06b6d4;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Quantum Hover RS (Car 5)</b><br><span style="color:#94a3b8;">Sci-Fi Turbine Synth • $9,000</span></div>
      <button class="buy-btn" data-car="car5" data-cost="9000" style="background:#a855f7;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Nova Hyperion X (Car 6)</b><br><span style="color:#94a3b8;">Cyberpunk Warp Sub-Bass • $12,000</span></div>
      <button class="buy-btn" data-car="car6" data-cost="12000" style="background:#f43f5e;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;">
      <div><b>Beast Tank</b><br><span style="color:#94a3b8;">Destroys Buildings & Cars • $10,000</span></div>
      <button class="buy-btn" data-car="tank" data-cost="10000" style="background:#ff2a85;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
  `;
  document.getElementById('close-garage').addEventListener('click', closeModals);
  garageModal.querySelectorAll('.buy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cost = Number(btn.dataset.cost);
      const type = btn.dataset.car;
      if (cash < cost) {
        showToast(`NEED $${cost.toLocaleString()} (YOU HAVE $${cash.toLocaleString()}) — COMPLETE MISSIONS!`);
        return;
      }
      addCash(-cost);
      const sp = world.garageSpawnPos;
      spawnCarByType(type, sp.x, sp.z, Math.PI);
      audio.playDoorChime();
      closeModals();
      showToast('PURCHASED! DELIVERED TO HQ COURTYARD');
    });
  });
}

// --- CHEAT CODES MODAL ---
const cheatModal = document.createElement('div');
cheatModal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:440px;max-width:92vw;padding:22px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #00f0ff;color:#f8fafc;font:13px/1.55 monospace;z-index:1000;pointer-events:auto;';
cheatModal.innerHTML = `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;color:#00f0ff;font-size:16px;font-weight:bold;">
    <span>CHEAT CODES (TYPE WHILE OPEN)</span>
    <button id="close-cheats" style="background:none;border:1px solid #00f0ff;color:#00f0ff;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
  </div>
  <div><b>SHIP</b> — Spawn Giant Neon Vice Ship in South Ocean</div>
  <div><b>BEAST</b> — Spawn Beast Tank (Space=Shell, Shift+Space=Big Bullet)</div>
  <div><b>LAMBO</b> / <b>HYPER</b> / <b>CAR2</b> / <b>CAR4</b> / <b>CAR5</b> / <b>CAR6</b> — Spawn Cars</div>
  <div><b>PLANE</b> / <b>HELI</b> — Spawn Neon Vice Jet or Chopper</div>
  <div><b>TRACK</b> / <b>AIRPORT</b> / <b>CARGO</b> / <b>BAY</b> / <b>HQ</b> — Teleport</div>
  <div><b>GARAGE</b> — Open HQ Car Dealership Shop</div>
  <div><b>ROCKET</b> — Toggle Player Jetpack (Hold Space on foot)</div>
  <div><b>TURBO</b> — 800 KM/H Overdrive on current car</div>
  <div><b>MONEY</b> — Add +$10,000 Cash</div>
  <div><b>MOON</b> — Low Gravity • <b>GIANT</b>/<b>TINY</b> — Car Size</div>
  <div><b>SNOW</b> / <b>RAIN</b> — Toggle Weather • <b>FLIP</b> / <b>CLEAR</b> — Utility</div>
  <div id="cheat-typing" style="margin-top:10px;padding:6px 10px;border-radius:8px;background:rgba(0,240,255,0.12);color:#00f0ff;font-weight:bold;">TYPING: _</div>
  <div style="margin-top:6px;color:#94a3b8;">[ESC] Close • [M] Missions • [B] HQ Garage • [E] Elevator/Mission • [L] World</div>
`;
document.body.appendChild(cheatModal);

const cheatTypingEl = document.getElementById('cheat-typing');
const keys = {};
let cheatBuffer = '';

function isHelpOpen() { return cheatModal.style.display === 'block'; }
function isAnyModalOpen() {
  return cheatModal.style.display === 'block' || missionModal.style.display === 'block' || garageModal.style.display === 'block';
}
function closeModals() {
  cheatModal.style.display = 'none';
  missionModal.style.display = 'none';
  garageModal.style.display = 'none';
  cheatBuffer = '';
  cheatTypingEl.textContent = 'TYPING: _';
}
function openHelp() {
  closeModals();
  cheatModal.style.display = 'block';
  for (const k in keys) keys[k] = false;
  if (document.pointerLockElement) document.exitPointerLock();
}
function openMissions() {
  closeModals();
  renderMissionModal();
  missionModal.style.display = 'block';
  for (const k in keys) keys[k] = false;
  if (document.pointerLockElement) document.exitPointerLock();
}
function openGarage() {
  closeModals();
  renderGarageModal();
  garageModal.style.display = 'block';
  for (const k in keys) keys[k] = false;
  if (document.pointerLockElement) document.exitPointerLock();
}

helpBtn.addEventListener('click', () => (isHelpOpen() ? closeModals() : openHelp()));
document.getElementById('close-cheats').addEventListener('click', closeModals);
missionsBtn.addEventListener('click', () => (missionModal.style.display === 'block' ? closeModals() : openMissions()));

const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;top:90px;left:50%;transform:translateX(-50%);padding:10px 22px;border-radius:999px;background:rgba(15,23,42,0.92);border:1px solid #00f0ff;color:#00f0ff;font:bold 14px monospace;opacity:0;transition:opacity 0.25s;pointer-events:none;z-index:1001;';
document.body.appendChild(toast);
let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2800);
}

function isInZone(pos, zone) {
  return !!(zone && pos.x >= zone.minX && pos.x <= zone.maxX && pos.z >= zone.minZ && pos.z <= zone.maxZ);
}

// --- MISSION 1: GRAND PRIX RACE ---
function startRaceMission() {
  if (!activeCar || activeCar.isAircraft || activeCar.isTank || activeCar.isWatercraft) {
    showToast('ENTER A CAR FIRST TO START THE RACE!');
    return;
  }
  stopDeliveryMission();
  stopIslandMission();
  raceMissionActive = true;
  raceCountdown = 3.2;
  raceCP = 0;

  world.raceGate.visible = true;
  world.raceGate.position.copy(world.raceCheckpoints[0].pos);
  world.raceGate.rotation.y = world.raceCheckpoints[0].yaw;

  const startTan = world.raceTrackCurve.getTangentAt(0).normalize();
  const startRight = new THREE.Vector3().crossVectors(startTan, upVec).normalize();
  activeCar.root.position.copy(world.raceStartPos).addScaledVector(startRight, 9);
  activeCar.yaw = world.raceStartYaw;
  activeCar.speed = 0;
  camYaw = world.raceStartYaw;

  aiRacers.forEach((r) => scene.remove(r.mesh));
  aiRacers = [];
  const rivals = [
    { brand: 'ferrari', lane: -9, speed: 74 },
    { brand: 'bugatti', lane: -3, speed: 80 },
    { brand: 'mclaren', lane:  3, speed: 77 }
  ];
  rivals.forEach((cfg) => {
    const mesh = createExoticRivalMesh(cfg.brand);
    mesh.scale.setScalar(1.3);
    const pt = world.raceTrackCurve.getPointAt(0);
    mesh.position.copy(pt).addScaledVector(startRight, cfg.lane);
    mesh.rotation.y = world.raceStartYaw;
    scene.add(mesh);
    aiRacers.push({ mesh, t: 0, lane: cfg.lane, speed: cfg.speed });
  });

  missionHud.style.display = 'block';
  missionHud.textContent = `RACE CP: 0 / ${world.raceCheckpoints.length}`;
  audio.playDoorChime();
}

function stopRaceMission(msg) {
  raceMissionActive = false;
  raceCountdown = 0;
  countdownEl.style.display = 'none';
  world.raceGate.visible = false;
  aiRacers.forEach((r) => scene.remove(r.mesh));
  aiRacers = [];
  if (!planeMissionActive && !deliveryMissionActive && !islandMissionActive) missionHud.style.display = 'none';
  if (msg) showToast(msg);
}

// --- MISSION 2: PLANE SKY RINGS ---
function startPlaneMission() {
  stopRaceMission();
  stopDeliveryMission();
  stopIslandMission();
  planeMissionActive = true;
  ringsPassed = 0;
  world.resetPlaneRings();
  missionHud.style.display = 'block';
  missionHud.textContent = 'SKY RINGS: 0 / 10';
  showToast('MISSION 2 STARTED! FLY THROUGH ALL 10 WIDE SKY LOOPS!');
}

// --- MISSION 3: MULTI-FLOOR GARAGE PARKING ---
function startDeliveryMission() {
  if (!activeCar || activeCar.isAircraft || activeCar.isTank || activeCar.isWatercraft) {
    // Auto-seat player into the nearest North Cargo car (defaults to center Lambo) if on foot!
    const cargoCar = fleet.find((c) => c.isDeliveryStarter && c.name.includes('Lambo')) ||
      fleet.find((c) => c.isDeliveryStarter);
    if (cargoCar && isInZone(player.root.position, world.northCargoZone)) {
      enterFleetVehicle(cargoCar, false);
    } else {
      showToast('ENTER A CAR FIRST TO START DELIVERY!');
      return;
    }
  }
  stopRaceMission();
  stopIslandMission();
  deliveryMissionActive = true;
  deliveryStage = 0;
  parkHoldTimer = 0;
  world.setDeliveryStageMarker(0);
  missionHud.style.display = 'block';
  missionHud.textContent = 'STAGE 1/3: LEVEL 1 BAY';
  audio.playDoorChime();
  showToast('FOLLOW THE TRAIL INTO EMERALD GRAND PARKING (LEVEL 1)!');
}

function stopDeliveryMission(msg) {
  deliveryMissionActive = false;
  deliveryStage = 0;
  parkHoldTimer = 0;
  world.setDeliveryStageMarker(-1);
  if (!raceMissionActive && !planeMissionActive && !islandMissionActive) missionHud.style.display = 'none';
  if (msg) showToast(msg);
}

// --- MISSION 4: SOUTH ISLAND PACKAGE DELIVERY (WITH 5s UNLOAD WAIT) ---
function startIslandMission() {
  stopRaceMission();
  stopDeliveryMission();
  islandMissionActive = true;
  islandStage = 0;
  islandHoldTimer = 0;
  south.setIslandTarget(0);
  missionHud.style.display = 'block';
  missionHud.textContent = `ISLAND 1/5: ${south.islands[0].name}`;
  audio.playDoorChime();
  showToast('MISSION 4 STARTED! HOLD 5s AT EACH ISLAND TO DELIVER!');
}

function stopIslandMission(msg) {
  islandMissionActive = false;
  islandStage = 0;
  islandHoldTimer = 0;
  south.setIslandTarget(-1);
  if (!raceMissionActive && !planeMissionActive && !deliveryMissionActive) missionHud.style.display = 'none';
  if (msg) showToast(msg);
}

// --- SMOOTH CHASE CAMERA ---
let camYaw = Math.PI;
let camPitch = 0.20;
let currentCamDist = 10.0;
let mouseIdleTimer = 0;
const camPivot = new THREE.Vector3();
const camTargetPos = new THREE.Vector3();
const camLookAt = new THREE.Vector3();

// --- INPUTS ---
window.addEventListener('keydown', (e) => {
  if (!started) return;

  if (missionModal.style.display === 'block' || garageModal.style.display === 'block') {
    if (e.code === 'Escape' || e.code === 'KeyM' || e.code === 'KeyB') closeModals();
    return;
  }

  if (isHelpOpen()) {
    if (e.code === 'Escape') { closeModals(); return; }
    if (e.code === 'Backspace') {
      cheatBuffer = cheatBuffer.slice(0, -1);
      cheatTypingEl.textContent = `TYPING: ${cheatBuffer || '_'}`;
      return;
    }
    if (e.key && /^[a-zA-Z0-9]$/.test(e.key) && !e.repeat) {
      cheatBuffer = (cheatBuffer + e.key.toUpperCase()).slice(-10);
      cheatTypingEl.textContent = `TYPING: ${cheatBuffer}`;

      const pos = activeCar ? activeCar.root.position : player.root.position;
      const frontX = pos.x + Math.sin(camYaw) * 8;
      const frontZ = pos.z + Math.cos(camYaw) * 8;
      let matched = true;

      if (cheatBuffer.endsWith('SHIP')) {
        const sx = pos.z > 540 ? pos.x + 18 : 0;
        const sz = pos.z > 540 ? pos.z : 690;
        fleet.push(new Watercraft(scene, { x: sx, z: sz, yaw: 0, type: 'ship' }));
        showToast('CHEAT: GIANT MEGA SHIP SPAWNED IN SOUTH OCEAN!');
      } else if (cheatBuffer.endsWith('BEAST')) {
        spawnCarByType('tank', frontX, frontZ, camYaw);
        showToast('CHEAT: BEAST TANK SPAWNED IN FRONT OF YOU!');
      } else if (cheatBuffer.endsWith('LAMBO')) {
        spawnCarByType('lambo', frontX, frontZ, camYaw);
        showToast('CHEAT: LAMBORGHINI AVENTADOR SVJ SPAWNED!');
      } else if (cheatBuffer.endsWith('HYPER')) {
        spawnCarByType('hyper', frontX, frontZ, camYaw);
        showToast('CHEAT: CYBER HYPERCAR SPAWNED!');
      } else if (cheatBuffer.endsWith('CAR2')) {
        spawnCarByType('car2', frontX, frontZ, camYaw);
        showToast('CHEAT: SUPERCAR #2 SPAWNED!');
      } else if (cheatBuffer.endsWith('CAR4')) {
        spawnCarByType('car4', frontX, frontZ, camYaw);
        showToast('CHEAT: PLASMA PHANTOM GT (CAR 4) SPAWNED!');
      } else if (cheatBuffer.endsWith('CAR5')) {
        spawnCarByType('car5', frontX, frontZ, camYaw);
        showToast('CHEAT: QUANTUM HOVER RS (CAR 5) SPAWNED!');
      } else if (cheatBuffer.endsWith('CAR6')) {
        spawnCarByType('car6', frontX, frontZ, camYaw);
        showToast('CHEAT: NOVA HYPERION X (CAR 6) SPAWNED!');
      } else if (cheatBuffer.endsWith('TRACK')) {
        pos.set(world.raceStartPos.x + 8, 0.09, world.raceStartPos.z + 18);
        showToast('AT RACETRACK! ENTER THE RACE CAR [F] OR PRESS [E]');
      } else if (cheatBuffer.endsWith('CARGO')) {
        pos.set(world.northStartPos.x, 0.09, world.northStartPos.z + 14);
        showToast('AT NORTH CARGO HUB! PRESS [E] ANYWHERE TO START DELIVERY');
      } else if (cheatBuffer.endsWith('BAY')) {
        pos.set(22, 0.25, 610);
        showToast('AT SOUTH PIER! BOARD STEAMER [F] OR TYPE SHIP');
      } else if (cheatBuffer.endsWith('GARAGE')) {
        openGarage();
      } else if (cheatBuffer.endsWith('AIRPORT')) {
        pos.set(640, 0.09, 120);
        showToast('CHEAT: TELEPORTED TO AIRPORT RUNWAY');
      } else if (cheatBuffer.endsWith('PLANE')) {
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'plane' }));
        showToast('CHEAT: NEON VICE JET SPAWNED! PRESS [F] TO FLY');
      } else if (cheatBuffer.endsWith('HELI')) {
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'heli' }));
        showToast('CHEAT: NEON VICE CHOPPER SPAWNED! PRESS [F] TO FLY');
      } else if (cheatBuffer.endsWith('ROCKET')) {
        jetpackEnabled = !!player.toggleJetpack();
        player.root.traverse((c) => {
          if (c.isLight) c.visible = false;
          if (c.isMesh) c.castShadow = false;
        });
        showToast(jetpackEnabled ? 'CHEAT: ROCKET JETPACK ON (HOLD SPACE)' : 'CHEAT: ROCKET JETPACK OFF');
      } else if (cheatBuffer.endsWith('TURBO') && activeCar && !activeCar.isTank) {
        activeCar.maxSpeed = 165; activeCar.boostSpeed = 165;
        showToast('CHEAT: 800 KM/H TURBO OVERDRIVE!');
      } else if (cheatBuffer.endsWith('MONEY')) {
        addCash(10000);
        showToast(`CHEAT: +$10,000 (TOTAL: $${cash.toLocaleString()})`);
      } else if (cheatBuffer.endsWith('MOON')) {
        player.gravity = player.gravity < 15 ? 26 : 9;
        showToast(player.gravity < 15 ? 'CHEAT: MOON GRAVITY ON' : 'CHEAT: NORMAL GRAVITY');
      } else if (cheatBuffer.endsWith('GIANT') && activeCar) {
        activeCar.root.scale.setScalar(1.8);
        showToast('CHEAT: GIANT CAR MODE!');
      } else if (cheatBuffer.endsWith('TINY') && activeCar) {
        activeCar.root.scale.setScalar(0.55);
        showToast('CHEAT: TINY CAR MODE!');
      } else if (cheatBuffer.endsWith('SNOW')) {
        const on = world.toggleSnow();
        showToast(on ? 'CHEAT: SNOWFALL ON' : 'CHEAT: SNOWFALL OFF');
      } else if (cheatBuffer.endsWith('RAIN')) {
        const on = world.toggleRain();
        showToast(on ? 'CHEAT: RAINSTORM ON' : 'CHEAT: RAINSTORM OFF');
      } else if (cheatBuffer.endsWith('FLIP') && activeCar) {
        activeCar.root.rotation.set(0, activeCar.yaw, 0);
        activeCar.root.position.y = Math.max(0.2, world.getSurfaceHeight(activeCar.root.position.x, activeCar.root.position.z, activeCar.root.position.y));
        showToast('CHEAT: VEHICLE FLIPPED UPRIGHT');
      } else if (cheatBuffer.endsWith('HQ')) {
        pos.set(world.hqStartPos.x, 0.16, world.hqStartPos.z);
        showToast('CHEAT: TELEPORTED TO GRAND HQ COURTYARD');
      } else if (cheatBuffer.endsWith('CLEAR')) {
        world.trafficCars.forEach((tc) => {
          if (tc.mesh.position.distanceTo(pos) < 80) {
            if (tc.axis === 'x') tc.mesh.position.x = -tc.limit;
            else tc.mesh.position.z = -tc.limit;
          }
        });
        showToast('CHEAT: NEARBY TRAFFIC CLEARED');
      } else {
        matched = false;
      }

      if (matched) {
        audio.playDoorChime();
        cheatBuffer = '';
        cheatTypingEl.textContent = 'TYPING: _';
      }
    }
    return;
  }

  keys[e.code] = true;

  if (e.code === 'KeyM' && !e.repeat) { openMissions(); return; }
  if (e.code === 'KeyH' && !e.repeat) { openHelp(); return; }

  if (e.code === 'KeyB' && !e.repeat) {
    if (!activeCar && player.root.position.distanceTo(world.garagePos) < 11) {
      openGarage();
    } else {
      showToast('WALK ONTO THE GOLD HQ DEALERSHIP PAD [HQ] TO BUY CARS');
    }
    return;
  }

  if (e.code === 'KeyE' && !e.repeat) {
    const pos = activeCar ? activeCar.root.position : player.root.position;
    if (!activeCar && world.rooftopHelipads) {
      for (const hp of world.rooftopHelipads) {
        if (player.root.position.distanceTo(hp.elevPos) < 5.5) {
          player.root.position.set(hp.roofPos.x + 4, hp.roofPos.y, hp.roofPos.z + 3);
          playerFallVel = 0;
          audio.playDoorChime();
          showToast(`ROOFTOP HELIPAD: ${hp.name} — PRESS [F] TO STEAL CHOPPER`);
          return;
        }
      }
    }
    // Anywhere inside North Cargo Hub triggers Mission 3 (on foot or in a car!)
    if (!deliveryMissionActive && isInZone(pos, world.northCargoZone)) {
      startDeliveryMission();
      return;
    }
    if (activeCar && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft) {
      if (!raceMissionActive && activeCar.root.position.distanceTo(world.raceStartPos) < 42) {
        startRaceMission();
        return;
      }
    }
  }

  if ((e.code === 'KeyL' || e.key.toLowerCase() === 'l') && !e.repeat) {
    player.root.traverse((c) => { if (c.isMesh) c.castShadow = false; });
    worldBadge.textContent = `WORLD: ${world.cycleTheme()} [L]`;
    return;
  }
  if (e.code === 'KeyF' && !e.repeat) toggleVehicle();
  if (e.code === 'KeyG' && activeCar) audio.playHorn();
  if (e.code === 'KeyR' && !e.repeat) {
    const on = audio.toggleRadio();
    document.getElementById('radio-badge').textContent = on ? 'RADIO: NEON FM [R]' : 'RADIO: OFF [R]';
  }
  if (e.code === 'BracketLeft') audio.adjustRadioVolume(-0.1);
  if (e.code === 'BracketRight') audio.adjustRadioVolume(0.1);
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

window.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement === canvas) {
    camYaw -= e.movementX * 0.0026;
    camPitch = THREE.MathUtils.clamp(camPitch + e.movementY * 0.0020, 0.06, 0.48);
    mouseIdleTimer = 0;
  }
});

canvas.addEventListener('click', () => {
  if (started && !IS_MOBILE && !isAnyModalOpen() && document.pointerLockElement !== canvas) {
    canvas.requestPointerLock();
  }
});

const ui = {
  startScreen: document.getElementById('start-screen'),
  hud: document.getElementById('hud'),
  modeBadge: document.getElementById('mode-badge'),
  prompt: document.getElementById('interact-prompt'),
  speedo: document.getElementById('speedo'),
  speedNum: document.getElementById('speed-num'),
  nitroFill: document.getElementById('nitro-fill'),
  minimap: document.getElementById('minimap')
};
const mctx = ui.minimap.getContext('2d');

document.getElementById('btn-start').addEventListener('click', () => {
  audio.init();
  fleet.forEach((car) => audio.preloadBoostSample(car.boostAudioUrl));
  started = true;
  ui.startScreen.classList.add('hidden');
  ui.hud.classList.remove('hidden');
  if (!IS_MOBILE) canvas.requestPointerLock();
});

function findNearestVehicle() {
  let best = null;
  let bestDist = Infinity;
  for (const car of fleet) {
    const limit = car.isWatercraft && car.type === 'ship' ? 28 : car.isWatercraft ? 18 : 8.5;
    const d = player.root.position.distanceTo(car.root.position);
    if (d < limit && d < bestDist) {
      bestDist = d;
      best = { type: 'fleet', target: car, name: car.name };
    }
  }
  if (world.trafficCars) {
    for (const tc of world.trafficCars) {
      if (tc.isStolen || tc.isDestroyed) continue;
      const d = player.root.position.distanceTo(tc.mesh.position);
      if (d < 8.5 && d < bestDist) {
        bestDist = d;
        best = { type: 'traffic', target: tc, name: tc.name };
      }
    }
  }
  // Stealable parked cars inside all multi-floor parking garages!
  if (world.parkedCars) {
    for (const pc of world.parkedCars) {
      if (pc.isStolen) continue;
      if (Math.abs(player.root.position.y - pc.y) > 3.5) continue;
      const d = Math.hypot(player.root.position.x - pc.x, player.root.position.z - pc.z);
      if (d < 7.5 && d < bestDist) {
        bestDist = d;
        best = { type: 'parked', target: pc, name: pc.name };
      }
    }
  }
  return best;
}

function enterFleetVehicle(veh, autoTriggerMission = true) {
  activeCar = veh;
  activeCar.abandonedTimer = 0;
  player.setVisible(false);
  audio.setInCar(true);
  audio.playDoorChime();
  camYaw = activeCar.yaw;
  camPitch = 0.20;
  const modePrefix = activeCar.isAircraft ? 'FLYING' : activeCar.isWatercraft ? 'SAILING' : 'DRIVING';
  ui.modeBadge.textContent = `${modePrefix}: ${activeCar.name.toUpperCase()}`;
  ui.speedo.classList.remove('hidden');
  ui.prompt.classList.add('hidden');

  if (!autoTriggerMission) return;
  if (activeCar.isAircraft && activeCar.type === 'plane') {
    startPlaneMission();
  } else if (activeCar.isRaceStarter && !raceMissionActive) {
    startRaceMission();
  } else if (activeCar.isDeliveryStarter && !deliveryMissionActive) {
    startDeliveryMission();
  } else if (activeCar.isWatercraft && !islandMissionActive) {
    startIslandMission();
  }
}

function toggleVehicle() {
  if (activeCar) {
    const exitOffset = activeCar.isWatercraft && activeCar.type === 'ship' ? 12 : 3.6;
    const yOut = Math.max(0.09, activeCar.root.position.y);
    const tryPos = new THREE.Vector3(
      activeCar.root.position.x + Math.cos(activeCar.yaw) * exitOffset,
      yOut,
      activeCar.root.position.z - Math.sin(activeCar.yaw) * exitOffset
    );

    // Exiting a boat near an island dock or South Pier dock snaps you smoothly onto the walkable dock!
    if (activeCar.isWatercraft) {
      let landedOnDock = false;
      if (Math.hypot(activeCar.root.position.x - 24, activeCar.root.position.z - 610) < 22) {
        tryPos.set(24, 0.24, 613);
        landedOnDock = true;
      } else if (south.islands) {
        for (const isl of south.islands) {
          if (activeCar.root.position.distanceTo(isl.dockCenter) < 24 || activeCar.root.position.distanceTo(isl.dockPos) < 22) {
            tryPos.set(isl.dockCenter.x, 1.18, isl.dockCenter.z);
            landedOnDock = true;
            break;
          }
          if (Math.hypot(activeCar.root.position.x - isl.center.x, activeCar.root.position.z - isl.center.z) < isl.radius + 14) {
            const ang = Math.atan2(activeCar.root.position.x - isl.center.x, activeCar.root.position.z - isl.center.z);
            const sx = isl.center.x + Math.sin(ang) * (isl.radius * 0.85);
            const sz = isl.center.z + Math.cos(ang) * (isl.radius * 0.85);
            tryPos.set(sx, south.getIslandSurfaceHeight(sx, sz) || 2.95, sz);
            landedOnDock = true;
            break;
          }
        }
      }
      if (!landedOnDock && south.getIslandSurfaceHeight) {
        const islH = south.getIslandSurfaceHeight(tryPos.x, tryPos.z);
        if (islH !== null) tryPos.y = islH;
      }
    } else {
      const blockedRight =
        resolveBuildingCollision(tryPos.clone(), 0.9, world.colliders) ||
        south.isWaterAt(tryPos.x, tryPos.z);

      if (blockedRight) {
        tryPos.set(
          activeCar.root.position.x - Math.cos(activeCar.yaw) * exitOffset,
          yOut,
          activeCar.root.position.z + Math.sin(activeCar.yaw) * exitOffset
        );
        resolveBuildingCollision(tryPos, 0.9, world.colliders);
      }
    }

    // Save stolen cars permanently if parked inside the Grand HQ Compound!
    if (activeCar.sourceTraffic && isInZone(activeCar.root.position, world.hqZone)) {
      if (!activeCar.savedInHQ) {
        activeCar.savedInHQ = true;
        showToast(`${activeCar.name.toUpperCase()} SAVED IN HQ GARAGE!`);
      }
    }

    player.root.position.copy(tryPos);
    playerFallVel = 0;
    player.setVisible(true);
    activeCar.abandonedTimer = 0;

    if (activeCar.isAircraft && activeCar.type === 'plane') {
      planeMissionActive = false;
      world.setPlaneRingsVisible(false);
      missionHud.style.display = 'none';
    }

    activeCar = null;
    audio.setInCar(false);
    audio.playDoorChime();
    ui.modeBadge.textContent = 'ON FOOT';
    ui.speedo.classList.add('hidden');
  } else {
    const near = findNearestVehicle();
    if (!near) return;

    if (near.type === 'traffic') {
      const tc = near.target;
      tc.isStolen = true;
      scene.remove(tc.mesh);
      const stolen = spawnCarByType(
        tc.carType || 'car4',
        tc.mesh.position.x,
        tc.mesh.position.z,
        tc.mesh.rotation.y,
        { name: tc.name, sourceTraffic: tc }
      );
      enterFleetVehicle(stolen, false);
    } else if (near.type === 'parked') {
      const pc = near.target;
      world.stealParkedCar(pc);
      const stolen = spawnCarByType(
        pc.carType || 'car5',
        pc.x,
        pc.z,
        pc.rotY,
        { name: pc.name }
      );
      stolen.root.position.y = pc.y + 0.09;
      enterFleetVehicle(stolen, false);
      showToast(`STOLE PARKED ${pc.name.toUpperCase()}!`);
    } else {
      enterFleetVehicle(near.target, true);
    }
  }
}

// --- HEADING-UP ROTATING TACTICAL RADAR MINIMAP (Always points in player's walking/driving direction!) ---
function drawMinimap(focusPos, focusYaw) {
  const w = ui.minimap.width;
  const h = ui.minimap.height;
  const r = Math.min(w, h) / 2 - 3;
  const scale = 0.23;
  const cullDist = r / scale + 80;
  const mapRot = focusYaw - Math.PI;
  const cosR = Math.cos(mapRot);
  const sinR = Math.sin(mapRot);

  mctx.clearRect(0, 0, w, h);
  mctx.save();

  mctx.beginPath();
  mctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
  mctx.clip();

  mctx.fillStyle = '#073352';
  mctx.fillRect(0, 0, w, h);

  mctx.translate(w / 2, h / 2);

  // Rotate world map layer so forward facing direction ALWAYS points straight UP
  mctx.save();
  mctx.rotate(mapRot);

  mctx.fillStyle = '#0b1224';
  const landZones = [
    [-446, -446, 892, 962],
    [-1302, -480, 820, 960],
    [482, -195, 280, 390],
    [-90, -592, 180, 130],
    [-14, 512, 28, 134],
    [-484, -14, 42, 28],
    [444, -14, 42, 28],
    [-14, -464, 28, 22]
  ];
  for (const [lx, lz, lw, lh] of landZones) {
    mctx.fillRect((lx - focusPos.x) * scale, (lz - focusPos.z) * scale, lw * scale, lh * scale);
  }

  if (south.islands) {
    for (const isl of south.islands) {
      const ix = (isl.center.x - focusPos.x) * scale;
      const iz = (isl.center.z - focusPos.z) * scale;
      if (Math.hypot(ix, iz) > r + 25) continue;
      mctx.fillStyle = '#fde68a';
      mctx.beginPath(); mctx.arc(ix, iz, isl.radius * scale, 0, Math.PI * 2); mctx.fill();
      mctx.fillStyle = '#16a34a';
      mctx.beginPath(); mctx.arc(ix, iz, isl.radius * 0.72 * scale, 0, Math.PI * 2); mctx.fill();
    }
  }

  const gridLimit = 8 * world.blockStep;
  if (world.roadNetwork) {
    for (const rd of world.roadNetwork) {
      mctx.strokeStyle = rd.isBlvd ? 'rgba(226, 232, 240, 0.42)' : 'rgba(148, 163, 184, 0.24)';
      mctx.lineWidth = rd.width * scale;
      mctx.beginPath();
      if (rd.axis === 'z') {
        const rx = (rd.coord - focusPos.x) * scale;
        if (Math.abs(rx) > r + 40) continue;
        mctx.moveTo(rx, (-gridLimit - focusPos.z) * scale);
        mctx.lineTo(rx, (gridLimit - focusPos.z) * scale);
      } else {
        const rz = (rd.coord - focusPos.z) * scale;
        if (Math.abs(rz) > r + 40) continue;
        mctx.moveTo((-gridLimit - focusPos.x) * scale, rz);
        mctx.lineTo((gridLimit - focusPos.x) * scale, rz);
      }
      mctx.stroke();
    }
  }

  mctx.strokeStyle = 'rgba(226, 232, 240, 0.48)';
  mctx.lineWidth = 24 * scale;
  mctx.beginPath();
  mctx.moveTo((444 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.lineTo((564 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.moveTo((-444 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.lineTo((-564 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.moveTo((0 - focusPos.x) * scale, (-444 - focusPos.z) * scale);
  mctx.lineTo((0 - focusPos.x) * scale, (-496 - focusPos.z) * scale);
  mctx.moveTo((0 - focusPos.x) * scale, (444 - focusPos.z) * scale);
  mctx.lineTo((0 - focusPos.x) * scale, (642 - focusPos.z) * scale);
  mctx.stroke();

  mctx.fillStyle = '#1e293b';
  for (const b of world.colliders) {
    if (b.minY !== undefined && b.minY > 2) continue;
    if (Math.abs(b.minX - focusPos.x) > cullDist || Math.abs(b.minZ - focusPos.z) > cullDist) continue;
    if (b.shape === 'circle') {
      mctx.beginPath();
      mctx.arc((b.cx - focusPos.x) * scale, (b.cz - focusPos.z) * scale, b.r * scale, 0, Math.PI * 2);
      mctx.fill();
    } else {
      mctx.fillRect((b.minX - focusPos.x) * scale, (b.minZ - focusPos.z) * scale, (b.maxX - b.minX) * scale, (b.maxZ - b.minZ) * scale);
    }
  }

  if (world.mapStructures) {
    for (const s of world.mapStructures) {
      const sx = (s.minX - focusPos.x) * scale;
      const sz = (s.minZ - focusPos.z) * scale;
      const sw = Math.max(4, (s.maxX - s.minX) * scale);
      const sh = Math.max(4, (s.maxZ - s.minZ) * scale);
      mctx.fillStyle = s.color;
      mctx.fillRect(sx, sz, sw, sh);
      mctx.strokeStyle = '#ffffff';
      mctx.lineWidth = 1;
      mctx.strokeRect(sx, sz, sw, sh);
    }
  }

  if (world.rooftopHelipads) {
    mctx.fillStyle = '#00f0ff';
    for (const hp of world.rooftopHelipads) {
      const hx = (hp.roofPos.x - focusPos.x) * scale;
      const hz = (hp.roofPos.z - focusPos.z) * scale;
      if (Math.hypot(hx, hz) > r + 10) continue;
      mctx.beginPath(); mctx.arc(hx, hz, 3, 0, Math.PI * 2); mctx.fill();
    }
  }

  if (deliveryMissionActive) {
    const wps = world.getDeliveryWaypoints();
    if (wps && wps.length >= 2) {
      mctx.strokeStyle = '#00f0ff';
      mctx.lineWidth = 2.6;
      mctx.beginPath();
      wps.forEach((pt, idx) => {
        const px = (pt.x - focusPos.x) * scale;
        const pz = (pt.z - focusPos.z) * scale;
        if (idx === 0) mctx.moveTo(px, pz);
        else mctx.lineTo(px, pz);
      });
      mctx.stroke();
    }
  }

  mctx.restore(); // End rotated world layer; draw upright icons, compass & player arrow on top!

  function projectRotated(wx, wz, maxClamp = r - 12) {
    const dx = (wx - focusPos.x) * scale;
    const dz = (wz - focusPos.z) * scale;
    let rx = dx * cosR - dz * sinR;
    let rz = dx * sinR + dz * cosR;
    const d = Math.hypot(rx, rz);
    if (d > maxClamp) { rx = (rx / d) * maxClamp; rz = (rz / d) * maxClamp; }
    return [rx, rz];
  }

  mctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  mctx.lineWidth = 1;
  mctx.beginPath(); mctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); mctx.stroke();

  if (deliveryMissionActive) {
    const target = world.deliveryStages[deliveryStage]?.pos;
    if (target) {
      const [dx, dz] = projectRotated(target.x, target.z, r - 10);
      mctx.fillStyle = '#22c55e';
      mctx.beginPath(); mctx.arc(dx, dz, 4.5, 0, Math.PI * 2); mctx.fill();
      mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.5; mctx.stroke();
    }
  }

  if (islandMissionActive) {
    const targetIsl = south.islands[islandStage]?.dockPos;
    if (targetIsl) {
      const [ix, iz] = projectRotated(targetIsl.x, targetIsl.z, r - 10);
      mctx.fillStyle = '#38bdf8';
      mctx.beginPath(); mctx.arc(ix, iz, 5, 0, Math.PI * 2); mctx.fill();
      mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.5; mctx.stroke();
    }
  }

  if (planeMissionActive && activeCar && activeCar.type === 'plane') {
    for (const ring of world.planeRings) {
      if (ring.passed) continue;
      const [rx, rz] = projectRotated(ring.pos.x, ring.pos.z, r - 10);
      mctx.fillStyle = '#ffbe0b';
      mctx.beginPath(); mctx.arc(rx, rz, 4, 0, Math.PI * 2); mctx.fill();
    }
  }

  if (world.landmarks) {
    mctx.font = 'bold 8px monospace';
    mctx.textAlign = 'center';
    for (const lm of world.landmarks) {
      const [lx, lz] = projectRotated(lm.x, lm.z, r - 14);
      mctx.fillStyle = lm.color;
      mctx.beginPath(); mctx.arc(lx, lz, 3.2, 0, Math.PI * 2); mctx.fill();
      mctx.fillText(lm.label, lx, lz - 5);
    }
  }

  // Rotating North Compass Marker on Rim
  const nx = sinR * (r - 9);
  const ny = -cosR * (r - 9);
  mctx.fillStyle = '#ef4444';
  mctx.beginPath(); mctx.arc(nx, ny, 7, 0, Math.PI * 2); mctx.fill();
  mctx.fillStyle = '#ffffff';
  mctx.font = 'bold 9px monospace';
  mctx.textAlign = 'center';
  mctx.fillText('N', nx, ny + 3);

  // Player Arrow Fixed Pointing Straight UP (direction of travel)
  mctx.fillStyle = '#ff2a85';
  mctx.strokeStyle = '#ffffff';
  mctx.lineWidth = 1.2;
  mctx.beginPath();
  mctx.moveTo(0, -7); mctx.lineTo(5, 6); mctx.lineTo(0, 3); mctx.lineTo(-5, 6);
  mctx.closePath();
  mctx.fill();
  mctx.stroke();

  mctx.restore();

  mctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
  mctx.lineWidth = 2;
  mctx.beginPath();
  mctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
  mctx.stroke();
}

function shouldUpdateVehicle(c) {
  if (c === activeCar || c.isAircraft || c.isWatercraft || c.needsGroundSnap) return true;
  if (Math.abs(c.speed) > 0.05) return true;
  if (c.isTank && (c.projectiles.length || c.explosions.length || c.fires.length)) return true;
  return false;
}

let frameCount = 0;
let lastTime = performance.now();
let fpsFrames = 0;
let fpsLastTime = performance.now();

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) lastTime = performance.now();
});

function animate(now) {
  requestAnimationFrame(animate);
  if (document.hidden) return;

  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (started) {
    if (boostPadCooldown > 0) boostPadCooldown -= dt;
    mouseIdleTimer += dt;
    const focusPos = activeCar ? activeCar.root.position : player.root.position;
    updateWorldProps(dt, world, focusPos, frameCount);
    south.updateSouth(dt);

    // Handle stolen AI cars: permanently saved if parked inside HQ, otherwise cleanly returned to their road lane!
    for (let i = fleet.length - 1; i >= 0; i--) {
      const c = fleet[i];
      if (c.sourceTraffic && c !== activeCar) {
        if (c.savedInHQ || isInZone(c.root.position, world.hqZone)) {
          if (!c.savedInHQ) {
            c.savedInHQ = true;
            showToast(`${c.name.toUpperCase()} SAVED IN HQ GARAGE!`);
          }
          c.abandonedTimer = 0;
          continue;
        }
        c.abandonedTimer += dt;
        if (c.abandonedTimer >= 10) {
          const tc = c.sourceTraffic;
          const resetAlong = -tc.dir * (tc.limit - 25);
          if (tc.axis === 'x') {
            tc.mesh.position.set(resetAlong, 0.11, tc.roadCoord + tc.laneOffset);
          } else {
            tc.mesh.position.set(tc.roadCoord - tc.laneOffset, 0.11, resetAlong);
          }
          tc.mesh.rotation.y = tc.homeRotY;
          tc.currentSpeed = tc.maxSpeed;
          tc.isStolen = false;
          scene.add(tc.mesh);
          scene.remove(c.root);
          fleet.splice(i, 1);
        }
      }
    }

    if (raceMissionActive) {
      if (raceCountdown > 0) {
        raceCountdown -= dt;
        countdownEl.style.display = 'block';
        if (raceCountdown > 2) countdownEl.textContent = '3';
        else if (raceCountdown > 1) countdownEl.textContent = '2';
        else if (raceCountdown > 0) countdownEl.textContent = '1';
        else {
          countdownEl.textContent = 'GO!';
          audio.playHorn();
          setTimeout(() => { countdownEl.style.display = 'none'; }, 900);
        }
      } else {
        for (const r of aiRacers) {
          r.t += (r.speed / trackTotalLen) * dt;
          if (r.t >= 1.0) {
            stopRaceMission('AI RIVAL FINISHED 1ST! TRY AGAIN');
            break;
          }
          const pt = world.raceTrackCurve.getPointAt(r.t);
          const tan = world.raceTrackCurve.getTangentAt(r.t).normalize();
          const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
          r.mesh.position.copy(pt).addScaledVector(right, r.lane);
          r.mesh.position.y = 0.09;
          r.mesh.rotation.y = Math.atan2(tan.x, tan.z);
        }
      }
    }

    if (activeCar) {
      const activeKeys = raceMissionActive && raceCountdown > 0 ? {} : keys;
      for (const c of fleet) {
        if (!shouldUpdateVehicle(c)) continue;
        const yBefore = c.root.position.y;
        c.update(dt, activeKeys, c === activeCar, world, fleet, audio);
        if (!c.isWatercraft) {
          const surfY = world.getSurfaceHeight(c.root.position.x, c.root.position.z, yBefore);
          if (!c.isAircraft) {
            c.root.position.y = surfY >= yBefore ? surfY : Math.max(surfY, yBefore - 18 * dt);
          } else if (c.root.position.y < surfY) {
            c.root.position.y = surfY;
            if (c.vy < 0) c.vy = 0;
          }
        }
      }
      player.root.position.copy(activeCar.root.position);

      if (!activeCar.isAircraft && !activeCar.isWatercraft && south.isWaterAt(activeCar.root.position.x, activeCar.root.position.z)) {
        activeCar.speed *= 0.85;
        activeCar.root.position.y -= 4.5 * dt;
        if (activeCar.root.position.y < -1.6) {
          showToast('VEHICLE SANK IN WATER! RETURNING TO HQ');
          const sinkCar = activeCar;
          toggleVehicle();
          player.root.position.y = -0.88;
          sinkCar.root.position.set(56.5, 0.16, 42);
        }
      }

      if (activeCar) {
        if (boostPadCooldown <= 0 && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && world.boostPads) {
          for (const pad of world.boostPads) {
            if (activeCar.root.position.distanceTo(pad.pos) < 9.5) {
              activeCar.speed = Math.max(activeCar.speed, activeCar.boostSpeed * 1.15);
              boostPadCooldown = 1.5;
              audio.playDoorChime();
              showToast('NITRO BOOST PAD!');
              break;
            }
          }
        }

        const speedNorm = Math.min(1, Math.abs(activeCar.speed) / activeCar.maxSpeed);
        audio.updateVehicleAudio(true, speedNorm, activeCar.isBoosting, activeCar.driftIntensity, activeCar.soundProfile, activeCar.boostAudioUrl);
        ui.speedNum.textContent = activeCar.getSpeedKMH();
        ui.nitroFill.style.width = `${activeCar.nitro}%`;

        if (!raceMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && activeCar.root.position.distanceTo(world.raceStartPos) < 42) {
          ui.prompt.innerHTML = 'VICE GRAND PRIX — Press <b>[E]</b> to Start Race';
          ui.prompt.classList.remove('hidden');
        } else if (!deliveryMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && isInZone(activeCar.root.position, world.northCargoZone)) {
          ui.prompt.innerHTML = 'NORTH CARGO HUB — Press <b>[E]</b> to Start Multi-Floor Garage Parking';
          ui.prompt.classList.remove('hidden');
        } else {
          ui.prompt.classList.add('hidden');
        }

        if (raceMissionActive && raceCountdown <= 0) {
          const targetCP = world.raceCheckpoints[raceCP];
          if (activeCar.root.position.distanceTo(targetCP.pos) < 26) {
            audio.playDoorChime();
            raceCP++;
            if (raceCP >= world.raceCheckpoints.length) {
              missionStatus.raceDone = true;
              addCash(5000);
              stopRaceMission('MISSION 1 COMPLETE! 1ST PLACE! +$5,000');
            } else {
              const next = world.raceCheckpoints[raceCP];
              world.raceGate.position.copy(next.pos);
              world.raceGate.rotation.y = next.yaw;
              missionHud.textContent = `RACE CP: ${raceCP} / ${world.raceCheckpoints.length}`;
            }
          }
        }

        if (planeMissionActive && activeCar.isAircraft && activeCar.type === 'plane') {
          for (const ring of world.planeRings) {
            if (ring.passed) continue;
            if (activeCar.root.position.distanceTo(ring.pos) < 36) {
              ring.passed = true;
              ring.mat.color.setHex(0x22c55e);
              ring.mat.opacity = 0.25;
              ringsPassed++;
              audio.playDoorChime();
              missionHud.textContent = `SKY RINGS: ${ringsPassed} / 10`;

              if (ringsPassed >= world.planeRings.length) {
                planeMissionActive = false;
                missionStatus.planeDone = true;
                addCash(5000);
                showToast('MISSION 2 COMPLETE! +$5,000 REWARD!');
                setTimeout(() => {
                  world.setPlaneRingsVisible(false);
                  missionHud.style.display = 'none';
                }, 2000);
              } else {
                showToast(`SKY RING ${ringsPassed} / 10 CLEARED!`);
              }
            }
          }
        }

        if (deliveryMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft) {
          const stageObj = world.deliveryStages[deliveryStage];
          const distToSlot = activeCar.root.position.distanceTo(stageObj.pos);
          const onRightFloor = Math.abs(activeCar.root.position.y - stageObj.pos.y) < 2.6;

          if (distToSlot < 6.0 && onRightFloor) {
            if (Math.abs(activeCar.speed) < 4.0) {
              parkHoldTimer += dt;
              missionHud.textContent = `PARKING SLOT ${deliveryStage + 1}/3: ${Math.min(100, Math.round(parkHoldTimer * 100))}%`;
              if (parkHoldTimer >= 1.0) {
                parkHoldTimer = 0;
                deliveryStage++;
                audio.playDoorChime();
                if (deliveryStage >= world.deliveryStages.length) {
                  missionStatus.deliveryDone = true;
                  addCash(6000);
                  stopDeliveryMission('MISSION 3 COMPLETE! ALL 3 FLOORS PARKED! +$6,000');
                } else {
                  world.setDeliveryStageMarker(deliveryStage);
                  showToast(`STAGE ${deliveryStage} PARKED! FOLLOW TRAIL TO ${world.deliveryStages[deliveryStage].name}`);
                }
              }
            } else {
              parkHoldTimer = 0;
              missionHud.textContent = `BRAKE INSIDE PARKING BAY ${deliveryStage + 1}/3!`;
            }
          } else {
            parkHoldTimer = 0;
            const floorHint = !onRightFloor ? ' (CLIMB WEST RAMP!)' : '';
            missionHud.textContent = `STAGE ${deliveryStage + 1}/3 • ${Math.round(distToSlot)}m${floorHint}`;
          }
        }
      }
    } else {
      const yBeforeP = player.root.position.y;
      const thrustingJetpack = !!(jetpackEnabled && keys['Space']);
      player.update(dt, keys, camYaw, world);

      const inWaterXZ = south.isWaterAt(player.root.position.x, player.root.position.z);

      if (thrustingJetpack) {
        playerFallVel = 0;
        if (player.root.position.y < 0.25) {
          player.root.position.y = Math.max(player.root.position.y + 18 * dt, 0.25);
        } else if (player.root.position.y <= yBeforeP + 0.001) {
          player.root.position.y = Math.min(180, player.root.position.y + 18 * dt);
        }
        player.root.rotation.x = 0;
        player.root.rotation.z = 0;
        ui.modeBadge.textContent = 'JETPACK';
      } else if (inWaterXZ && player.root.position.y <= 0.15) {
        player.root.position.y = -0.88;
        player.root.rotation.x = 0;
        player.root.rotation.z = 0;
        playerFallVel = 0;
        if (player.vy !== undefined) player.vy = 0;
        ui.modeBadge.textContent = 'IN WATER';
      } else {
        player.root.rotation.x = 0;
        player.root.rotation.z = 0;
        if (ui.modeBadge.textContent === 'IN WATER' || ui.modeBadge.textContent === 'JETPACK') {
          ui.modeBadge.textContent = 'ON FOOT';
        }

        const pSurfY = inWaterXZ
          ? -0.88
          : world.getSurfaceHeight(player.root.position.x, player.root.position.z, player.root.position.y + 1.2);

        const playerMovedY = Math.abs(player.root.position.y - yBeforeP) > 0.001;

        if (player.root.position.y > pSurfY + 0.05) {
          if (!playerMovedY) {
            playerFallVel -= 24 * dt;
            player.root.position.y = Math.max(pSurfY, player.root.position.y + playerFallVel * dt);
          } else {
            playerFallVel = 0;
          }
        } else {
          player.root.position.y = pSurfY;
          playerFallVel = 0;
          if (player.vy !== undefined && player.vy < 0) player.vy = 0;
        }
      }

      for (const c of fleet) {
        if (!shouldUpdateVehicle(c)) continue;
        const yBefore = c.root.position.y;
        c.update(dt, keys, false, world, fleet, audio);
        if (!c.isWatercraft) {
          const surfY = world.getSurfaceHeight(c.root.position.x, c.root.position.z, yBefore);
          if (!c.isAircraft) {
            c.root.position.y = surfY >= yBefore ? surfY : Math.max(surfY, yBefore - 18 * dt);
          } else if (c.root.position.y < surfY) {
            c.root.position.y = surfY;
            if (c.vy < 0) c.vy = 0;
          }
        }
      }
      audio.updateVehicleAudio(false, 0, false, 0);
      audio.updateFootsteps(dt, !inWaterXZ && !thrustingJetpack && player.isMoving && player.root.position.y <= 6.5, player.isSprinting);

      const nearGarage = player.root.position.distanceTo(world.garagePos) < 11;
      const inCargo = !deliveryMissionActive && isInZone(player.root.position, world.northCargoZone);
      const near = findNearestVehicle();
      let nearHeliElev = null;
      if (world.rooftopHelipads) {
        for (const hp of world.rooftopHelipads) {
          if (player.root.position.distanceTo(hp.elevPos) < 5.5) { nearHeliElev = hp; break; }
        }
      }

      if (nearGarage) {
        ui.prompt.innerHTML = 'Press <b>[B]</b> to Open HQ Car Dealership';
        ui.prompt.classList.remove('hidden');
      } else if (nearHeliElev) {
        ui.prompt.innerHTML = `Press <b>[E]</b> for ${nearHeliElev.name} Elevator`;
        ui.prompt.classList.remove('hidden');
      } else if (inCargo && near) {
        ui.prompt.innerHTML = `Press <b>[F]</b> to Enter ${near.name} • Press <b>[E]</b> to Start Cargo Delivery`;
        ui.prompt.classList.remove('hidden');
      } else if (inCargo) {
        ui.prompt.innerHTML = 'NORTH CARGO HUB — Press <b>[E]</b> to Start Delivery Mission';
        ui.prompt.classList.remove('hidden');
      } else if (near) {
        const action = (near.type === 'traffic' || near.type === 'parked') ? 'Steal' : near.target.isWatercraft ? 'Board' : 'Enter';
        ui.prompt.innerHTML = `Press <b>[F]</b> to ${action} ${near.name}`;
        ui.prompt.classList.remove('hidden');
      } else {
        ui.prompt.classList.add('hidden');
      }
    }

    // Mission 4 Island Delivery with 5-second hold/unload wait (works in Steamer OR on foot at the island dock!)
    if (islandMissionActive) {
      const targetIsl = south.islands[islandStage];
      const checkPos = activeCar ? activeCar.root.position : player.root.position;
      const distDock = checkPos.distanceTo(targetIsl.dockPos);
      const distCenter = Math.hypot(checkPos.x - targetIsl.center.x, checkPos.z - targetIsl.center.z);
      const triggerR = activeCar && activeCar.type === 'ship' ? 36 : 24;

      if (distDock < triggerR || distCenter < targetIsl.radius + 10) {
        islandHoldTimer += dt;
        const left = Math.max(0, 5.0 - islandHoldTimer);
        missionHud.textContent = `DELIVERING AT ${targetIsl.name}: ${left.toFixed(1)}s`;
        if (islandHoldTimer >= 5.0) {
          islandHoldTimer = 0;
          islandStage++;
          audio.playDoorChime();
          if (islandStage >= south.islands.length) {
            missionStatus.islandDone = true;
            addCash(7500);
            stopIslandMission('MISSION 4 COMPLETE! ALL 5 ISLANDS DELIVERED! +$7,500');
          } else {
            south.setIslandTarget(islandStage);
            missionHud.textContent = `ISLAND ${islandStage + 1}/5: ${south.islands[islandStage].name}`;
            showToast(`PACKAGE DELIVERED! NEXT: ${south.islands[islandStage].name}`);
          }
        }
      } else {
        islandHoldTimer = 0;
        missionHud.textContent = `ISLAND ${islandStage + 1}/5 • ${Math.round(distDock)}m`;
      }
    }

    const focusYaw = activeCar ? activeCar.yaw : player.yaw;
    if (++frameCount % 5 === 0 && !isAnyModalOpen()) drawMinimap(focusPos, focusYaw);

    if (activeCar && mouseIdleTimer > 1.2) {
      camPitch = THREE.MathUtils.lerp(camPitch, 0.20, Math.min(1, dt * 3));
      if (Math.abs(activeCar.speed) > 1.5) {
        const diff = ((activeCar.yaw - camYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        camYaw += diff * Math.min(1, dt * 3.5);
      }
    }

    const garageZone = activeCar && !activeCar.isAircraft && !activeCar.isWatercraft
      ? world.getParkingZoneAt(focusPos.x, focusPos.z)
      : null;
    const isUnderCeiling = garageZone && focusPos.y < (garageZone.floors - 1) * garageZone.floorH - 0.5;

    const targetDist = activeCar
      ? (activeCar.isWatercraft
        ? (activeCar.type === 'ship' ? 44.0 : 15.0)
        : activeCar.isAircraft ? 15.0
          : activeCar.isTank ? 12.5
            : isUnderCeiling ? 8.2
              : activeCar.isBoosting ? 11.4 : 10.0)
      : 5.2;
    currentCamDist = THREE.MathUtils.lerp(currentCamDist, targetDist, Math.min(1, dt * 6));

    const pivotHeight = activeCar
      ? (activeCar.isWatercraft && activeCar.type === 'ship' ? 10.0 : activeCar.isAircraft ? 2.4 : activeCar.isTank ? 2.6 : 1.9)
      : 1.6;
    camPivot.set(focusPos.x, focusPos.y + pivotHeight, focusPos.z);

    const floorY = activeCar && !activeCar.isAircraft && !activeCar.isWatercraft ? focusPos.y : 0;
    const maxCamY = isUnderCeiling ? floorY + garageZone.floorH - 2.2 : Infinity;
    const rawCamY = camPivot.y + Math.sin(camPitch) * currentCamDist;

    camTargetPos.set(
      camPivot.x - Math.sin(camYaw) * Math.cos(camPitch) * currentCamDist,
      THREE.MathUtils.clamp(rawCamY, floorY + 1.2, maxCamY),
      camPivot.z - Math.cos(camYaw) * Math.cos(camPitch) * currentCamDist
    );
    camera.position.lerp(camTargetPos, Math.min(1, dt * 12));

    camLookAt.set(
      camPivot.x + Math.sin(camYaw) * (activeCar ? 6.0 : 3.0),
      camPivot.y + 0.3,
      camPivot.z + Math.cos(camYaw) * (activeCar ? 6.0 : 3.0)
    );
    camera.lookAt(camLookAt);

    const targetFov = activeCar && activeCar.isBoosting ? 76 : activeCar ? 62 : 58;
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 6);
    camera.updateProjectionMatrix();
  }

  renderer.render(scene, camera);

  fpsFrames++;
  if (now - fpsLastTime >= 500) {
    const fps = Math.round((fpsFrames * 1000) / (now - fpsLastTime));
    perfBadge.textContent = `FPS: ${fps} | DC: ${renderer.info.render.calls}`;
    fpsFrames = 0;
    fpsLastTime = now;
  }
}

requestAnimationFrame(animate);