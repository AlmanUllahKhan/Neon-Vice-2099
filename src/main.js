import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

import { AudioEngine } from './audio.js';
import { buildCityWorld, updateWorldProps, resolveBuildingCollision } from './world.js';
import { PlayerController } from './player.js';
import { CyberCar, Aircraft, Tank } from './vehicles.js';
import { buildSouthZone, Watercraft } from './south.js';

const IS_MOBILE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  ('ontouchstart' in window && window.innerWidth < 1024);

const rivalLoader = new GLTFLoader();
const rivalDraco = new DRACOLoader();
rivalDraco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
rivalLoader.setDRACOLoader(rivalDraco);

const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !IS_MOBILE,
  logarithmicDepthBuffer: false,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(IS_MOBILE ? Math.min(window.devicePixelRatio, 1.15) : Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = !IS_MOBILE;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.94;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  1.6,
  IS_MOBILE ? 1150 : 1750
);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const audio = new AudioEngine();
const world = buildCityWorld(scene, renderer, { isMobile: IS_MOBILE });
const south = buildSouthZone(scene, world);

const player = new PlayerController(scene);
player.root.position.set(world.hqStartPos.x, 0.16, world.hqStartPos.z);
player.yaw = Math.PI;
let jetpackEnabled = false;

const fleet = [];
const raceTrackZone = { minX: -1302, maxX: -482, minZ: -480, maxZ: 480 };
const airportZone = { minX: 482, maxX: 1022, minZ: -380, maxZ: 380 };

function applyCustomPaintToRoot(root, paintHex) {
  if (paintHex === null || paintHex === undefined) return;
  root.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    if (child.userData._customPaintHex === paintHex) return;

    const meshName = (child.name || '').toLowerCase();
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    const painted = mats.map((m) => {
      const mName = (m.name || '').toLowerCase();
      const isSkipPart =
        m.transparent ||
        mName.includes('glass') || mName.includes('window') || mName.includes('windshield') ||
        mName.includes('tire') || mName.includes('tyre') || mName.includes('rubber') ||
        mName.includes('wheel') || mName.includes('rim') || mName.includes('brake') ||
        mName.includes('light') || mName.includes('lamp') || mName.includes('flame') ||
        mName.includes('exhaust') || mName.includes('interior') || mName.includes('seat') ||
        meshName.includes('wheel') || meshName.includes('tire') || meshName.includes('glass') ||
        meshName.includes('light') || meshName.includes('flame');

      if (isSkipPart || !m.color) return m;

      const lum = m.color.r * 0.299 + m.color.g * 0.587 + m.color.b * 0.114;
      if (lum > 0.14 || m.map) {
        const cm = m.clone();
        cm.color.setHex(paintHex);
        if (cm.metalness !== undefined) cm.metalness = 0.72;
        if (cm.roughness !== undefined) cm.roughness = 0.22;
        cm.needsUpdate = true;
        return cm;
      }
      return m;
    });

    child.material = Array.isArray(child.material) ? painted : painted[0];
    child.userData._customPaintHex = paintHex;
  });
}

function spawnCarByType(type, x, z, yaw = Math.PI, extra = {}) {
  const { customPaintHex, ...carExtra } = extra;
  let veh;
  if (type === 'lambo') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: customPaintHex || 0xffd000, accentColor: 0x00e5ff, name: 'Lamborghini Aventador SVJ',
      modelUrl: './models/lambo.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.4,
      maxSpeed: 73, boostSpeed: 92, soundProfile: 'v12', boostAudioUrl: './audio/terzo.mp3',
      exhaustOffsets: [-0.42, 0.42], exhaustYRatio: 0.24, exhaustZOffset: 0.05, boostScale: 1.0, ...carExtra
    });
  } else if (type === 'hyper') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: customPaintHex || 0x0ea5e9, accentColor: 0x38bdf8, name: 'Cyber Volt X',
      modelUrl: './models/car3.glb', modelRotationY: 0, modelYOffset: -0.06, modelSize: 6.7,
      wheelSpinAxis: 'x', wheelSpinSign: -1, wheelSteerAxis: 'y', wheelSteerSign: 1,
      maxSpeed: 125, boostSpeed: 125, accelPower: 68, boostPower: 110,
      soundProfile: 'volt', boostAudioUrl: null,
      exhaustOffsets: [-0.52, 0.52], exhaustYRatio: 0.24, exhaustZOffset: 0.05, boostScale: 1.0, ...carExtra
    });
  } else if (type === 'car4') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: customPaintHex || 0x06b6d4, accentColor: 0x00f0ff, name: 'Plasma Phantom',
      modelUrl: './models/car4.glb', modelRotationY: Math.PI, modelYOffset: 0, modelSize: 6.5,
      maxSpeed: 120, boostSpeed: 155, accelPower: 68, boostPower: 118,
      soundProfile: 'plasma', boostAudioUrl: null, animateWheels: false,
      exhaustOffsets: [-0.46, 0.46], exhaustYRatio: 0.34, exhaustZOffset: 0.08, boostScale: 1.35, ...carExtra
    });
  } else if (type === 'car5') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: customPaintHex || 0xa855f7, accentColor: 0xe879f9, name: 'Quantum Eclipse',
      modelUrl: './models/car5.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.5,
      maxSpeed: 118, boostSpeed: 148, accelPower: 66, boostPower: 112,
      soundProfile: 'quantum', boostAudioUrl: null,
      exhaustOffsets: [-0.46, 0.46], exhaustYRatio: 0.24, exhaustZOffset: 0.05, boostScale: 1.0,
      useCustomBrakeBoxes: true, ...carExtra
    });
  } else if (type === 'car6') {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: customPaintHex || 0xf43f5e, accentColor: 0xfacc15, name: 'Nova Hyperion',
      modelUrl: './models/car6.glb', modelRotationY: Math.PI, modelYOffset: 0, modelSize: 6.8,
      maxSpeed: 135, boostSpeed: 165, accelPower: 74, boostPower: 125,
      soundProfile: 'hyperion', boostAudioUrl: null, animateWheels: false,
      exhaustOffsets: [0], exhaustYRatio: 0.30, exhaustZOffset: 0.08, boostScale: 1.75, ...carExtra
    });
  } else if (type === 'tank') {
    veh = new Tank(scene, { x, z, yaw });
  } else {
    veh = new CyberCar(scene, {
      x, z, yaw, bodyColor: customPaintHex || 0xe11d48, accentColor: 0xffbe0b, name: 'Apex Viper GT',
      modelUrl: './models/car2.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.4,
      maxSpeed: 82, boostSpeed: 102, soundProfile: 'viper', boostAudioUrl: null,
      exhaustOffsets: [-0.44, 0.44], exhaustYRatio: 0.24, exhaustZOffset: 0.05, boostScale: 1.0, ...carExtra
    });
  }

  veh.root.rotation.order = 'YXZ';
  if (customPaintHex !== null && customPaintHex !== undefined) {
    veh.customPaintHex = customPaintHex;
    applyCustomPaintToRoot(veh.root, customPaintHex);
  }
  resolveBuildingCollision(veh.root.position, veh.isTank ? 3.5 : 2.1, world.colliders);
  fleet.push(veh);
  return veh;
}

spawnCarByType('car6', 56.5, 42, Math.PI, { name: 'Nova Hyperion' });

const rgPos = world.raceGaragePos || new THREE.Vector3(-516, 0.16, 78);
const rgYaw = world.raceGarageYaw !== undefined ? world.raceGarageYaw : -Math.PI / 2;
spawnCarByType('car2', rgPos.x, rgPos.z, rgYaw, {
  name: 'Apex Viper GT (Grand Prix)',
  isRaceStarter: true
});

spawnCarByType('car2',  -28, -522, 0, { name: 'Apex Viper GT', isDeliveryStarter: true });
spawnCarByType('hyper', -14, -522, 0, { name: 'Cyber Volt X', isDeliveryStarter: true });
spawnCarByType('lambo',   0, -522, 0, { name: 'Lamborghini Aventador SVJ', isDeliveryStarter: true });
spawnCarByType('car5',   14, -522, 0, { name: 'Quantum Eclipse', isDeliveryStarter: true });
spawnCarByType('car6',   28, -522, 0, { name: 'Nova Hyperion', isDeliveryStarter: true });

const hangarBays = world.airportHangarBays || [
  { x: 548, z: -315, yaw: Math.PI / 2 },
  { x: 548, z: -240, yaw: Math.PI / 2 },
  { x: 548, z: -165, yaw: Math.PI / 2 },
  { x: 548, z:  -90, yaw: Math.PI / 2 }
];

const planeSpecs = [
  { name: 'Starter Prop Plane', modelUrl: './models/starterplane.glb', modelSize: 23.0, modelRotationY: Math.PI, exhaustSpread: 0.90, exhaustHeightRatio: 0.34, soundProfile: 'prop_plane', maxSpeed: 315, boostSpeed: 380 },
  { name: 'Raptor Fighter Jet', modelUrl: './models/fighterjet.glb', modelSize: 28.0, modelRotationY: 0, exhaustSpread: 1.05, exhaustHeightRatio: 0.34, soundProfile: 'jet', maxSpeed: 345, boostSpeed: 415 },
  { name: 'Valkyrie Jet Mk-II', modelUrl: './models/fighterjet2.glb', modelSize: 30.0, modelRotationY: Math.PI, exhaustSpread: 1.00, exhaustHeightRatio: 0.34, soundProfile: 'valkyrie_jet', maxSpeed: 375, boostSpeed: 445 },
  { name: 'Apex Stealth Jet', modelUrl: './models/fighterjet3.glb', modelSize: 32.0, modelRotationY: Math.PI / 2, exhaustSpread: 1.15, exhaustHeightRatio: 0.32, soundProfile: 'stealth_jet', maxSpeed: 410, boostSpeed: 480 }
];

planeSpecs.forEach((spec, idx) => {
  const bay = hangarBays[idx] || hangarBays[0];
  const plane = new Aircraft(scene, {
    x: bay.x, z: bay.z, yaw: bay.yaw, type: 'plane',
    name: spec.name, modelUrl: spec.modelUrl, modelSize: spec.modelSize, modelRotationY: spec.modelRotationY,
    exhaustSpread: spec.exhaustSpread, exhaustHeightRatio: spec.exhaustHeightRatio,
    soundProfile: spec.soundProfile, maxSpeed: spec.maxSpeed, boostSpeed: spec.boostSpeed
  });
  plane.hangarBayIndex = idx;
  fleet.push(plane);
});

const airportHeliPos = world.airportHelipadPos || { x: 565, z: 245 };
fleet.push(
  new Aircraft(scene, { x: airportHeliPos.x, z: airportHeliPos.z, yaw: Math.PI / 2, type: 'heli', name: 'Neon Vice Chopper' }),
  new Watercraft(scene, { x: 24, z: 540, yaw: Math.PI / 2, type: 'steamer' })
);

if (world.rooftopHelipads) {
  world.rooftopHelipads.forEach((hp, idx) => {
    const heli = new Aircraft(scene, {
      x: hp.roofPos.x, z: hp.roofPos.z, yaw: (idx * Math.PI) / 2, type: 'heli'
    });
    heli.root.position.y = hp.roofPos.y;
    heli.homeRoofY = hp.roofPos.y;
    fleet.push(heli);
  });
}

function createGlbRivalMesh({ modelUrl, modelRotationY = 0, modelSize = 6.6, paintHex }) {
  const holder = new THREE.Group();
  rivalLoader.load(modelUrl, (gltf) => {
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const validMeshes = [];
    model.traverse((child) => {
      if (!child.isMesh) return;
      const n = child.name.toLowerCase();
      const b = new THREE.Box3().setFromObject(child);
      const s = b.getSize(new THREE.Vector3());
      const isFlat = s.y < Math.max(s.x, s.z) * 0.035 && (s.x > 1.2 || s.z > 1.2);
      if (isFlat || n.includes('floor') || n.includes('ground') || n.includes('shadow') || n.includes('plane') || n.includes('base')) {
        child.visible = false; return;
      }
      child.castShadow = false; child.receiveShadow = !IS_MOBILE;
      validMeshes.push(child);
    });
    const box = new THREE.Box3();
    validMeshes.forEach((m) => box.expandByObject(m));
    const sz = box.getSize(new THREE.Vector3());
    model.scale.setScalar(modelSize / (Math.max(sz.x, sz.y, sz.z) || 1));
    model.updateMatrixWorld(true);
    const finalBox = new THREE.Box3();
    validMeshes.forEach((m) => finalBox.expandByObject(m));
    const center = finalBox.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -finalBox.min.y, -center.z);
    applyCustomPaintToRoot(model, paintHex);
    const pivot = new THREE.Group();
    pivot.rotation.y = modelRotationY;
    pivot.add(model);
    holder.add(pivot);
  });
  return holder;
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
let hasFlownPlaneOnce = false;

let deliveryMissionActive = false;
let deliveryStage = 0;
let deliveryPhase = 'drive';
let parkHoldTimer = 0;
const deliveredCars = new Set();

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

const deliveryBanner = document.createElement('div');
deliveryBanner.style.cssText = 'display:none;position:fixed;top:140px;left:50%;transform:translateX(-50%);padding:12px 26px;border-radius:12px;background:rgba(15,23,42,0.92);border:2px solid #22c55e;color:#f8fafc;font:bold 15px/1.4 monospace;text-align:center;box-shadow:0 0 24px rgba(34,197,94,0.45);pointer-events:none;z-index:1001;max-width:90vw;';
document.body.appendChild(deliveryBanner);

function setDeliveryBanner(visible, text = '', borderHex = '#22c55e') {
  deliveryBanner.style.display = visible ? 'block' : 'none';
  if (visible) {
    deliveryBanner.style.borderColor = borderHex;
    deliveryBanner.style.boxShadow = `0 0 22px ${borderHex}66`;
    deliveryBanner.innerHTML = text;
  }
}

const countdownEl = document.createElement('div');
countdownEl.style.cssText = 'display:none;position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);font:900 76px monospace;color:#ffbe0b;text-shadow:0 0 28px #ff2a85;pointer-events:none;z-index:1002;';
document.body.appendChild(countdownEl);

const missionModal = document.createElement('div');
missionModal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:480px;max-width:92vw;max-height:88vh;overflow-y:auto;padding:24px;border-radius:16px;background:rgba(15,23,42,0.96);border:2px solid #ffbe0b;color:#f8fafc;font:13px/1.6 monospace;z-index:1000;pointer-events:auto;';
document.body.appendChild(missionModal);

function renderMissionModal() {
  const m1Badge = missionStatus.raceDone ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>' : raceMissionActive ? '<span style="color:#ff2a85;font-weight:bold;">RACING...</span>' : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';
  const m2Badge = missionStatus.planeDone ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$5,000)</span>' : planeMissionActive ? `<span style="color:#00f0ff;font-weight:bold;">IN PROGRESS (${ringsPassed}/10)</span>` : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';
  const m3Badge = missionStatus.deliveryDone ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$6,000)</span>' : deliveryMissionActive ? `<span style="color:#22c55e;font-weight:bold;">CAR ${deliveryStage + 1}/3</span>` : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';
  const m4Badge = missionStatus.islandDone ? '<span style="color:#22c55e;font-weight:bold;">COMPLETED (+$7,500)</span>' : islandMissionActive ? `<span style="color:#38bdf8;font-weight:bold;">ISLAND ${islandStage + 1}/5</span>` : '<span style="color:#ffbe0b;font-weight:bold;">READY</span>';

  missionModal.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;color:#ffbe0b;font-size:17px;font-weight:bold;">
      <span>CITY MISSIONS • CASH: $${cash.toLocaleString()}</span>
      <button id="close-missions" style="background:none;border:1px solid #ffbe0b;color:#ffbe0b;cursor:pointer;padding:2px 8px;border-radius:6px;">X</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #ff2a85;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#ff2a85;">MISSION 1: GRAND PRIX STADIUM</b>${m1Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Enter the Racetrack in any car (or grab Apex Viper GT from Paddock Garage) and press <b>[E]</b> anywhere in the track!</div>
      <button id="start-m1-btn" style="background:#ff2a85;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${raceMissionActive ? 'STOP RACE' : 'TELEPORT TO PADDOCK GARAGE'}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #00f0ff;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#00f0ff;">MISSION 2: SKY RING MASTER (AIRPORT)</b>${m2Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Pick any 1500+ KM/H jet inside the 4-Bay Airport Hangars, taxi onto Runway 01, and fly through all 10 sky loops!</div>
      <button id="go-airport-btn" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">TELEPORT TO AIRPORT HANGARS</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #22c55e;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#22c55e;">MISSION 3: 3-CAR AUTO DEPOT DELIVERY</b>${m3Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Deliver 3 supercars: <b>Car 1 → Emerald Parking</b>, then grab a parked car for <b>Airport Sky-Deck</b> & <b>Magenta VIP Tower</b>!</div>
      <button id="go-north-btn" style="background:#22c55e;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">${deliveryMissionActive ? 'STOP DELIVERY' : 'TELEPORT TO NORTH AUTO DEPOT'}</button>
    </div>
    <div style="padding:12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid #38bdf8;">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><b style="color:#38bdf8;">MISSION 4: 5-ISLAND PARCEL DELIVERY</b>${m4Badge}</div>
      <div style="color:#cbd5e1;margin-bottom:8px;">Board the Steamer at South Pier and <b>STOP</b> inside the glowing island drop zone for 5 seconds at each island!</div>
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
      const gp = world.raceGaragePos || new THREE.Vector3(-516, 0.16, 78);
      pos.set(gp.x - 16, 0.09, gp.z);
      showToast('AT PADDOCK GARAGE! ENTER RACE CAR [F] OR PRESS [E] TO START');
    }
  });
  document.getElementById('go-airport-btn').addEventListener('click', () => {
    const pos = activeCar ? activeCar.root.position : player.root.position;
    pos.set(604, 0.09, -165);
    closeModals();
    showToast('AT AIRPORT HANGARS! BOARD ANY PLANE [F]');
  });
  document.getElementById('go-north-btn').addEventListener('click', () => {
    closeModals();
    if (deliveryMissionActive) stopDeliveryMission('CARGO DELIVERY CANCELLED');
    else {
      const pos = activeCar ? activeCar.root.position : player.root.position;
      pos.set(world.northStartPos.x, 0.09, world.northStartPos.z - 12);
      showToast('AT NORTH AUTO DEPOT! ENTER ANY CAR [F] OR PRESS [E] TO START');
    }
  });
  document.getElementById('go-south-btn').addEventListener('click', () => {
    closeModals();
    if (islandMissionActive) stopIslandMission('ISLAND DELIVERY CANCELLED');
    else {
      const pos = activeCar ? activeCar.root.position : player.root.position;
      pos.set(22, 0.25, 530);
      showToast('AT SOUTH PIER! PRESS [F] TO BOARD STEAMER & START MISSION 4');
    }
  });
}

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
      <div><b>Apex Viper GT</b><br><span style="color:#94a3b8;">Twin-Turbo V10 • $2,000</span></div>
      <button class="buy-btn" data-car="car2" data-cost="2000" style="background:#e11d48;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Lamborghini Aventador SVJ</b><br><span style="color:#94a3b8;">V12 Supercar • $3,000</span></div>
      <button class="buy-btn" data-car="lambo" data-cost="3000" style="background:#facc15;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Cyber Volt X</b><br><span style="color:#94a3b8;">Dual-Motor EV Hypercar • $6,000</span></div>
      <button class="buy-btn" data-car="hyper" data-cost="6000" style="background:#00f0ff;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Plasma Phantom</b><br><span style="color:#94a3b8;">Plasma Octave Engine • $7,500</span></div>
      <button class="buy-btn" data-car="car4" data-cost="7500" style="background:#06b6d4;color:#0f172a;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Quantum Eclipse</b><br><span style="color:#94a3b8;">Sci-Fi Grav Turbine • $9,000</span></div>
      <button class="buy-btn" data-car="car5" data-cost="9000" style="background:#a855f7;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-weight:bold;cursor:pointer;">BUY</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,41,59,0.8);border-radius:8px;margin-bottom:8px;">
      <div><b>Nova Hyperion</b><br><span style="color:#94a3b8;">Dark-Matter Sub-Bass • $12,000</span></div>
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
      const hqSlots = [
        { x: 48,   z: 42, yaw: Math.PI },
        { x: 65,   z: 42, yaw: Math.PI },
        { x: 40,   z: 42, yaw: Math.PI },
        { x: 73,   z: 42, yaw: Math.PI },
        { x: 88,   z: 24, yaw: -Math.PI / 2 },
        { x: 88,   z: 36, yaw: -Math.PI / 2 },
        { x: 88,   z: 48, yaw: -Math.PI / 2 },
        { x: 88,   z: 60, yaw: -Math.PI / 2 },
        { x: 88,   z: 72, yaw: -Math.PI / 2 },
        { x: 24,   z: 24, yaw: Math.PI / 2 },
        { x: 24,   z: 36, yaw: Math.PI / 2 }
      ];
      const freeSlot = hqSlots.find((s) =>
        !fleet.some((v) => Math.hypot(v.root.position.x - s.x, v.root.position.z - s.z) < 4.8)
      ) || hqSlots[0];
      spawnCarByType(type, freeSlot.x, freeSlot.z, freeSlot.yaw);
      audio.playDoorChime();
      closeModals();
      showToast('PURCHASED! DELIVERED TO OPEN HQ PARKING BAY');
    });
  });
}

const cheatModal = document.createElement('div');
cheatModal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:490px;max-width:92vw;max-height:84vh;padding:20px;border-radius:16px;background:linear-gradient(160deg,rgba(10,16,32,0.97),rgba(15,23,42,0.97));border:2px solid #00f0ff;box-shadow:0 0 36px rgba(0,240,255,0.28);color:#f8fafc;font:13px/1.4 monospace;z-index:1000;pointer-events:auto;';

const cheatList = [
  ['SHIP', 'Spawn 1000 KM/H Giant Mega Ship in South Ocean'],
  ['BEAST', 'Spawn Beast Tank (Space=Shell, Shift+Space=Big)'],
  ['LAMBO', 'Spawn Lamborghini Aventador SVJ'],
  ['APEXVIPERGT', 'Spawn Apex Viper GT'],
  ['CYBERVOLTX', 'Spawn Cyber Volt X'],
  ['PLASMAPHANTOM', 'Spawn Plasma Phantom'],
  ['QUANTUMECLIPSE', 'Spawn Quantum Eclipse'],
  ['NOVAHYPERION', 'Spawn Nova Hyperion'],
  ['STARTERPLANE', 'Spawn Starter Prop Plane (1500+ KM/H)'],
  ['FIGHTERJET1', 'Spawn Raptor Fighter Jet (1650+ KM/H)'],
  ['FIGHTERJET2', 'Spawn Valkyrie Jet Mk-II (1800+ KM/H)'],
  ['FIGHTERJET3', 'Spawn Apex Stealth Jet (1960+ KM/H)'],
  ['HELI', 'Spawn Neon Vice Chopper'],
  ['ROCKET', 'Toggle Player Jetpack (Hold Space on foot)'],
  ['TURBO', '800 KM/H Overdrive on current car'],
  ['MONEY', 'Add +$10,000 Cash'],
  ['GARAGE', 'Open HQ Car Dealership Shop'],
  ['HQ', 'Teleport to Grand HQ Courtyard'],
  ['TRACK', 'Teleport to Grand Prix Racetrack'],
  ['AIRPORT', 'Teleport to International Airport Hangars'],
  ['CARGO', 'Teleport to North Auto Depot'],
  ['BAY', 'Teleport to South Marina Pier'],
  ['MOON', 'Toggle Low Gravity'],
  ['GIANT', 'Giant Car Mode'],
  ['TINY', 'Tiny Car Mode'],
  ['SNOW', 'Toggle Snowfall Weather'],
  ['RAIN', 'Toggle Rainstorm Weather'],
  ['FLIP', 'Flip Current Vehicle Upright'],
  ['CLEAR', 'Clear Nearby Traffic']
];

const cheatRowsHtml = cheatList.map(([code, desc]) => `
  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 10px;border-radius:8px;background:rgba(30,41,59,0.72);border:1px solid rgba(56,189,248,0.18);">
    <span style="padding:2px 8px;border-radius:6px;background:rgba(0,240,255,0.14);border:1px solid rgba(0,240,255,0.45);color:#00f0ff;font-weight:bold;white-space:nowrap;">${code}</span>
    <span style="color:#cbd5e1;text-align:right;font-size:12px;">${desc}</span>
  </div>
`).join('');

cheatModal.innerHTML = `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid rgba(0,240,255,0.28);">
    <div>
      <div style="color:#00f0ff;font-size:16px;font-weight:bold;letter-spacing:0.5px;">CHEAT CODES</div>
      <div style="color:#94a3b8;font-size:11px;">Type any code directly on your keyboard while open</div>
    </div>
    <button id="close-cheats" style="background:rgba(239,68,68,0.15);border:1px solid #ef4444;color:#fca5a5;cursor:pointer;padding:4px 10px;border-radius:8px;font-weight:bold;">X</button>
  </div>
  <div style="display:flex;flex-direction:column;gap:6px;max-height:48vh;overflow-y:auto;padding-right:6px;">
    ${cheatRowsHtml}
  </div>
  <div id="cheat-typing" style="margin-top:12px;padding:8px 12px;border-radius:8px;background:rgba(0,240,255,0.14);border:1px solid rgba(0,240,255,0.4);color:#00f0ff;font-weight:bold;letter-spacing:1px;">TYPING: _</div>
  <div style="margin-top:8px;color:#94a3b8;font-size:11px;text-align:center;">[ESC] Close • [SPACE] Force Brake • [M] Missions • [B] HQ Garage • [L] World</div>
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
  toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}

function isInZone(pos, zone) {
  return !!(zone && pos.x >= zone.minX && pos.x <= zone.maxX && pos.z >= zone.minZ && pos.z <= zone.maxZ);
}

// Active if inside the zone OR within 20m of its outer boundary
function isNearOrInZone(pos, zone, margin = 20) {
  if (!zone || !pos) return false;
  return (
    pos.x >= zone.minX - margin && pos.x <= zone.maxX + margin &&
    pos.z >= zone.minZ - margin && pos.z <= zone.maxZ + margin
  );
}

function startRaceMission() {
  if (!activeCar || activeCar.isAircraft || activeCar.isTank || activeCar.isWatercraft) {
    showToast('PICK A CAR FROM THE PADDOCK GARAGE [F] FIRST!');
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
  activeCar.root.position.copy(world.raceStartPos).addScaledVector(startRight, 12);
  activeCar.yaw = world.raceStartYaw;
  activeCar.speed = 0;
  camYaw = world.raceStartYaw;

  aiRacers.forEach((r) => scene.remove(r.mesh));
  aiRacers = [];

  const rivals = [
    { name: 'Cyber Volt X', modelUrl: './models/car3.glb', modelRotationY: 0, modelSize: 6.7, paintHex: 0x00f0ff, lane: -12, speed: 78 },
    { name: 'Quantum Eclipse', modelUrl: './models/car5.glb', modelRotationY: 0, modelSize: 6.5, paintHex: 0xa855f7, lane: -4, speed: 85 },
    { name: 'Nova Hyperion', modelUrl: './models/car6.glb', modelRotationY: Math.PI, modelSize: 6.8, paintHex: 0xff2a85, lane: 4, speed: 82 }
  ];

  rivals.forEach((cfg) => {
    const mesh = createGlbRivalMesh(cfg);
    const pt = world.raceTrackCurve.getPointAt(0);
    mesh.position.copy(pt).addScaledVector(startRight, cfg.lane);
    mesh.position.y = 0.09;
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

function startPlaneMission(bayIdx = null) {
  stopRaceMission();
  stopDeliveryMission();
  stopIslandMission();
  planeMissionActive = true;
  ringsPassed = 0;
  world.resetPlaneRings();
  if (world.setAirportTaxiTrail) {
    world.setAirportTaxiTrail(true, bayIdx !== null && bayIdx !== undefined ? bayIdx : 3);
  }
  missionHud.style.display = 'block';
  missionHud.textContent = 'SKY RINGS: 0 / 10';
}

function startDeliveryMission() {
  if (!activeCar || activeCar.isAircraft || activeCar.isTank || activeCar.isWatercraft) {
    const cargoCar = fleet.find((c) => c.isDeliveryStarter && !deliveredCars.has(c) && c.name.includes('Lamborghini')) ||
      fleet.find((c) => c.isDeliveryStarter && !deliveredCars.has(c));
    if (cargoCar && isInZone(player.root.position, world.northCargoZone)) {
      enterFleetVehicle(cargoCar, false);
    } else {
      showToast('ENTER A CAR AT NORTH AUTO DEPOT TO START DELIVERY!');
      return;
    }
  }
  stopRaceMission();
  stopIslandMission();
  deliveredCars.clear();
  deliveryMissionActive = true;
  deliveryStage = 0;
  deliveryPhase = 'drive';
  parkHoldTimer = 0;

  activeCar.root.position.set(0, 0.09, -504);
  activeCar.yaw = 0;
  activeCar.speed = 0;
  camYaw = 0;

  world.setDeliveryStageMarker(0, true);
  missionHud.style.display = 'block';
  missionHud.textContent = 'CAR 1/3: PARK AT EMERALD LEVEL 1';
  audio.playDoorChime();
  showToast('FOLLOW THE TRAIL & PARK THE CAR IN EMERALD GRAND PARKING (LEVEL 1)!');
}

function stopDeliveryMission(msg) {
  deliveryMissionActive = false;
  deliveryStage = 0;
  deliveryPhase = 'drive';
  parkHoldTimer = 0;
  deliveredCars.clear();
  world.setDeliveryStageMarker(-1);
  setDeliveryBanner(false);
  if (!raceMissionActive && !planeMissionActive && !islandMissionActive) missionHud.style.display = 'none';
  if (msg) showToast(msg);
}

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
  showToast('MISSION 4 STARTED! FOLLOW THE MAP & STOP AT EACH ISLAND TO DROP PACKAGE!');
}

function stopIslandMission(msg) {
  islandMissionActive = false;
  islandStage = 0;
  islandHoldTimer = 0;
  south.setIslandTarget(-1);
  setDeliveryBanner(false);
  if (!raceMissionActive && !planeMissionActive && !deliveryMissionActive) missionHud.style.display = 'none';
  if (msg) showToast(msg);
}

let camYaw = Math.PI;
let camPitch = 0.20;
let currentCamDist = 10.0;
let mouseIdleTimer = 0;
const camPivot = new THREE.Vector3();
const smoothCamPivot = new THREE.Vector3();
let camPivotInitialized = false;
const camTargetPos = new THREE.Vector3();
const camLookAt = new THREE.Vector3();

window.addEventListener('keydown', (e) => {
  if (!started) return;

  if (missionModal.style.display === 'block' || garageModal.style.display === 'block') {
    if (e.code === 'Escape' || e.code === 'KeyM' || e.code === 'KeyB') closeModals();
    return;
  }

  if (isHelpOpen()) {
    if (e.code === 'Escape') { closeModals(); return; }
    if (e.code === 'Space') { e.preventDefault(); return; }
    if (e.code === 'Backspace') {
      cheatBuffer = cheatBuffer.slice(0, -1);
      cheatTypingEl.textContent = `TYPING: ${cheatBuffer || '_'}`;
      return;
    }
    if (e.key && /^[a-zA-Z0-9]$/.test(e.key) && !e.repeat) {
      cheatBuffer = (cheatBuffer + e.key.toUpperCase()).slice(-24);
      cheatTypingEl.textContent = `TYPING: ${cheatBuffer}`;

      const pos = activeCar ? activeCar.root.position : player.root.position;
      const frontX = pos.x + Math.sin(camYaw) * 14;
      const frontZ = pos.z + Math.cos(camYaw) * 14;
      let matched = true;

      if (cheatBuffer.endsWith('SHIP')) {
        const sx = pos.z > 480 ? pos.x + 18 : 0;
        const sz = pos.z > 480 ? pos.z : 620;
        fleet.push(new Watercraft(scene, { x: sx, z: sz, yaw: 0, type: 'ship' }));
        showToast('CHEAT: GIANT MEGA SHIP SPAWNED IN SOUTH OCEAN!');
      } else if (cheatBuffer.endsWith('BEAST')) {
        spawnCarByType('tank', frontX, frontZ, camYaw);
        showToast('CHEAT: BEAST TANK SPAWNED IN FRONT OF YOU!');
      } else if (cheatBuffer.endsWith('LAMBO')) {
        spawnCarByType('lambo', frontX, frontZ, camYaw);
        showToast('CHEAT: LAMBORGHINI AVENTADOR SVJ SPAWNED!');
      } else if (cheatBuffer.endsWith('APEXVIPERGT')) {
        spawnCarByType('car2', frontX, frontZ, camYaw);
        showToast('CHEAT: APEX VIPER GT SPAWNED!');
      } else if (cheatBuffer.endsWith('CYBERVOLTX')) {
        spawnCarByType('hyper', frontX, frontZ, camYaw);
        showToast('CHEAT: CYBER VOLT X SPAWNED!');
      } else if (cheatBuffer.endsWith('PLASMAPHANTOM')) {
        spawnCarByType('car4', frontX, frontZ, camYaw);
        showToast('CHEAT: PLASMA PHANTOM SPAWNED!');
      } else if (cheatBuffer.endsWith('QUANTUMECLIPSE')) {
        spawnCarByType('car5', frontX, frontZ, camYaw);
        showToast('CHEAT: QUANTUM ECLIPSE SPAWNED!');
      } else if (cheatBuffer.endsWith('NOVAHYPERION')) {
        spawnCarByType('car6', frontX, frontZ, camYaw);
        showToast('CHEAT: NOVA HYPERION SPAWNED!');
      } else if (cheatBuffer.endsWith('STARTERPLANE')) {
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'plane', name: 'Starter Prop Plane', modelUrl: './models/starterplane.glb', modelSize: 23.0, modelRotationY: 0, exhaustSpread: 0.90, exhaustHeightRatio: 0.34, soundProfile: 'prop_plane', maxSpeed: 315, boostSpeed: 380 }));
        showToast('CHEAT: STARTER PROP PLANE SPAWNED (1500+ KM/H)!');
      } else if (cheatBuffer.endsWith('FIGHTERJET3')) {
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'plane', name: 'Apex Stealth Jet', modelUrl: './models/fighterjet3.glb', modelSize: 32.0, modelRotationY: Math.PI / 2, exhaustSpread: 1.15, exhaustHeightRatio: 0.32, soundProfile: 'stealth_jet', maxSpeed: 410, boostSpeed: 480 }));
        showToast('CHEAT: APEX STEALTH JET SPAWNED (1960+ KM/H)!');
      } else if (cheatBuffer.endsWith('FIGHTERJET2')) {
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'plane', name: 'Valkyrie Jet Mk-II', modelUrl: './models/fighterjet2.glb', modelSize: 30.0, modelRotationY: Math.PI, exhaustSpread: 1.00, exhaustHeightRatio: 0.34, soundProfile: 'valkyrie_jet', maxSpeed: 375, boostSpeed: 445 }));
        showToast('CHEAT: VALKYRIE JET MK-II SPAWNED (1800+ KM/H)!');
      } else if (cheatBuffer.endsWith('FIGHTERJET1') || cheatBuffer.endsWith('PLANE')) {
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'plane', name: 'Raptor Fighter Jet', modelUrl: './models/fighterjet.glb', modelSize: 28.0, modelRotationY: 0, exhaustSpread: 1.05, exhaustHeightRatio: 0.34, soundProfile: 'jet', maxSpeed: 345, boostSpeed: 415 }));
        showToast('CHEAT: RAPTOR FIGHTER JET SPAWNED (1650+ KM/H)!');
      } else if (cheatBuffer.endsWith('TRACK')) {
        const gp = world.raceGaragePos || new THREE.Vector3(-516, 0.16, 78);
        pos.set(gp.x - 16, 0.09, gp.z);
        showToast('AT GRAND PRIX PADDOCK GARAGE! ENTER RACE CAR [F]');
      } else if (cheatBuffer.endsWith('CARGO')) {
        pos.set(world.northStartPos.x, 0.09, world.northStartPos.z - 12);
        showToast('AT NORTH AUTO DEPOT! ENTER A CAR [F] OR PRESS [E] TO START');
      } else if (cheatBuffer.endsWith('BAY')) {
        pos.set(22, 0.25, 530);
        showToast('AT SOUTH PIER! BOARD STEAMER [F] OR TYPE SHIP');
      } else if (cheatBuffer.endsWith('GARAGE')) {
        openGarage();
      } else if (cheatBuffer.endsWith('AIRPORT')) {
        pos.set(604, 0.09, -165);
        showToast('AT AIRPORT HANGARS! BOARD ANY PLANE [F]');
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
      } else if (cheatBuffer.endsWith('TURBO') && activeCar) {
        if (activeCar.isAircraft || activeCar.isTank || activeCar.isWatercraft) {
          showToast('TURBO CHEAT ONLY APPLIES TO CARS!');
        } else {
          activeCar.maxSpeed = 165; activeCar.boostSpeed = 165;
          showToast('CHEAT: 800 KM/H TURBO OVERDRIVE!');
        }
      } else if (cheatBuffer.endsWith('MONEY')) {
        addCash(10000);
        showToast(`CHEAT: +$10,000 (TOTAL: $${cash.toLocaleString()})`);
      } else if (cheatBuffer.endsWith('MOON')) {
        player.gravity = player.gravity < 15 ? 22 : 9;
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
          player.vy = 0;
          audio.playDoorChime();
          showToast(`ROOFTOP HELIPAD: ${hp.name} — PRESS [F] TO STEAL CHOPPER`);
          return;
        }
      }
    }
    if (!deliveryMissionActive && isInZone(pos, world.northCargoZone)) {
      startDeliveryMission();
      return;
    }
    if (!raceMissionActive && isInZone(pos, raceTrackZone)) {
      if (activeCar && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft) {
        startRaceMission();
      } else {
        showToast('PICK A CAR FROM THE PADDOCK GARAGE [F] TO START THE RACE!');
      }
      return;
    }
  }

  if ((e.code === 'KeyL' || e.key.toLowerCase() === 'l') && !e.repeat) {
    player.root.traverse((c) => { if (c.isMesh) c.castShadow = false; });
    worldBadge.textContent = `WORLD: ${world.cycleTheme()} [L]`;
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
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
    const limit = car.isWatercraft && car.type === 'ship' ? 28
      : car.isWatercraft ? 18
        : car.isAircraft && car.type === 'plane' ? 22.0 : 8.5;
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

  if (
    deliveryMissionActive &&
    deliveryPhase === 'pickup' &&
    !activeCar.isAircraft &&
    !activeCar.isTank &&
    !activeCar.isWatercraft &&
    !deliveredCars.has(activeCar)
  ) {
    deliveryPhase = 'drive';
    parkHoldTimer = 0;
    const fromCargo = isInZone(activeCar.root.position, world.northCargoZone);
    world.setDeliveryStageMarker(deliveryStage, fromCargo);
    const stageName = world.deliveryStages[deliveryStage].name;
    showToast(`CAR ${deliveryStage + 1}/3 READY! FOLLOW TRAIL & PARK AT ${stageName}!`);
    return;
  }

  if (!autoTriggerMission) return;
  if (activeCar.isAircraft && activeCar.type === 'plane') {
    startPlaneMission(activeCar.hangarBayIndex);
  } else if (activeCar.isRaceStarter && !raceMissionActive) {
    showToast('PRESS [E] ANYWHERE IN THE RACETRACK TO START THE RACE!');
  } else if (activeCar.isDeliveryStarter && !deliveryMissionActive) {
    startDeliveryMission();
  } else if (activeCar.isWatercraft && !islandMissionActive) {
    startIslandMission();
  }
}

function toggleVehicle() {
  if (activeCar) {
    const exitOffset = activeCar.isWatercraft && activeCar.type === 'ship' ? 12
      : activeCar.isAircraft && activeCar.type === 'plane' ? 12.5 : 3.6;
    const yOut = Math.max(0.09, activeCar.root.position.y);
    const tryPos = new THREE.Vector3(
      activeCar.root.position.x + Math.cos(activeCar.yaw) * exitOffset,
      yOut,
      activeCar.root.position.z - Math.sin(activeCar.yaw) * exitOffset
    );

    if (activeCar.isWatercraft) {
      let landedOnDock = false;
      if (Math.hypot(activeCar.root.position.x - 24, activeCar.root.position.z - 530) < 22) {
        tryPos.set(24, 0.24, 533);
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

    if (activeCar.sourceTraffic && isInZone(activeCar.root.position, world.hqZone)) {
      if (!activeCar.savedInHQ) {
        activeCar.savedInHQ = true;
        showToast(`${activeCar.name.toUpperCase()} SAVED IN HQ GARAGE!`);
      }
    }

    player.root.position.copy(tryPos);
    player.vy = 0;
    player.setVisible(true);
    activeCar.abandonedTimer = 0;

    if (activeCar.isAircraft && activeCar.type === 'plane') {
      planeMissionActive = false;
      world.setPlaneRingsVisible(false);
      if (world.setAirportTaxiTrail) world.setAirportTaxiTrail(false);
      missionHud.style.display = 'none';
      setDeliveryBanner(false);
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
      tc.returningToPath = false;
      scene.remove(tc.mesh);
      const stolen = spawnCarByType(
        tc.carType || 'car4',
        tc.mesh.position.x,
        tc.mesh.position.z,
        tc.mesh.rotation.y,
        { name: tc.name, sourceTraffic: tc, customPaintHex: tc.paintHex }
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
        { name: pc.name, customPaintHex: pc.colorHex }
      );
      stolen.root.position.set(pc.x, pc.y + 0.12, pc.z);
      stolen.yaw = pc.rotY;
      stolen.root.rotation.set(0, pc.rotY, 0);
      enterFleetVehicle(stolen, false);
      showToast(`STOLE PARKED ${pc.name.toUpperCase()}!`);
    } else {
      enterFleetVehicle(near.target, true);
    }
  }
}

function drawMinimap(focusPos, focusYaw, nowSec) {
  const w = ui.minimap.width;
  const h = ui.minimap.height;
  const r = Math.min(w, h) / 2 - 4;
  const scale = 0.21;
  const mapRot = focusYaw - Math.PI;
  const cosR = Math.cos(mapRot);
  const sinR = Math.sin(mapRot);

  mctx.clearRect(0, 0, w, h);
  mctx.save();
  mctx.beginPath();
  mctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
  mctx.clip();

  const oceanGrad = mctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, r);
  oceanGrad.addColorStop(0, '#0a2540');
  oceanGrad.addColorStop(1, '#051526');
  mctx.fillStyle = oceanGrad;
  mctx.fillRect(0, 0, w, h);

  mctx.translate(w / 2, h / 2);
  mctx.save();
  mctx.rotate(mapRot);

  const landZones = [
    [-446, -446, 892, 908, '#162033'],
    [-1302, -480, 820, 960, '#141c2e'],
    [482, -380, 540, 760, '#142230'],
    [-185, -718, 370, 248, '#182438'],
    [-14, 460, 28, 100, '#1b283c'],
    [-484, -14, 42, 28, '#1b283c'],
    [444, -14, 50, 28, '#1b283c'],
    [-14, -470, 28, 28, '#1b283c']
  ];
  for (const [lx, lz, lw, lh, col] of landZones) {
    mctx.fillStyle = col;
    mctx.fillRect((lx - focusPos.x) * scale, (lz - focusPos.z) * scale, lw * scale, lh * scale);
    mctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    mctx.lineWidth = 1;
    mctx.strokeRect((lx - focusPos.x) * scale, (lz - focusPos.z) * scale, lw * scale, lh * scale);
  }

  if (south.islands) {
    for (const isl of south.islands) {
      const ix = (isl.center.x - focusPos.x) * scale;
      const iz = (isl.center.z - focusPos.z) * scale;
      if (Math.hypot(ix, iz) > r + 24) continue;
      mctx.fillStyle = '#334155';
      mctx.beginPath(); mctx.arc(ix, iz, isl.radius * scale, 0, Math.PI * 2); mctx.fill();
      mctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      mctx.lineWidth = 1;
      mctx.stroke();
    }
  }

  const gridLimit = 8 * world.blockStep;
  if (world.roadNetwork) {
    for (const rd of world.roadNetwork) {
      mctx.strokeStyle = rd.isBlvd ? 'rgba(226, 232, 240, 0.50)' : 'rgba(148, 163, 184, 0.18)';
      mctx.lineWidth = rd.isBlvd ? Math.max(2.6, rd.width * scale) : Math.max(1.2, rd.width * scale * 0.75);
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

  mctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
  mctx.lineWidth = 22 * scale;
  mctx.beginPath();
  mctx.moveTo((444 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.lineTo((675 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.moveTo((-444 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.lineTo((-564 - focusPos.x) * scale, (0 - focusPos.z) * scale);
  mctx.moveTo((0 - focusPos.x) * scale, (-444 - focusPos.z) * scale);
  mctx.lineTo((0 - focusPos.x) * scale, (-524 - focusPos.z) * scale);
  mctx.moveTo((0 - focusPos.x) * scale, (444 - focusPos.z) * scale);
  mctx.lineTo((0 - focusPos.x) * scale, (560 - focusPos.z) * scale);
  mctx.stroke();

  mctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
  mctx.fillRect((675 - focusPos.x) * scale, (-335 - focusPos.z) * scale, 64 * scale, 670 * scale);
  mctx.fillStyle = 'rgba(34, 197, 94, 0.42)';
  mctx.fillRect((883 - focusPos.x) * scale, (-335 - focusPos.z) * scale, 54 * scale, 670 * scale);

  if (activeCar && activeCar.isAircraft && activeCar.type === 'plane' && activeCar.root.position.y < 2.5 && world.getAirportTaxiWaypoints) {
    const twps = world.getAirportTaxiWaypoints();
    if (twps && twps.length >= 2) {
      mctx.strokeStyle = '#facc15';
      mctx.lineWidth = 3.2;
      mctx.beginPath();
      twps.forEach((pt, idx) => {
        const px = (pt.x - focusPos.x) * scale;
        const pz = (pt.z - focusPos.z) * scale;
        if (idx === 0) mctx.moveTo(px, pz);
        else mctx.lineTo(px, pz);
      });
      mctx.stroke();
    }
  }

  if (world.raceTrackCurve) {
    mctx.strokeStyle = 'rgba(255, 42, 133, 0.72)';
    mctx.lineWidth = 3.2;
    mctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const pt = world.raceTrackCurve.getPointAt((i % 48) / 48);
      const px = (pt.x - focusPos.x) * scale;
      const pz = (pt.z - focusPos.z) * scale;
      if (i === 0) mctx.moveTo(px, pz);
      else mctx.lineTo(px, pz);
    }
    mctx.closePath();
    mctx.stroke();
  }

  const hqX = (13 - focusPos.x) * scale;
  const hqZ = (13 - focusPos.z) * scale;
  const hqS = 86 * scale;
  mctx.fillStyle = 'rgba(0, 240, 255, 0.24)';
  mctx.fillRect(hqX, hqZ, hqS, hqS);
  mctx.strokeStyle = '#00f0ff';
  mctx.lineWidth = 1.6;
  mctx.strokeRect(hqX, hqZ, hqS, hqS);

  if (deliveryMissionActive && deliveryPhase === 'drive') {
    const wps = world.getDeliveryWaypoints();
    if (wps && wps.length >= 2) {
      mctx.strokeStyle = '#22c55e';
      mctx.lineWidth = 2.8;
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

  mctx.restore();

  function projectRotated(wx, wz, maxClamp = r - 14) {
    const dx = (wx - focusPos.x) * scale;
    const dz = (wz - focusPos.z) * scale;
    let rx = dx * cosR - dz * sinR;
    let rz = dx * sinR + dz * cosR;
    const d = Math.hypot(rx, rz);
    if (d > maxClamp) { rx = (rx / d) * maxClamp; rz = (rz / d) * maxClamp; }
    return [rx, rz];
  }

  mctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  mctx.lineWidth = 1;
  mctx.beginPath(); mctx.arc(0, 0, r * 0.56, 0, Math.PI * 2); mctx.stroke();

  {
    const [hx, hz] = projectRotated(56, 56, r - 15);
    mctx.fillStyle = '#0f172a';
    mctx.beginPath(); mctx.arc(hx, hz, 8.5, 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = '#00f0ff';
    mctx.lineWidth = 1.8;
    mctx.stroke();
    mctx.fillStyle = '#00f0ff';
    mctx.font = 'bold 8px monospace';
    mctx.textAlign = 'center';
    mctx.fillText('HQ', hx, hz + 3);
  }

  const cleanZones = [
    { label: 'CRG', x: 0, z: -560, color: '#f97316' },
    { label: 'AIR', x: 750, z: 0, color: '#22c55e' },
    { label: 'TRK', x: -595, z: 160, color: '#ff2a85' },
    { label: 'BAY', x: 0, z: 510, color: '#38bdf8' }
  ];
  mctx.font = 'bold 7.5px monospace';
  mctx.textAlign = 'center';
  for (const zm of cleanZones) {
    const [lx, lz] = projectRotated(zm.x, zm.z, r - 15);
    mctx.fillStyle = zm.color;
    mctx.beginPath(); mctx.arc(lx, lz, 3.0, 0, Math.PI * 2); mctx.fill();
    mctx.fillText(zm.label, lx, lz - 5);
  }

  const pulseR = 7 + Math.sin(nowSec * 6) * 3.0;

  if (deliveryMissionActive && deliveryPhase === 'drive') {
    const target = world.deliveryStages[deliveryStage]?.pos;
    if (target) {
      const [dx, dz] = projectRotated(target.x, target.z, r - 14);
      const col = '#22c55e';
      mctx.save();
      mctx.setLineDash([4, 4]);
      mctx.strokeStyle = col;
      mctx.lineWidth = 1.6;
      mctx.beginPath(); mctx.moveTo(0, 0); mctx.lineTo(dx, dz); mctx.stroke();
      mctx.restore();

      mctx.strokeStyle = col;
      mctx.lineWidth = 2;
      mctx.beginPath(); mctx.arc(dx, dz, pulseR, 0, Math.PI * 2); mctx.stroke();

      mctx.fillStyle = col;
      mctx.beginPath(); mctx.arc(dx, dz, 4.8, 0, Math.PI * 2); mctx.fill();
      mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.3; mctx.stroke();

      mctx.fillStyle = '#ffffff';
      mctx.font = 'bold 8px monospace';
      mctx.textAlign = 'center';
      mctx.fillText('PARK', dx, dz - 8);
    }
  }

  if (islandMissionActive) {
    const targetIsl = south.islands[islandStage]?.dockPos;
    if (targetIsl) {
      const [ix, iz] = projectRotated(targetIsl.x, targetIsl.z, r - 14);
      mctx.save();
      mctx.setLineDash([4, 4]);
      mctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
      mctx.lineWidth = 1.8;
      mctx.beginPath(); mctx.moveTo(0, 0); mctx.lineTo(ix, iz); mctx.stroke();
      mctx.restore();

      mctx.strokeStyle = '#facc15';
      mctx.lineWidth = 2.2;
      mctx.beginPath(); mctx.arc(ix, iz, pulseR, 0, Math.PI * 2); mctx.stroke();

      mctx.fillStyle = '#facc15';
      mctx.beginPath(); mctx.arc(ix, iz, 5, 0, Math.PI * 2); mctx.fill();
      mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.4; mctx.stroke();

      mctx.fillStyle = '#fef08a';
      mctx.font = 'bold 8px monospace';
      mctx.textAlign = 'center';
      mctx.fillText('DROP', ix, iz - 8);
    }
  }

  if (planeMissionActive && activeCar && activeCar.type === 'plane') {
    for (const ring of world.planeRings) {
      if (ring.passed) continue;
      const [rx, rz] = projectRotated(ring.pos.x, ring.pos.z, r - 12);
      mctx.fillStyle = '#ffbe0b';
      mctx.beginPath(); mctx.arc(rx, rz, 3.8, 0, Math.PI * 2); mctx.fill();
    }
  }

  const nx = sinR * (r - 9);
  const ny = -cosR * (r - 9);
  mctx.fillStyle = '#ef4444';
  mctx.beginPath(); mctx.arc(nx, ny, 6.5, 0, Math.PI * 2); mctx.fill();
  mctx.fillStyle = '#ffffff';
  mctx.font = 'bold 8.5px monospace';
  mctx.textAlign = 'center';
  mctx.fillText('N', nx, ny + 3);

  mctx.fillStyle = '#ffffff';
  mctx.strokeStyle = '#00f0ff';
  mctx.lineWidth = 1.6;
  mctx.beginPath();
  mctx.moveTo(0, -7.5); mctx.lineTo(5.5, 6); mctx.lineTo(0, 3); mctx.lineTo(-5.5, 6);
  mctx.closePath();
  mctx.fill();
  mctx.stroke();

  mctx.restore();

  mctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
  mctx.lineWidth = 2.2;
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

function snapVehicleToSurface(c, yBefore, dt) {
  const info = world.getSurfaceInfo
    ? world.getSurfaceInfo(c.root.position.x, c.root.position.z, yBefore)
    : { y: world.getSurfaceHeight(c.root.position.x, c.root.position.z, yBefore), slopeZ: 0 };

  const surfY = info.y;
  if (!c.isAircraft) {
    c.root.position.y = surfY;
    c.root.rotation.order = 'YXZ';
    const fwdSlope = Math.cos(c.yaw) * info.slopeZ;
    const sideSlope = -Math.sin(c.yaw) * info.slopeZ;
    const targetPitch = -Math.atan(fwdSlope);
    const targetRoll = Math.atan(sideSlope);
    c.root.rotation.x = THREE.MathUtils.lerp(c.root.rotation.x, targetPitch, Math.min(1, dt * 11));
    c.root.rotation.z = THREE.MathUtils.lerp(c.root.rotation.z, targetRoll, Math.min(1, dt * 11));
  } else if (c.root.position.y < surfY) {
    c.root.position.y = surfY;
    if (c.vy < 0) c.vy = 0;
  }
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

    if (world.updateZoneLOD && frameCount % 5 === 0) {
      world.updateZoneLOD(focusPos, {
        nearOrInCargo: isNearOrInZone(focusPos, world.northCargoZone, 20),
        nearOrInTrack: isNearOrInZone(focusPos, raceTrackZone, 20),
        nearOrInAirport: isNearOrInZone(focusPos, airportZone, 20)
      });
    }

    updateWorldProps(dt, world, focusPos, frameCount);
    south.updateSouth(dt);

    if (frameCount % 6 === 0) {
      for (let i = 0; i < fleet.length; i++) {
        const c = fleet[i];
        if (c.isAircraft && c.type === 'plane' && c !== activeCar) {
          c.root.visible = focusPos.distanceToSquared(c.root.position) < 260 * 260;
        } else if (c.isAircraft && c === activeCar) {
          c.root.visible = true;
        }
      }
    }
    if (frameCount % 12 === 0) {
      for (let i = 0; i < fleet.length; i++) {
        const c = fleet[i];
        if (c.customPaintHex !== undefined) {
          applyCustomPaintToRoot(c.root, c.customPaintHex);
        }
      }
    }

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
          if (world.returnTrafficCarToRoad) {
            world.returnTrafficCarToRoad(tc, c.root.position, c.yaw);
          } else {
            tc.mesh.position.set(c.root.position.x, 0.11, c.root.position.z);
            tc.mesh.rotation.y = c.yaw;
            tc.isStolen = false;
          }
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
        if (!c.isWatercraft) snapVehicleToSurface(c, yBefore, dt);
      }

      if (raceMissionActive && !activeCar.isAircraft && !activeCar.isWatercraft && world.constrainToRaceTrack) {
        world.constrainToRaceTrack(activeCar.root.position, activeCar);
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
        const speedNorm = Math.min(1, Math.abs(activeCar.speed) / activeCar.maxSpeed);
        audio.updateVehicleAudio(true, speedNorm, activeCar.isBoosting, activeCar.driftIntensity, activeCar.soundProfile, activeCar.boostAudioUrl);
        ui.speedNum.textContent = activeCar.getSpeedKMH();
        ui.nitroFill.style.width = `${activeCar.nitro}%`;

        if (activeCar.isAircraft && activeCar.type === 'plane') {
          if (activeCar.root.position.y > 6.0) {
            hasFlownPlaneOnce = true;
            if (world.setAirportTaxiTrail) world.setAirportTaxiTrail(false);
            setDeliveryBanner(false);
          } else if (activeCar.root.position.y < 2.2) {
            if (!hasFlownPlaneOnce) {
              const onRwy = world.isOnRunway && world.isOnRunway(activeCar.root.position.x, activeCar.root.position.z);
              if (!onRwy) {
                setDeliveryBanner(true, `FOLLOW THE <span style="color:#facc15;">GLOWING RUNWAY TRAIL</span> TO TAKE OFF • OR HOLD <span style="color:#00f0ff;">[W + SPACE]</span> ANYWHERE`, '#facc15');
              } else {
                setDeliveryBanner(true, `ON RUNWAY 01! HOLD <span style="color:#22c55e;">[W]</span> (+ <span style="color:#00f0ff;">[SHIFT]</span> BOOST) & <span style="color:#00f0ff;">[SPACE]</span> TO LIFT OFF!`, '#22c55e');
              }
            } else {
              setDeliveryBanner(false);
            }
          } else {
            if (world.setAirportTaxiTrail) world.setAirportTaxiTrail(false);
            setDeliveryBanner(false);
          }
        }

        if (!raceMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && isInZone(activeCar.root.position, raceTrackZone)) {
          ui.prompt.innerHTML = 'VICE GRAND PRIX — Press <b>[E]</b> to Start Race';
          ui.prompt.classList.remove('hidden');
        } else if (!deliveryMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && isInZone(activeCar.root.position, world.northCargoZone)) {
          ui.prompt.innerHTML = 'NORTH AUTO DEPOT — Press <b>[E]</b> to Start 3-Car Parking Delivery';
          ui.prompt.classList.remove('hidden');
        } else {
          ui.prompt.classList.add('hidden');
        }

        if (raceMissionActive && raceCountdown <= 0) {
          const targetCP = world.raceCheckpoints[raceCP];
          if (activeCar.root.position.distanceTo(targetCP.pos) < 30) {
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
            if (activeCar.root.position.distanceTo(ring.pos) < 45) {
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
          if (deliveryPhase === 'pickup') {
            const destName = deliveryStage === 1 ? 'AIRPORT SKY-DECK (LEVEL 2)' : 'MAGENTA VIP TOWER (LEVEL 3)';
            missionHud.textContent = `TAKE A CAR FROM PARKING -> ${destName}`;
            setDeliveryBanner(
              true,
              `<span style="color:#22c55e;">TAKE ANY PARKED CAR [F] FROM THIS PARKING GARAGE</span><br><span style="font-size:12px;color:#cbd5e1;">Drive it to <b>${destName}</b></span>`,
              '#22c55e'
            );
          } else {
            const stageObj = world.deliveryStages[deliveryStage];
            const distToSlot = activeCar.root.position.distanceTo(stageObj.pos);
            const onRightFloor = Math.abs(activeCar.root.position.y - stageObj.pos.y) < 2.8;

            if (distToSlot < 9.0 && onRightFloor) {
              if (Math.abs(activeCar.speed) < 3.5) {
                parkHoldTimer += dt;
                const pct = Math.min(100, Math.round(parkHoldTimer * 100));
                missionHud.textContent = `PARKING CAR ${deliveryStage + 1}/3: ${pct}%`;
                setDeliveryBanner(true, `HOLD STILL — PARKING THE CAR... <span style="color:#22c55e;">${pct}%</span>`, '#22c55e');
                if (parkHoldTimer >= 1.0) {
                  parkHoldTimer = 0;
                  deliveredCars.add(activeCar);
                  deliveryStage++;
                  audio.playDoorChime();
                  toggleVehicle();
                  if (deliveryStage >= world.deliveryStages.length) {
                    missionStatus.deliveryDone = true;
                    addCash(6000);
                    stopDeliveryMission('MISSION COMPLETED! ALL 3 CARS PARKED! +$6,000');
                    setDeliveryBanner(true, '<span style="color:#22c55e;font-size:18px;">MISSION COMPLETED!</span><br>ALL 3 CARS DELIVERED • +$6,000', '#22c55e');
                    setTimeout(() => setDeliveryBanner(false), 4000);
                  } else {
                    deliveryPhase = 'pickup';
                    world.setDeliveryStageMarker(-1);
                    const nextDest = deliveryStage === 1 ? 'AIRPORT SKY-DECK (LEVEL 2)' : 'MAGENTA VIP TOWER (LEVEL 3)';
                    showToast(`CAR ${deliveryStage} PARKED! TAKE A CAR [F] FROM THIS PARKING & GO TO ${nextDest}!`);
                  }
                }
              } else {
                parkHoldTimer = 0;
                missionHud.textContent = `STOP TO PARK CAR ${deliveryStage + 1}/3!`;
                setDeliveryBanner(true, `<span style="color:#22c55e;">STOP INSIDE THE GREEN BAY TO PARK THE CAR!</span>`, '#22c55e');
              }
            } else {
              parkHoldTimer = 0;
              const floorHint = !onRightFloor ? ' (CLIMB WEST RAMP!)' : '';
              missionHud.textContent = `CAR ${deliveryStage + 1}/3 • ${stageObj.name}`;
              if (distToSlot < 64) {
                setDeliveryBanner(true, `DRIVE INTO GREEN HIGHLIGHTED BAY & <span style="color:#22c55e;">PARK THE CAR</span>${floorHint}`, '#22c55e');
              } else {
                setDeliveryBanner(false);
              }
            }
          }
        }
      }
    } else {
      const inWaterXZ = south.isWaterAt(player.root.position.x, player.root.position.z);
      const pSurfY = inWaterXZ
        ? -0.88
        : world.getSurfaceHeight(player.root.position.x, player.root.position.z, player.root.position.y + 1.2);

      player.update(dt, keys, camYaw, world, pSurfY);

      if (player.isJetpackAirborne) {
        ui.modeBadge.textContent = 'JETPACK';
      } else if (inWaterXZ && player.root.position.y <= 0.15) {
        player.root.position.y = -0.88;
        player.vy = 0;
        ui.modeBadge.textContent = 'IN WATER';
      } else if (ui.modeBadge.textContent === 'IN WATER' || ui.modeBadge.textContent === 'JETPACK') {
        ui.modeBadge.textContent = 'ON FOOT';
      }

      for (const c of fleet) {
        if (!shouldUpdateVehicle(c)) continue;
        const yBefore = c.root.position.y;
        c.update(dt, keys, false, world, fleet, audio);
        if (!c.isWatercraft) snapVehicleToSurface(c, yBefore, dt);
      }
      audio.updateVehicleAudio(false, 0, false, 0);
      audio.updateFootsteps(dt, !inWaterXZ && !player.isJetpackAirborne && player.isMoving && player.root.position.y <= 6.5, player.isSprinting);

      if (deliveryMissionActive && deliveryPhase === 'pickup') {
        const destName = deliveryStage === 1 ? 'AIRPORT SKY-DECK (LEVEL 2)' : 'MAGENTA VIP TOWER (LEVEL 3)';
        missionHud.textContent = `TAKE A CAR FROM PARKING -> ${destName}`;
        setDeliveryBanner(
          true,
          `<span style="color:#22c55e;">TAKE ANY PARKED CAR [F] FROM THIS PARKING GARAGE</span><br><span style="font-size:12px;color:#cbd5e1;">Drive it to <b>${destName}</b></span>`,
          '#22c55e'
        );
      }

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
        ui.prompt.innerHTML = `Press <b>[F]</b> to Enter ${near.name} • Press <b>[E]</b> to Start 3-Car Parking Delivery`;
        ui.prompt.classList.remove('hidden');
      } else if (inCargo) {
        ui.prompt.innerHTML = 'NORTH AUTO DEPOT — Press <b>[E]</b> to Start 3-Car Delivery Mission';
        ui.prompt.classList.remove('hidden');
      } else if (!raceMissionActive && isInZone(player.root.position, raceTrackZone) && !near) {
        ui.prompt.innerHTML = 'VICE GRAND PRIX — Pick a car from the <b>Paddock Garage [F]</b> to Race!';
        ui.prompt.classList.remove('hidden');
      } else if (near) {
        const action = (near.type === 'traffic' || near.type === 'parked') ? 'Steal' : near.target.isWatercraft ? 'Board' : 'Enter';
        ui.prompt.innerHTML = `Press <b>[F]</b> to ${action} ${near.name}`;
        ui.prompt.classList.remove('hidden');
      } else {
        ui.prompt.classList.add('hidden');
      }
    }

    if (islandMissionActive) {
      const targetIsl = south.islands[islandStage];
      const checkPos = activeCar ? activeCar.root.position : player.root.position;
      const distDock = checkPos.distanceTo(targetIsl.dockPos);
      const distCenter = Math.hypot(checkPos.x - targetIsl.center.x, checkPos.z - targetIsl.center.z);
      const triggerR = activeCar && activeCar.type === 'ship' ? 44 : 32;
      const isStopped = !activeCar || Math.abs(activeCar.speed) < 6.0;

      if (distDock < triggerR || distCenter < targetIsl.radius + 16) {
        if (isStopped) {
          islandHoldTimer += dt;
          const left = Math.max(0, 5.0 - islandHoldTimer);
          missionHud.textContent = `DROPPING AT ${targetIsl.name}: ${left.toFixed(1)}s`;
          setDeliveryBanner(
            true,
            `STOPPED AT <b>${targetIsl.name}</b> — DROPPING PACKAGE IN <span style="color:#22c55e;">${left.toFixed(1)}s</span>`,
            '#22c55e'
          );
          if (islandHoldTimer >= 5.0) {
            islandHoldTimer = 0;
            islandStage++;
            audio.playDoorChime();
            if (islandStage >= south.islands.length) {
              missionStatus.islandDone = true;
              addCash(7500);
              stopIslandMission('MISSION 4 COMPLETE! ALL 5 ISLAND PACKAGES DELIVERED! +$7,500');
            } else {
              south.setIslandTarget(islandStage);
              missionHud.textContent = `ISLAND ${islandStage + 1}/5: ${south.islands[islandStage].name}`;
              showToast(`PACKAGE DELIVERED! NEXT: ${south.islands[islandStage].name}`);
            }
          }
        } else {
          islandHoldTimer = 0;
          missionHud.textContent = `STOP AT ${targetIsl.name} TO DROP PACKAGE!`;
          setDeliveryBanner(
            true,
            `<span style="color:#facc15;">STOP IN THIS LOCATION TO DROP THE PACKAGE!</span><br><span style="font-size:12px;color:#cbd5e1;">Hold still inside the glowing zone for 5 seconds</span>`,
            '#facc15'
          );
        }
      } else {
        islandHoldTimer = 0;
        missionHud.textContent = `ISLAND ${islandStage + 1}/5: ${targetIsl.name}`;
        if (distDock < 180) {
          setDeliveryBanner(
            true,
            `APPROACHING <b>${targetIsl.name}</b> — <span style="color:#38bdf8;">STOP IN GLOWING ZONE TO DROP PACKAGE</span>`,
            '#38bdf8'
          );
        } else {
          setDeliveryBanner(false);
        }
      }
    } else if (!deliveryMissionActive && !(activeCar && activeCar.isAircraft && activeCar.type === 'plane')) {
      setDeliveryBanner(false);
    }

    const focusYaw = activeCar ? activeCar.yaw : player.yaw;
    if (++frameCount % 6 === 0 && !isAnyModalOpen()) drawMinimap(focusPos, focusYaw, now * 0.001);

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

    const hangarZone = activeCar && activeCar.isAircraft && activeCar.type === 'plane' && world.getHangarZoneAt
      ? world.getHangarZoneAt(focusPos.x, focusPos.z)
      : null;

    const jetpackFlying = !activeCar && player.isJetpackAirborne;
    const targetDist = activeCar
      ? (activeCar.isWatercraft
        ? (activeCar.type === 'ship' ? 44.0 : 15.0)
        : activeCar.isAircraft && activeCar.type === 'plane'
          ? (hangarZone ? 21.0 : activeCar.isBoosting ? 38.0 : 32.0)
          : activeCar.isAircraft ? 16.0
            : activeCar.isTank ? 12.5
              : isUnderCeiling ? 8.2
                : activeCar.isBoosting ? 11.4 : 10.0)
      : (jetpackFlying ? 7.4 : 5.4);
    currentCamDist = THREE.MathUtils.lerp(currentCamDist, targetDist, Math.min(1, dt * 5));

    const pivotHeight = activeCar
      ? (activeCar.isWatercraft && activeCar.type === 'ship' ? 10.0
        : activeCar.isAircraft && activeCar.type === 'plane' ? 5.6
          : activeCar.isAircraft ? 2.4
            : activeCar.isTank ? 2.6 : 1.9)
      : (jetpackFlying ? 1.8 : 1.6);
    camPivot.set(focusPos.x, focusPos.y + pivotHeight, focusPos.z);

    if (!camPivotInitialized) {
      smoothCamPivot.copy(camPivot);
      camPivotInitialized = true;
    } else if (jetpackFlying) {
      smoothCamPivot.lerp(camPivot, Math.min(1, dt * 11));
    } else {
      smoothCamPivot.lerp(camPivot, Math.min(1, dt * 16));
    }

    const floorY = activeCar && !activeCar.isAircraft && !activeCar.isWatercraft ? focusPos.y : 0;
    const maxCamY = isUnderCeiling
      ? floorY + garageZone.floorH - 2.2
      : hangarZone ? hangarZone.height - 2.6 : Infinity;
    const rawCamY = smoothCamPivot.y + Math.sin(camPitch) * currentCamDist;

    camTargetPos.set(
      smoothCamPivot.x - Math.sin(camYaw) * Math.cos(camPitch) * currentCamDist,
      THREE.MathUtils.clamp(rawCamY, floorY + 1.2, maxCamY),
      smoothCamPivot.z - Math.cos(camYaw) * Math.cos(camPitch) * currentCamDist
    );

    if (hangarZone) {
      camTargetPos.x = Math.max(hangarZone.minX + 3.0, camTargetPos.x);
      camTargetPos.z = THREE.MathUtils.clamp(camTargetPos.z, hangarZone.minZ + 3.0, hangarZone.maxZ - 3.0);
    }

    if (jetpackFlying) {
      camera.position.copy(camTargetPos);
    } else {
      camera.position.lerp(camTargetPos, Math.min(1, dt * 12));
    }

    camLookAt.set(
      smoothCamPivot.x + Math.sin(camYaw) * (activeCar ? 6.0 : 2.5),
      smoothCamPivot.y + (jetpackFlying ? 0.15 : 0.3),
      smoothCamPivot.z + Math.cos(camYaw) * (activeCar ? 6.0 : 2.5)
    );
    camera.lookAt(camLookAt);

    const targetFov = activeCar && activeCar.isBoosting ? 76 : activeCar ? 62 : (jetpackFlying ? 61 : 58);
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 5);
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
