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

if (typeof world.cycleTheme === 'function' && typeof world.getThemeName === 'function') {
  for (let i = 0; i < 12; i++) {
    const tName = (world.getThemeName() || '').toUpperCase();
    if (tName.includes('GARGANTUA') || tName.includes('ECLIPSE')) break;
    world.cycleTheme();
  }
  if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
}

const south = buildSouthZone(scene, world);

// =========================================================================
// ROOFTOP STANDING SUPPORT FOR ANY BUILDING (JETPACK OR ON FOOT)
// =========================================================================
function getBuildingRoofHeightAt(x, z, currentY = 0) {
  let bestRoofY = null;

  if (world.buildings) {
    for (let i = 0; i < world.buildings.length; i++) {
      const b = world.buildings[i];
      if (!b || b.destroyed) continue;
      const col = b.collider;
      if (!col || col.maxY === undefined || col.maxY < 2) continue;

      let inside = false;
      if (col.shape === 'circle') {
        inside = Math.hypot(x - col.cx, z - col.cz) <= col.r + 0.35;
      } else {
        inside = x >= col.minX - 0.35 && x <= col.maxX + 0.35 && z >= col.minZ - 0.35 && z <= col.maxZ + 0.35;
      }

      if (inside && currentY >= col.maxY - 6.0) {
        const roofY = col.maxY + 0.08;
        if (bestRoofY === null || roofY > bestRoofY) bestRoofY = roofY;
      }
    }
  }

  if (world.colliders) {
    for (let i = 0; i < world.colliders.length; i++) {
      const box = world.colliders[i];
      if (!box || box.maxY === undefined || box.maxY < 6) continue;
      if (box.shape === 'circle') continue;
      if (x >= box.minX - 0.35 && x <= box.maxX + 0.35 && z >= box.minZ - 0.35 && z <= box.maxZ + 0.35) {
        if (currentY >= box.maxY - 6.0) {
          const roofY = box.maxY + 0.08;
          if (bestRoofY === null || roofY > bestRoofY) bestRoofY = roofY;
        }
      }
    }
  }

  return bestRoofY;
}

const baseGetSurfaceInfo = world.getSurfaceInfo ? world.getSurfaceInfo.bind(world) : null;
world.getSurfaceInfo = (x, z, currentY = 0) => {
  const base = baseGetSurfaceInfo
    ? baseGetSurfaceInfo(x, z, currentY)
    : { y: 0.09, slopeZ: 0 };
  const roofY = getBuildingRoofHeightAt(x, z, currentY);
  if (roofY !== null && roofY > base.y) {
    return { y: roofY, slopeZ: 0 };
  }
  return base;
};
world.getSurfaceHeight = (x, z, currentY = 0) => world.getSurfaceInfo(x, z, currentY).y;

function findNearestDryGroundPos(fromPos) {
  const fx = fromPos.x;
  const fz = fromPos.z;
  const fy = fromPos.y;

  if (Math.hypot(fx - 24, fz - 530) < 40) {
    const p = new THREE.Vector3(24, 0.25, 533);
    resolveBuildingCollision(p, 0.85, world.colliders);
    return p;
  }
  if (south.islands) {
    for (const isl of south.islands) {
      if (Math.hypot(fx - isl.center.x, fz - isl.center.z) < isl.radius + 32) {
        const ang = Math.atan2(fx - isl.center.x, fz - isl.center.z);
        const sx = isl.center.x + Math.sin(ang) * (isl.radius * 0.85);
        const sz = isl.center.z + Math.cos(ang) * (isl.radius * 0.85);
        const p = new THREE.Vector3(sx, 0.25, sz);
        resolveBuildingCollision(p, 0.85, world.colliders);
        p.y = Math.max(0.25, world.getSurfaceHeight(p.x, p.z, Math.max(2.0, fy + 1.0)));
        return p;
      }
    }
  }

  const dirs = [
    [0, -1], [0, 1], [-1, 0], [1, 0],
    [-0.707, -0.707], [0.707, -0.707], [-0.707, 0.707], [0.707, 0.707]
  ];
  for (let dist = 3.5; dist <= 240; dist += 3.5) {
    for (let d = 0; d < dirs.length; d++) {
      const gx = fx + dirs[d][0] * dist;
      const gz = fz + dirs[d][1] * dist;
      if (!south.isWaterAt(gx, gz)) {
        const p = new THREE.Vector3(gx, 0.16, gz);
        resolveBuildingCollision(p, 0.85, world.colliders);
        if (!south.isWaterAt(p.x, p.z)) {
          p.y = Math.max(0.16, world.getSurfaceHeight(p.x, p.z, Math.max(1.5, fy + 1.0)));
          return p;
        }
      }
    }
  }

  return new THREE.Vector3(world.hqStartPos.x, 0.16, world.hqStartPos.z);
}

// =========================================================================
// ZERO-COLLISION ROAD-CENTERLINE DELIVERY TRAIL & HQ VIP PARKING REWORK
// =========================================================================
const hqVipPad = new THREE.Mesh(
  new THREE.PlaneGeometry(12.6, 8.8),
  new THREE.MeshBasicMaterial({
    color: 0x22c55e,
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
    depthWrite: false
  })
);
hqVipPad.rotation.x = -Math.PI / 2;
hqVipPad.position.set(88, 0.175, 48);
hqVipPad.visible = false;
scene.add(hqVipPad);

const relayCarRing = new THREE.Mesh(
  new THREE.RingGeometry(3.8, 4.9, 28),
  new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })
);
relayCarRing.rotation.x = -Math.PI / 2;
relayCarRing.visible = false;
scene.add(relayCarRing);

function buildBeveledRoadPoints(waypoints) {
  if (!waypoints || waypoints.length < 2) return [];
  const raw = [];
  const pushPt = (p) => {
    if (raw.length === 0 || raw[raw.length - 1].distanceToSquared(p) > 0.04) {
      raw.push(p.clone());
    }
  };

  pushPt(waypoints[0]);
  for (let i = 1; i < waypoints.length - 1; i++) {
    const prev = waypoints[i - 1];
    const curr = waypoints[i];
    const next = waypoints[i + 1];
    const vIn = new THREE.Vector3().subVectors(prev, curr);
    const vOut = new THREE.Vector3().subVectors(next, curr);
    const lenIn = vIn.length();
    const lenOut = vOut.length();
    if (lenIn < 0.5 || lenOut < 0.5) {
      pushPt(curr);
      continue;
    }
    const dirIn = vIn.divideScalar(lenIn);
    const dirOut = vOut.divideScalar(lenOut);
    const r = Math.min(5.2, lenIn * 0.32, lenOut * 0.32);
    const pStart = curr.clone().addScaledVector(dirIn, r);
    const pEnd = curr.clone().addScaledVector(dirOut, r);

    const steps = 6;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      const bp = new THREE.Vector3(
        omt * omt * pStart.x + 2 * omt * t * curr.x + t * t * pEnd.x,
        omt * omt * pStart.y + 2 * omt * t * curr.y + t * t * pEnd.y,
        omt * omt * pStart.z + 2 * omt * t * curr.z + t * t * pEnd.z
      );
      pushPt(bp);
    }
  }
  pushPt(waypoints[waypoints.length - 1]);

  const sampled = [raw[0]];
  for (let i = 1; i < raw.length; i++) {
    const a = raw[i - 1];
    const b = raw[i];
    const dist = a.distanceTo(b);
    const segs = Math.max(1, Math.ceil(dist / 6.0));
    for (let s = 1; s <= segs; s++) {
      sampled.push(new THREE.Vector3().lerpVectors(a, b, s / segs));
    }
  }
  return sampled;
}

let customTrailWaypoints = [];

function buildZeroCollisionTrailMesh(waypoints) {
  if (!world.trailMesh) return;
  if (!waypoints || waypoints.length < 2) {
    world.trailMesh.visible = false;
    customTrailWaypoints = [];
    return;
  }

  const pts = buildBeveledRoadPoints(waypoints);
  customTrailWaypoints = pts;
  const halfW = 2.6;
  const positions = [];
  const uvs = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();
  let cumDist = 0;

  for (let i = 0; i < pts.length; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    if (i > 0) cumDist += pts[i].distanceTo(pts[i - 1]);

    tan.set(next.x - prev.x, 0, next.z - prev.z);
    if (tan.lengthSq() < 1e-6) tan.set(0, 0, 1);
    else tan.normalize();

    right.crossVectors(tan, up).normalize();
    const p = pts[i];
    positions.push(p.x - right.x * halfW, p.y, p.z - right.z * halfW);
    positions.push(p.x + right.x * halfW, p.y, p.z + right.z * halfW);

    const v = cumDist / 6.5;
    uvs.push(0, v, 1, v);

    if (i < pts.length - 1) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  world.trailMesh.geometry.dispose();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeBoundingSphere();
  world.trailMesh.geometry = geo;
  world.trailMesh.visible = true;
  if (world.deliveryTrailWallsMesh) world.deliveryTrailWallsMesh.visible = false;
}

if (world.deliveryStages && world.deliveryStages.length >= 3) {
  const s1Pos = world.deliveryStages[0].pos.clone();
  const hqVipPos = new THREE.Vector3(88, 0.16, 48);
  const s3Pos = world.deliveryStages[2].pos.clone();

  world.deliveryStages[0] = {
    name: 'EMERALD GRAND PARKING (LEVEL 1)',
    pos: s1Pos,
    color: 0x22c55e,
    fromCargoPath: [
      new THREE.Vector3(0, 0.28, -514),
      new THREE.Vector3(0, 0.28, -54),
      new THREE.Vector3(177, 0.28, -54),
      new THREE.Vector3(177, 0.28, -68),
      new THREE.Vector3(177, 0.28, s1Pos.z),
      new THREE.Vector3(s1Pos.x, 0.28, s1Pos.z)
    ],
    fixedPath: [
      new THREE.Vector3(0, 0.28, -514),
      new THREE.Vector3(0, 0.28, -54),
      new THREE.Vector3(177, 0.28, -54),
      new THREE.Vector3(177, 0.28, -68),
      new THREE.Vector3(177, 0.28, s1Pos.z),
      new THREE.Vector3(s1Pos.x, 0.28, s1Pos.z)
    ]
  };

  world.deliveryStages[1] = {
    name: 'GRAND HQ VIP BAY (LEVEL 1)',
    pos: hqVipPos,
    color: 0x22c55e,
    fromCargoPath: [
      new THREE.Vector3(0, 0.28, -514),
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(56, 0.28, 0),
      new THREE.Vector3(56, 0.28, 16),
      new THREE.Vector3(56.5, 0.28, 48),
      new THREE.Vector3(88, 0.28, 48)
    ],
    fixedPath: [
      new THREE.Vector3(177, 0.28, s1Pos.z),
      new THREE.Vector3(177, 0.28, -54),
      new THREE.Vector3(54, 0.28, -54),
      new THREE.Vector3(54, 0.28, 0),
      new THREE.Vector3(56, 0.28, 16),
      new THREE.Vector3(56.5, 0.28, 48),
      new THREE.Vector3(88, 0.28, 48)
    ]
  };

  world.deliveryStages[2] = {
    name: 'MAGENTA VIP TOWER (LEVEL 3)',
    pos: s3Pos,
    color: 0x22c55e,
    fromCargoPath: [
      new THREE.Vector3(0, 0.28, -514),
      new THREE.Vector3(0, 0.28, 108),
      new THREE.Vector3(-140, 0.28, 108),
      new THREE.Vector3(-140, 0.30, 138),
      new THREE.Vector3(-140, 12.80, 182),
      new THREE.Vector3(-140, 12.80, 192),
      new THREE.Vector3(-124, 12.80, 192),
      new THREE.Vector3(-124, 12.80, 182),
      new THREE.Vector3(-124, 25.30, 138),
      new THREE.Vector3(-124, 25.30, 128),
      new THREE.Vector3(-91, 25.30, 128),
      new THREE.Vector3(-91, 25.30, s3Pos.z),
      new THREE.Vector3(s3Pos.x, 25.30, s3Pos.z)
    ],
    fixedPath: [
      new THREE.Vector3(56.5, 0.28, 30),
      new THREE.Vector3(56, 0.28, 0),
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(0, 0.28, 108),
      new THREE.Vector3(-140, 0.28, 108),
      new THREE.Vector3(-140, 0.30, 138),
      new THREE.Vector3(-140, 12.80, 182),
      new THREE.Vector3(-140, 12.80, 192),
      new THREE.Vector3(-124, 12.80, 192),
      new THREE.Vector3(-124, 12.80, 182),
      new THREE.Vector3(-124, 25.30, 138),
      new THREE.Vector3(-124, 25.30, 128),
      new THREE.Vector3(-91, 25.30, 128),
      new THREE.Vector3(-91, 25.30, s3Pos.z),
      new THREE.Vector3(s3Pos.x, 25.30, s3Pos.z)
    ]
  };

  world.setDeliveryStageMarker = (stageIdx, fromCargo = false) => {
    if (stageIdx < 0 || stageIdx >= world.deliveryStages.length) {
      if (world.deliveryTargetGroup) world.deliveryTargetGroup.visible = false;
      buildZeroCollisionTrailMesh(null);
      hqVipPad.visible = false;
      return;
    }
    const st = world.deliveryStages[stageIdx];
    hqVipPad.visible = stageIdx === 1;
    if (world.deliveryTargetGroup) {
      world.deliveryTargetGroup.position.set(st.pos.x, st.pos.y + 0.22, st.pos.z);
      world.deliveryTargetGroup.visible = true;
    }
    buildZeroCollisionTrailMesh(fromCargo && st.fromCargoPath ? st.fromCargoPath : st.fixedPath);
  };
  world.getDeliveryWaypoints = () => customTrailWaypoints;
}

const player = new PlayerController(scene);
player.root.position.set(world.hqStartPos.x, 0.16, world.hqStartPos.z);
player.yaw = Math.PI;
let jetpackEnabled = false;

const fleet = [];
const raceTrackZone = { minX: -1302, maxX: -482, minZ: -480, maxZ: 480 };
const airportZone = { minX: 482, maxX: 1022, minZ: -380, maxZ: 380 };

// =========================================================================
// PHYSICAL 3D LASER SECURITY GATES (SMOOTH BOUNCE • ZERO GLITCH)
// =========================================================================
function createGateSignTex(line1, line2) {
  const c = document.createElement('canvas');
  c.width = 768; c.height = 192;
  const g = c.getContext('2d');
  g.fillStyle = '#19060d';
  g.fillRect(0, 0, 768, 192);
  g.strokeStyle = '#ef4444';
  g.lineWidth = 10;
  g.strokeRect(8, 8, 752, 176);

  g.textAlign = 'center';
  g.fillStyle = '#fca5a5';
  g.font = '900 42px monospace';
  g.fillText(line1, 384, 82);
  g.fillStyle = '#facc15';
  g.font = 'bold 25px monospace';
  g.fillText(line2, 384, 140);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const lockedGates = [];

function createSectorSecurityGate({ id, name, requiredLevel, missionReqText, axis, x, z, span = 27.5 }) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  if (axis === 'x') group.rotation.y = Math.PI / 2;

  const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.78 });
  const laserMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.92 });
  const fieldMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2a85 });

  [-span / 2, span / 2].forEach((ox) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(1.6, 10.5, 1.6), postMat);
    post.position.set(ox, 5.25, 0);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 10), beaconMat);
    bulb.position.set(ox, 11.0, 0);
    group.add(post, bulb);
  });

  const beams = [];
  [1.2, 2.8, 4.4, 6.0].forEach((by) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(span - 0.6, 0.32, 0.32), laserMat);
    beam.position.set(0, by, 0);
    group.add(beam);
    beams.push(beam);
  });

  const energyField = new THREE.Mesh(new THREE.PlaneGeometry(span - 0.8, 7.2), fieldMat);
  energyField.position.set(0, 3.8, 0);
  group.add(energyField);

  const signTex = createGateSignTex(`LOCKED — LEVEL ${requiredLevel} REQUIRED`, missionReqText);
  const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.FrontSide });
  const signBack = new THREE.Mesh(new THREE.BoxGeometry(20.4, 4.5, 0.35), postMat);
  signBack.position.set(0, 8.6, 0);
  const signFront = new THREE.Mesh(new THREE.PlaneGeometry(20, 4.2), signMat);
  signFront.position.set(0, 8.6, 0.22);
  const signRear = new THREE.Mesh(new THREE.PlaneGeometry(20, 4.2), signMat);
  signRear.position.set(0, 8.6, -0.22);
  signRear.rotation.y = Math.PI;
  group.add(signBack, signFront, signRear);

  scene.add(group);

  const gateObj = {
    id, name, requiredLevel, missionReqText, axis, x, z,
    group, fieldMat, laserMat, beams,
    unlocked: false
  };
  lockedGates.push(gateObj);
  return gateObj;
}

createSectorSecurityGate({
  id: 'track',
  name: 'WEST GRAND PRIX STADIUM',
  requiredLevel: 2,
  missionReqText: 'COMPLETE MISSION 1 TO UNLOCK RACETRACK',
  axis: 'x', x: -456, z: 0
});

createSectorSecurityGate({
  id: 'airport',
  name: 'NEON VICE INTERNATIONAL AIRPORT',
  requiredLevel: 3,
  missionReqText: 'COMPLETE MISSION 2 TO UNLOCK AIRPORT',
  axis: 'x', x: 456, z: 0
});

createSectorSecurityGate({
  id: 'bay',
  name: 'SOUTH NEON BAY HARBOR',
  requiredLevel: 4,
  missionReqText: 'COMPLETE MISSION 3 TO UNLOCK NEON BAY',
  axis: 'z', x: 0, z: 462
});

function syncSecurityGates() {
  for (const g of lockedGates) {
    const shouldUnlock = playerLevel >= g.requiredLevel;
    g.unlocked = shouldUnlock;
    g.group.visible = !shouldUnlock;
  }
}

function applyCustomPaintToRoot(root, paintHex) {
  if (paintHex === null || paintHex === undefined) return false;
  if (root?.userData?._skipCustomPaint) return false;
  let meshCount = 0;
  root.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    meshCount++;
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
  return meshCount > 0;
}

function hideSpaceshipRedIndicators(root) {
  if (!root) return;
  const re = /(brake|stop|reverse|indicator|tail)/i;
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    const n = (obj.name || '').toLowerCase();
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const hasRedBar = mats.some((m) => {
      if (!m) return false;
      const mn = (m.name || '').toLowerCase();
      if (re.test(n) || re.test(mn)) return true;
      return !!(m.color && m.color.r > 0.75 && m.color.g < 0.25 && m.color.b < 0.35);
    });
    if (hasRedBar) obj.visible = false;
  });
}

// Environment-reactive twin booster cones for the Cyber Volt X spaceship
function attachSpaceshipEnvironmentBoosters(veh, opts = {}) {
  if (!veh || !veh.root) return;
  const { yOffset = 0 } = opts;
  veh.isSpaceship = true;
  veh.root.userData._skipCustomPaint = true;

  const boosterGroup = new THREE.Group();
  boosterGroup.name = 'spaceshipEnvBoosters';

  const makeCone = (xPos, yPos, zPos) => {
    const geo = new THREE.ConeGeometry(0.46, 2.35, 18, 1, true);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -1.15);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xff6a00,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(xPos, yPos, zPos);
    return { mesh, mat };
  };

  // Spaced wider to match outer GLB jetpack thrusters and lifted slightly into the nozzles
  const leftBooster = makeCone(-1.18, 0.78, -2.15);
  const rightBooster = makeCone(1.18, 0.78, -2.15);
  boosterGroup.add(leftBooster.mesh, rightBooster.mesh);
  veh.root.add(boosterGroup);

  const neonPalette = [
    new THREE.Color(0xff2a85),
    new THREE.Color(0x00f0ff),
    new THREE.Color(0x4ade80),
    new THREE.Color(0xa855f7)
  ];
  const tmpColorA = new THREE.Color();
  const tmpColorB = new THREE.Color();

  let centeredOnce = false;
  let animClock = 0;
  const origUpdate = veh.update.bind(veh);
  const box = new THREE.Box3();
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();

  function updateBoosterTheme(dt, spd, isBoosting) {
    animClock += dt;
    const themeStr = typeof world.getThemeName === 'function' ? (world.getThemeName() || '').toUpperCase() : '';
    const speedRatio = Math.min(1, Math.abs(spd) / (this.maxSpeed || 120));
    const thrustFactor = isBoosting ? 1.55 : 0.65 + speedRatio * 0.65;

    if (themeStr.includes('FROST') || themeStr.includes('DAYLIGHT')) {
      const shimmer = 0.5 + 0.5 * Math.sin(animClock * 14);
      tmpColorA.setHex(0x38bdf8).lerp(new THREE.Color(0xe0f2fe), shimmer * 0.55);
      tmpColorB.setHex(0x00f0ff).lerp(new THREE.Color(0x7dd3fc), 1 - shimmer * 0.45);
      leftBooster.mat.color.copy(tmpColorA);
      rightBooster.mat.color.copy(tmpColorB);
      leftBooster.mat.opacity = Math.min(0.96, (0.62 + shimmer * 0.25) * (isBoosting ? 1.15 : 0.9));
      rightBooster.mat.opacity = Math.min(0.96, (0.62 + (1 - shimmer) * 0.25) * (isBoosting ? 1.15 : 0.9));
    } else if (themeStr.includes('NEON')) {
      const pIdx = Math.floor(animClock * 3.2) % neonPalette.length;
      const nIdx = (pIdx + 1) % neonPalette.length;
      const oIdx = (pIdx + 2) % neonPalette.length;
      const frac = (animClock * 3.2) % 1;
      tmpColorA.copy(neonPalette[pIdx]).lerp(neonPalette[nIdx], frac);
      tmpColorB.copy(neonPalette[nIdx]).lerp(neonPalette[oIdx], frac);
      leftBooster.mat.color.copy(tmpColorA);
      rightBooster.mat.color.copy(tmpColorB);
      leftBooster.mat.opacity = Math.min(0.96, 0.78 * (isBoosting ? 1.2 : 0.95));
      rightBooster.mat.opacity = Math.min(0.96, 0.78 * (isBoosting ? 1.2 : 0.95));
    } else if (themeStr.includes('SATURN') || themeStr.includes('HORIZON')) {
      const flare = 0.85 + 0.15 * Math.sin(animClock * 18);
      tmpColorA.setHex(0xffffff).lerp(new THREE.Color(0xf8fafc), flare * 0.5);
      tmpColorB.setHex(0xf1f5f9).lerp(new THREE.Color(0xffffff), 1 - flare * 0.4);
      leftBooster.mat.color.copy(tmpColorA);
      rightBooster.mat.color.copy(tmpColorB);
      leftBooster.mat.opacity = Math.min(0.98, 0.82 * flare * (isBoosting ? 1.15 : 0.95));
      rightBooster.mat.opacity = Math.min(0.98, 0.82 * flare * (isBoosting ? 1.15 : 0.95));
    } else {
      const flickerA = 0.75 + 0.25 * Math.sin(animClock * 22);
      const flickerB = 0.75 + 0.25 * Math.cos(animClock * 19 + 1.1);
      tmpColorA.setHex(0xff3d00).lerp(new THREE.Color(0xffbe0b), flickerA * 0.65);
      tmpColorB.setHex(0xff5500).lerp(new THREE.Color(0xffd000), flickerB * 0.65);
      leftBooster.mat.color.copy(tmpColorA);
      rightBooster.mat.color.copy(tmpColorB);
      leftBooster.mat.opacity = Math.min(0.96, 0.76 * flickerA * (isBoosting ? 1.2 : 0.95));
      rightBooster.mat.opacity = Math.min(0.96, 0.76 * flickerB * (isBoosting ? 1.2 : 0.95));
    }

    const lenA = thrustFactor * (0.85 + 0.25 * Math.sin(animClock * 24));
    const lenB = thrustFactor * (0.85 + 0.25 * Math.cos(animClock * 21));
    const radScale = isBoosting ? 1.24 : 1.04;

    leftBooster.mesh.scale.set(radScale, radScale, Math.max(0.45, lenA));
    rightBooster.mesh.scale.set(radScale, radScale, Math.max(0.45, lenB));
  }

  veh.update = function patchedSpaceshipUpdate(dt, inputKeys, isControlled, ...rest) {
    hideSpaceshipRedIndicators(this.root);

    if (!centeredOnce && this.root.children.length > 0) {
      for (let i = 0; i < this.root.children.length; i++) {
        const ch = this.root.children[i];
        if (ch === boosterGroup) continue;
        box.setFromObject(ch);
        if (!box.isEmpty()) {
          box.getSize(size);
          if (size.x > 0.5 || size.z > 0.5) {
            box.getCenter(center);
            const localCenter = this.root.worldToLocal(center.clone());
            ch.position.x -= localCenter.x;
            ch.position.z -= localCenter.z;
            ch.position.y += yOffset;
            centeredOnce = true;
            break;
          }
        }
      }
    }

    const res = origUpdate(dt, inputKeys, isControlled, ...rest);

    this.root.traverse((obj) => {
      if (!obj.isMesh || obj === leftBooster.mesh || obj === rightBooster.mesh) return;
      const n = (obj.name || '').toLowerCase();
      if (n.includes('flame') || n.includes('exhaust') || n.includes('nitro') || n.includes('boost')) {
        obj.visible = false;
      }
    });

    updateBoosterTheme.call(this, dt || 0.016, this.speed || 0, !!this.isBoosting);

    this.root.rotation.x = 0;
    this.root.rotation.z = 0;
    for (let i = 0; i < this.root.children.length; i++) {
      const ch = this.root.children[i];
      ch.rotation.x = 0;
      ch.rotation.z = 0;
    }
    return res;
  };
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
      x, z, yaw, bodyColor: 0x0ea5e9, accentColor: 0x38bdf8, name: 'Cyber Volt X',
      modelUrl: './models/car3.glb', modelRotationY: 0, modelYOffset: 0, modelSize: 6.7,
      useCustomBrakeBoxes: true,
      maxSpeed: 125, boostSpeed: 125, accelPower: 68, boostPower: 110,
      soundProfile: 'volt', boostAudioUrl: null,
      exhaustOffsets: [-1.18, 1.18], exhaustSpread: 2.36, exhaustWidth: 2.36,
      exhaustYRatio: 0.30, exhaustZOffset: 0.05, boostScale: 1.4, ...carExtra
    });
    veh.customPaintHex = null;
    veh._paintApplied = true;
    hideSpaceshipRedIndicators(veh.root);
    attachSpaceshipEnvironmentBoosters(veh, { yOffset: 0 });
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
  if (type !== 'hyper' && customPaintHex !== null && customPaintHex !== undefined) {
    veh.customPaintHex = customPaintHex;
    if (applyCustomPaintToRoot(veh.root, customPaintHex)) veh._paintApplied = true;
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
let hqRelayCar = null;

let islandMissionActive = false;
let islandStage = 0;
let islandHoldTimer = 0;

let playerLevel = 1;
let trackedMission = 0;
const missionStatus = { deliveryDone: false, raceDone: false, planeDone: false, islandDone: false };

const missionWaypoints = {
  1: { x: 0, z: -512, label: 'M1', color: '#4ade80', msg: 'GO TO NORTH AUTO DEPOT (NORTH CRG ON RADAR) — ENTER A CAR [F] & PRESS [E]' },
  2: { x: -516, z: 78, label: 'M2', color: '#f472b6', msg: 'GO TO WEST GRAND PRIX PADDOCK GARAGE (WEST TRK ON RADAR) — ENTER CAR [F] & PRESS [E]' },
  3: { x: 560, z: -165, label: 'M3', color: '#38bdf8', msg: 'GO TO EAST AIRPORT HANGARS (EAST AIR ON RADAR) — BOARD ANY JET [F]' },
  4: { x: 24, z: 530, label: 'M4', color: '#00f0ff', msg: "GO TO SOUTH NEON BAY PIER (SOUTH BAY ON RADAR) — BOARD ALMAN'S STREAMER [F]" }
};

syncSecurityGates();

const topRight = document.getElementById('top-right');
const levelDock = document.getElementById('level-dock');
const levelEmblemEl = document.getElementById('level-emblem');
const levelBadgeEl = document.getElementById('level-badge');
const levelGoalEl = document.getElementById('level-goal');
const levelFillEl = document.getElementById('level-fill');

const lockAlertEl = document.getElementById('lock-alert');
const lockAlertTitleEl = document.getElementById('lock-alert-title');
const lockAlertMsgEl = document.getElementById('lock-alert-msg');
let lockAlertTimer = null;

function showLockAlert(title, msg) {
  if (!lockAlertEl) return;
  lockAlertTitleEl.textContent = title;
  lockAlertMsgEl.textContent = msg;
  lockAlertEl.classList.remove('hidden');
  clearTimeout(lockAlertTimer);
  lockAlertTimer = setTimeout(() => {
    lockAlertEl.classList.add('hidden');
  }, 2600);
}

const levelUpBanner = document.getElementById('level-up-banner');
const luTitleEl = document.getElementById('lu-title');
const luSubEl = document.getElementById('lu-sub');
let levelBannerTimer = null;

const perfBadge = document.createElement('div');
perfBadge.className = 'hud-chip';
perfBadge.style.cssText = 'border-color:rgba(148,163,184,0.45);color:#cbd5e1;font-size:11px;';
perfBadge.textContent = 'FPS: -- | DC: --';
topRight.appendChild(perfBadge);

const cashBadge = document.createElement('div');
cashBadge.className = 'hud-chip';
cashBadge.style.cssText = 'border-color:#4ade80;color:#4ade80;font-weight:bold;';
cashBadge.textContent = 'CASH: $0';
topRight.appendChild(cashBadge);

function addCash(delta) {
  cash += delta;
  cashBadge.textContent = `CASH: $${cash.toLocaleString()}`;
}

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
missionHud.style.cssText = 'display:none;border-color:#4ade80;color:#4ade80;font-weight:bold;';
topRight.appendChild(missionHud);

function showLevelUpBanner(titleText, nextText) {
  if (!levelUpBanner) return;
  luTitleEl.textContent = titleText;
  luSubEl.textContent = nextText;
  levelUpBanner.classList.remove('hidden');
  clearTimeout(levelBannerTimer);
  levelBannerTimer = setTimeout(() => {
    levelUpBanner.classList.add('hidden');
  }, 5000);
}

function updateLevelUI() {
  if (levelEmblemEl) levelEmblemEl.textContent = `0${playerLevel}`;
  if (levelBadgeEl) levelBadgeEl.textContent = playerLevel >= 4 && missionStatus.islandDone ? 'LEVEL 4 ★' : `LEVEL ${playerLevel}`;

  let pct = 0;
  let goalText = 'COMPLETE MISSION TO LEVEL UP';

  if (playerLevel === 1) {
    pct = deliveryMissionActive ? Math.round((deliveryStage / 3) * 100) : 0;
  } else if (playerLevel === 2) {
    pct = raceMissionActive ? Math.round((raceCP / world.raceCheckpoints.length) * 100) : 0;
  } else if (playerLevel === 3) {
    pct = planeMissionActive ? Math.round((ringsPassed / world.planeRings.length) * 100) : 0;
  } else {
    pct = missionStatus.islandDone ? 100 : (islandMissionActive ? Math.round((islandStage / 5) * 100) : 25);
    goalText = missionStatus.islandDone ? 'ALL MISSIONS COMPLETED' : 'COMPLETE MISSION TO LEVEL UP';
  }

  if (levelGoalEl) levelGoalEl.textContent = goalText;
  if (levelFillEl) levelFillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

function checkLevelProgression() {
  let promoted = false;
  while (
    (playerLevel === 1 && missionStatus.deliveryDone) ||
    (playerLevel === 2 && missionStatus.raceDone) ||
    (playerLevel === 3 && missionStatus.planeDone)
  ) {
    playerLevel++;
    promoted = true;
  }

  syncSecurityGates();
  if (promoted) {
    audio.playDoorChime();
    const unlockText =
      playerLevel === 2 ? 'WEST GRAND PRIX GATE & MISSION 2 UNLOCKED!' :
      playerLevel === 3 ? 'EAST AIRPORT GATE & MISSION 3 UNLOCKED!' :
      'SOUTH NEON BAY GATE & MISSION 4 UNLOCKED!';
    showLevelUpBanner(`LEVEL ${playerLevel} ACHIEVED`, unlockText);
  }
  updateLevelUI();
}
updateLevelUI();

const deliveryBanner = document.createElement('div');
deliveryBanner.style.cssText = 'display:none;position:fixed;top:148px;left:50%;transform:translateX(-50%);padding:12px 26px;border-radius:12px;background:rgba(15,23,42,0.92);border:2px solid #4ade80;color:#f8fafc;font:bold 15px/1.4 monospace;text-align:center;box-shadow:0 0 24px rgba(74,222,128,0.45);pointer-events:none;z-index:1001;max-width:90vw;';
document.body.appendChild(deliveryBanner);

function setDeliveryBanner(visible, text = '', borderHex = '#4ade80') {
  deliveryBanner.style.display = visible ? 'block' : 'none';
  if (visible) {
    deliveryBanner.style.borderColor = borderHex;
    deliveryBanner.style.boxShadow = `0 0 22px ${borderHex}66`;
    deliveryBanner.innerHTML = text;
  }
}

const countdownEl = document.createElement('div');
countdownEl.style.cssText = 'display:none;position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);font:900 76px monospace;color:#38bdf8;text-shadow:0 0 28px #f472b6;pointer-events:none;z-index:1002;';
document.body.appendChild(countdownEl);

const missionModal = document.createElement('div');
missionModal.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:540px;max-width:93vw;max-height:86vh;padding:20px;border-radius:16px;background:linear-gradient(160deg,rgba(10,16,32,0.97),rgba(15,23,42,0.97));border:2px solid #38bdf8;box-shadow:0 0 38px rgba(56,189,248,0.28),0 0 48px rgba(244,114,182,0.14);color:#f8fafc;font:13px/1.45 monospace;z-index:1000;pointer-events:auto;';
document.body.appendChild(missionModal);

function renderMissionModal() {
  const defs = [
    {
      num: 1,
      title: 'MISSION 1: 3-CAR PARKING DELIVERY',
      sector: 'NORTH AUTO DEPOT',
      accent: '#4ade80',
      reqLevel: 1,
      done: missionStatus.deliveryDone,
      active: deliveryMissionActive,
      tracked: trackedMission === 1,
      reward: '+$6,000 • UNLOCKS LEVEL 2 & RACETRACK GATE',
      desc: 'Drive to North Auto Depot (CRG), pick a car [F], and park 3 cars: Emerald Parking → Grand HQ VIP Bay (spawns new car) → Magenta VIP Tower.',
      lockMsg: ''
    },
    {
      num: 2,
      title: 'MISSION 2: GRAND PRIX (1ST PLACE)',
      sector: 'WEST GRAND PRIX STADIUM',
      accent: '#f472b6',
      reqLevel: 2,
      done: missionStatus.raceDone,
      active: raceMissionActive,
      tracked: trackedMission === 2,
      reward: '+$5,000 • UNLOCKS LEVEL 3 & AIRPORT GATE',
      desc: 'Enter the West Racetrack Paddock Garage (TRK), grab a race car [F], press [E], and beat all 3 AI rivals for 1st place.',
      lockMsg: 'LOCKED — REACH LEVEL 2 (COMPLETE MISSION 1) TO UNLOCK'
    },
    {
      num: 3,
      title: 'MISSION 3: AIRPORT SKY RINGS',
      sector: 'EAST INTERNATIONAL AIRPORT',
      accent: '#38bdf8',
      reqLevel: 3,
      done: missionStatus.planeDone,
      active: planeMissionActive,
      tracked: trackedMission === 3,
      reward: '+$5,000 • UNLOCKS LEVEL 4 & NEON BAY GATE',
      desc: 'Drive to the 4-Bay East Airport Hangars (AIR), board any fighter jet [F], take off on Runway 01, and clear all 10 sky rings.',
      lockMsg: 'LOCKED — REACH LEVEL 3 (COMPLETE MISSION 2) TO UNLOCK'
    },
    {
      num: 4,
      title: "MISSION 4: ALMAN'S STREAMER 5-ISLAND RUN",
      sector: 'SOUTH NEON BAY PIER',
      accent: '#00f0ff',
      reqLevel: 4,
      done: missionStatus.islandDone,
      active: islandMissionActive,
      tracked: trackedMission === 4,
      reward: '+$7,500 • FULL CITY MASTERY',
      desc: "Head to South Neon Bay Pier (BAY), board Alman's Streamer [F], and hold for 5s inside each glowing island drop zone.",
      lockMsg: 'LOCKED — REACH LEVEL 4 (COMPLETE MISSION 3) TO UNLOCK'
    }
  ];

  const rowsHtml = defs.map((m) => {
    const locked = playerLevel < m.reqLevel;
    const borderCol = locked ? 'rgba(239,68,68,0.42)' : m.done ? 'rgba(74,222,128,0.55)' : m.active || m.tracked ? m.accent : 'rgba(56,189,248,0.28)';
    const bgCol = locked ? 'rgba(24,14,24,0.78)' : 'rgba(30,41,59,0.74)';

    const statusChip = locked
      ? '<span style="padding:2px 8px;border-radius:6px;background:rgba(239,68,68,0.16);border:1px solid #ef4444;color:#fca5a5;font-size:11px;font-weight:bold;">🔒 LOCKED</span>'
      : m.done
        ? '<span style="padding:2px 8px;border-radius:6px;background:rgba(74,222,128,0.16);border:1px solid #4ade80;color:#4ade80;font-size:11px;font-weight:bold;">✓ COMPLETED</span>'
        : m.active
          ? '<span style="padding:2px 8px;border-radius:6px;background:rgba(56,189,248,0.18);border:1px solid #38bdf8;color:#38bdf8;font-size:11px;font-weight:bold;">IN PROGRESS</span>'
          : m.tracked
            ? '<span style="padding:2px 8px;border-radius:6px;background:rgba(244,114,182,0.18);border:1px solid #f472b6;color:#f472b6;font-size:11px;font-weight:bold;">WAYPOINT SET</span>'
            : `<span style="padding:2px 8px;border-radius:6px;background:rgba(74,222,128,0.14);border:1px solid ${m.accent};color:${m.accent};font-size:11px;font-weight:bold;">UNLOCKED</span>`;

    const actionHtml = locked
      ? `<div style="margin-top:8px;padding:7px 10px;border-radius:7px;background:rgba(239,68,68,0.14);border:1px solid rgba(239,68,68,0.45);color:#fca5a5;font-size:11.5px;font-weight:bold;">🔒 ${m.lockMsg}</div>`
      : `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:9px;">
           <span style="color:#4ade80;font-size:11px;font-weight:bold;">${m.reward}</span>
           <button class="mission-action-btn" data-m="${m.num}" style="padding:6px 13px;border-radius:7px;border:none;font-family:monospace;font-size:11.5px;font-weight:900;cursor:pointer;white-space:nowrap;${
             m.active
               ? 'background:#ef4444;color:#fff;'
               : 'background:linear-gradient(90deg,#38bdf8,#f472b6,#4ade80);color:#050a14;'
           }">${m.active ? 'STOP MISSION' : m.done ? 'REPLAY MISSION' : 'START MISSION'}</button>
         </div>`;

    return `
      <div style="padding:11px 13px;border-radius:10px;background:${bgCol};border:1px solid ${borderCol};">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px;">
          <div>
            <div style="color:${locked ? '#f87171' : m.accent};font-size:13px;font-weight:bold;">${m.title}</div>
            <div style="color:#94a3b8;font-size:10.5px;">SECTOR: ${m.sector} • REQUIRES LEVEL ${m.reqLevel}</div>
          </div>
          ${statusChip}
        </div>
        <div style="color:${locked ? '#94a3b8' : '#cbd5e1'};font-size:11.5px;line-height:1.45;">${m.desc}</div>
        ${actionHtml}
      </div>
    `;
  }).join('');

  missionModal.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid rgba(56,189,248,0.28);">
      <div>
        <div style="color:#38bdf8;font-size:16px;font-weight:bold;letter-spacing:0.6px;">CITY MISSIONS • LEVEL ${playerLevel}</div>
        <div style="color:#94a3b8;font-size:11px;">Complete each mission to level up & unlock locked sector gates</div>
      </div>
      <button id="close-missions" style="background:rgba(239,68,68,0.15);border:1px solid #ef4444;color:#fca5a5;cursor:pointer;padding:4px 10px;border-radius:8px;font-weight:bold;">X</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:9px;max-height:58vh;overflow-y:auto;padding-right:5px;">
      ${rowsHtml}
    </div>
    <div style="margin-top:11px;padding:7px 12px;border-radius:8px;background:rgba(56,189,248,0.10);border:1px solid rgba(56,189,248,0.32);color:#cbd5e1;font-size:11px;text-align:center;">
      CASH: <b style="color:#4ade80;">$${cash.toLocaleString()}</b> • [M] or [ESC] to Close • Follow Radar Waypoint to Start
    </div>
  `;

  document.getElementById('close-missions').addEventListener('click', closeModals);

  missionModal.querySelectorAll('.mission-action-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mNum = Number(btn.dataset.m);
      closeModals();

      if (mNum === 1) {
        if (deliveryMissionActive) {
          stopDeliveryMission('MISSION 1 CANCELLED');
          return;
        }
        const pos = activeCar ? activeCar.root.position : player.root.position;
        if (isInZone(pos, world.northCargoZone)) {
          trackedMission = 0;
          startDeliveryMission();
        } else {
          trackedMission = 1;
          audio.playDoorChime();
          showToast('MISSION 1 TRACKED! FOLLOW RADAR TO NORTH AUTO DEPOT (CRG)');
          setDeliveryBanner(true, `<span style="color:#4ade80;">MISSION 1 STARTED</span><br>${missionWaypoints[1].msg}`, '#4ade80');
        }
      } else if (mNum === 2) {
        if (playerLevel < 2) {
          showLockAlert('MISSION 2 LOCKED', 'REACH LEVEL 2 (COMPLETE MISSION 1) TO UNLOCK');
          return;
        }
        if (raceMissionActive) {
          stopRaceMission('RACE STOPPED');
          return;
        }
        const pos = activeCar ? activeCar.root.position : player.root.position;
        if (isInZone(pos, raceTrackZone) && activeCar && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft) {
          trackedMission = 0;
          startRaceMission();
        } else {
          trackedMission = 2;
          audio.playDoorChime();
          showToast('MISSION 2 TRACKED! DRIVE THROUGH WEST GATE TO GRAND PRIX (TRK)');
          setDeliveryBanner(true, `<span style="color:#f472b6;">MISSION 2 STARTED</span><br>${missionWaypoints[2].msg}`, '#f472b6');
        }
      } else if (mNum === 3) {
        if (playerLevel < 3) {
          showLockAlert('MISSION 3 LOCKED', 'REACH LEVEL 3 (COMPLETE MISSION 2) TO UNLOCK');
          return;
        }
        if (planeMissionActive) {
          planeMissionActive = false;
          world.setPlaneRingsVisible(false);
          if (world.setAirportTaxiTrail) world.setAirportTaxiTrail(false);
          missionHud.style.display = 'none';
          updateLevelUI();
          showToast('MISSION 3 STOPPED');
          return;
        }
        trackedMission = 3;
        audio.playDoorChime();
        showToast('MISSION 3 TRACKED! DRIVE THROUGH EAST GATE TO AIRPORT HANGARS (AIR)');
        setDeliveryBanner(true, `<span style="color:#38bdf8;">MISSION 3 STARTED</span><br>${missionWaypoints[3].msg}`, '#38bdf8');
      } else if (mNum === 4) {
        if (playerLevel < 4) {
          showLockAlert('MISSION 4 LOCKED', 'REACH LEVEL 4 (COMPLETE MISSION 3) TO UNLOCK');
          return;
        }
        if (islandMissionActive) {
          stopIslandMission('MISSION 4 CANCELLED');
          return;
        }
        if (activeCar && activeCar.isWatercraft) {
          trackedMission = 0;
          startIslandMission();
        } else {
          trackedMission = 4;
          audio.playDoorChime();
          showToast('MISSION 4 TRACKED! DRIVE THROUGH SOUTH GATE TO NEON BAY PIER (BAY)');
          setDeliveryBanner(true, `<span style="color:#00f0ff;">MISSION 4 STARTED</span><br>${missionWaypoints[4].msg}`, '#00f0ff');
        }
      }
    });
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
  ['SHIP', 'Spawn 1000 KM/H Giant Mega Ship in South Ocean (Lv 4)'],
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
  ['CARGO', 'Teleport to North Auto Depot'],
  ['TRACK', 'Teleport to Grand Prix Racetrack (Requires Lv 2)'],
  ['AIRPORT', 'Teleport to International Airport (Requires Lv 3)'],
  ['BAY', 'Teleport to South Marina Pier (Requires Lv 4)'],
  ['MOON', 'Toggle Low Gravity'],
  ['GIANT', 'Giant Car Mode'],
  ['TINY', 'Tiny Car Mode'],
  ['SNOW', 'Toggle Snowfall Weather'],
  ['RAIN', 'Toggle Rainstorm Weather'],
  ['FLIP', 'Flip Current Vehicle Upright'],
  ['CLEAR', 'Instant Clear Current Stage & Level Up']
];

const cheatRowsHtml = cheatList.map(([code, desc]) => `
  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 10px;border-radius:8px;background:${code === 'CLEAR' ? 'rgba(74,222,128,0.12)' : 'rgba(30,41,59,0.72)'};border:1px solid ${code === 'CLEAR' ? 'rgba(74,222,128,0.48)' : 'rgba(56,189,248,0.18)'};">
    <span style="padding:2px 8px;border-radius:6px;background:${code === 'CLEAR' ? 'rgba(74,222,128,0.18)' : 'rgba(0,240,255,0.14)'};border:1px solid ${code === 'CLEAR' ? '#4ade80' : 'rgba(0,240,255,0.45)'};color:${code === 'CLEAR' ? '#4ade80' : '#00f0ff'};font-weight:bold;white-space:nowrap;">${code}</span>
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
if (levelDock) {
  levelDock.addEventListener('click', () => (missionModal.style.display === 'block' ? closeModals() : openMissions()));
}

const toast = document.createElement('div');
toast.style.cssText = 'position:fixed;top:90px;left:50%;transform:translateX(-50%);padding:10px 22px;border-radius:999px;background:rgba(15,23,42,0.92);border:1px solid #38bdf8;color:#38bdf8;font:bold 14px monospace;opacity:0;transition:opacity 0.25s;pointer-events:none;z-index:1001;';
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

function isNearOrInZone(pos, zone, margin = 20) {
  if (!zone || !pos) return false;
  return (
    pos.x >= zone.minX - margin && pos.x <= zone.maxX + margin &&
    pos.z >= zone.minZ - margin && pos.z <= zone.maxZ + margin
  );
}

const gateBounceVel = new THREE.Vector3();
let gateBounceLockTimer = 0;
let lockCooldown = 0;

function triggerGateBounce(gateId, normalX, normalZ, veh, title, msg) {
  const impactSpd = veh ? Math.abs(veh.speed || 0) : 14;
  const pushPower = veh
    ? THREE.MathUtils.clamp(28 + impactSpd * 0.55, 30, 62)
    : 22;

  gateBounceVel.set(normalX * pushPower, 0, normalZ * pushPower);
  gateBounceLockTimer = veh ? 0.34 : 0.22;

  if (veh && typeof veh.speed === 'number') {
    veh.speed = 0;
  }

  const gate = lockedGates.find((g) => g.id === gateId);
  if (gate) gate.impactFlash = 1.0;

  if (lockCooldown <= 0) {
    showLockAlert(title, msg);
    audio.playHorn();
    lockCooldown = 1.4;
  }
}

function enforceLockedZoneAccess(pos, veh, dt) {
  if (veh && veh.isAircraft) return;

  if (gateBounceVel.lengthSq() > 0.04) {
    pos.x += gateBounceVel.x * dt;
    pos.z += gateBounceVel.z * dt;
    resolveBuildingCollision(pos, veh ? (veh.isTank ? 3.4 : 2.1) : 0.7, world.colliders);
    gateBounceVel.multiplyScalar(Math.pow(0.015, dt));
  } else {
    gateBounceVel.set(0, 0, 0);
  }

  if (playerLevel < 2 && pos.x < -451) {
    pos.x = -450.2;
    triggerGateBounce('track', 1, 0, veh, 'WEST RACETRACK LOCKED', 'REACH LEVEL 2 (COMPLETE MISSION 1) TO UNLOCK GRAND PRIX STADIUM');
  }
  if (playerLevel < 3 && pos.x > 451) {
    pos.x = 450.2;
    triggerGateBounce('airport', -1, 0, veh, 'AIRPORT LOCKED', 'REACH LEVEL 3 (COMPLETE MISSION 2) TO UNLOCK INTERNATIONAL AIRPORT');
  }
  if (playerLevel < 4 && pos.z > 457) {
    pos.z = 456.2;
    triggerGateBounce('bay', 0, -1, veh, 'SOUTH NEON BAY LOCKED', 'REACH LEVEL 4 (COMPLETE MISSION 3) TO UNLOCK NEON BAY & ISLANDS');
  }
}

function cheatClearCurrentStage() {
  if (deliveryMissionActive) {
    missionStatus.deliveryDone = true;
    addCash(6000);
    stopDeliveryMission('CHEAT: MISSION 1 CLEARED! +$6,000');
    checkLevelProgression();
    return;
  }
  if (raceMissionActive) {
    missionStatus.raceDone = true;
    addCash(5000);
    stopRaceMission('CHEAT: MISSION 2 CLEARED! +$5,000');
    checkLevelProgression();
    return;
  }
  if (planeMissionActive) {
    planeMissionActive = false;
    missionStatus.planeDone = true;
    world.setPlaneRingsVisible(false);
    if (world.setAirportTaxiTrail) world.setAirportTaxiTrail(false);
    missionHud.style.display = 'none';
    setDeliveryBanner(false);
    addCash(5000);
    showToast('CHEAT: MISSION 3 CLEARED! +$5,000');
    checkLevelProgression();
    return;
  }
  if (islandMissionActive) {
    missionStatus.islandDone = true;
    addCash(7500);
    stopIslandMission('CHEAT: MISSION 4 CLEARED! +$7,500');
    showLevelUpBanner('ALL MISSIONS CLEARED', 'NEON VICE 2099 100% COMPLETED!');
    updateLevelUI();
    return;
  }

  if (playerLevel === 1) {
    missionStatus.deliveryDone = true;
    addCash(6000);
    checkLevelProgression();
  } else if (playerLevel === 2) {
    missionStatus.raceDone = true;
    addCash(5000);
    checkLevelProgression();
  } else if (playerLevel === 3) {
    missionStatus.planeDone = true;
    addCash(5000);
    checkLevelProgression();
  } else if (playerLevel === 4 && !missionStatus.islandDone) {
    missionStatus.islandDone = true;
    addCash(7500);
    showLevelUpBanner('ALL MISSIONS CLEARED', 'NEON VICE 2099 100% COMPLETED!');
    updateLevelUI();
  } else {
    showToast('ALL STAGES ALREADY CLEARED!');
  }
}

function getLiveRaceRank() {
  if (!activeCar || !raceMissionActive) return 1;
  const cpCount = world.raceCheckpoints.length;
  const targetPos = world.raceCheckpoints[raceCP]?.pos || world.raceStartPos;
  const prevPos = raceCP === 0 ? world.raceStartPos : world.raceCheckpoints[raceCP - 1].pos;
  const segLen = Math.max(10, prevPos.distanceTo(targetPos));
  const segProg = THREE.MathUtils.clamp(1 - activeCar.root.position.distanceTo(targetPos) / segLen, 0, 0.98);
  const playerT = (raceCP + segProg) / cpCount;
  let ahead = 0;
  for (let i = 0; i < aiRacers.length; i++) {
    if (aiRacers[i].t > playerT) ahead++;
  }
  return ahead + 1;
}

function startRaceMission() {
  if (playerLevel < 2) {
    showLockAlert('MISSION 2 LOCKED', 'REACH LEVEL 2 (COMPLETE MISSION 1) TO UNLOCK GRAND PRIX');
    return;
  }
  if (!activeCar || activeCar.isAircraft || activeCar.isTank || activeCar.isWatercraft) {
    showToast('PICK A CAR FROM THE PADDOCK GARAGE [F] FIRST!');
    return;
  }
  stopDeliveryMission();
  stopIslandMission();
  trackedMission = 0;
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
    { name: 'Apex Viper GT', modelUrl: './models/car2.glb', modelRotationY: 0, modelSize: 6.4, paintHex: 0x00f0ff, lane: -12, speed: 78 },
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
  missionHud.textContent = `POS: 1/4 • CP: 0 / ${world.raceCheckpoints.length}`;
  updateLevelUI();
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
  updateLevelUI();
  if (msg) showToast(msg);
}

function startPlaneMission(bayIdx = null) {
  if (playerLevel < 3) {
    showLockAlert('MISSION 3 LOCKED', 'REACH LEVEL 3 (COMPLETE MISSION 2) TO UNLOCK AIRPORT SKY RINGS');
    return;
  }
  stopRaceMission();
  stopDeliveryMission();
  stopIslandMission();
  trackedMission = 0;
  planeMissionActive = true;
  ringsPassed = 0;
  world.resetPlaneRings();
  if (world.setAirportTaxiTrail) {
    world.setAirportTaxiTrail(true, bayIdx !== null && bayIdx !== undefined ? bayIdx : 3);
  }
  missionHud.style.display = 'block';
  missionHud.textContent = 'SKY RINGS: 0 / 10';
  updateLevelUI();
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
  trackedMission = 0;
  deliveredCars.clear();
  hqRelayCar = null;
  relayCarRing.visible = false;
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
  updateLevelUI();
  audio.playDoorChime();
  showToast('FOLLOW THE GREEN ROAD TRAIL TO EMERALD GRAND PARKING (LEVEL 1)!');
}

function stopDeliveryMission(msg) {
  deliveryMissionActive = false;
  deliveryStage = 0;
  deliveryPhase = 'drive';
  parkHoldTimer = 0;
  deliveredCars.clear();
  hqRelayCar = null;
  relayCarRing.visible = false;
  world.setDeliveryStageMarker(-1);
  setDeliveryBanner(false);
  if (!raceMissionActive && !planeMissionActive && !islandMissionActive) missionHud.style.display = 'none';
  updateLevelUI();
  if (msg) showToast(msg);
}

function startIslandMission() {
  if (playerLevel < 4) {
    showLockAlert('MISSION 4 LOCKED', 'REACH LEVEL 4 (COMPLETE MISSION 3) TO UNLOCK NEON BAY');
    return;
  }
  stopRaceMission();
  stopDeliveryMission();
  trackedMission = 0;
  islandMissionActive = true;
  islandStage = 0;
  islandHoldTimer = 0;
  south.setIslandTarget(0);
  missionHud.style.display = 'block';
  missionHud.textContent = `ISLAND 1/5: ${south.islands[0].name}`;
  updateLevelUI();
  audio.playDoorChime();
  showToast('MISSION 4 STARTED! STOP AT EACH ISLAND TO DROP PACKAGE!');
}

function stopIslandMission(msg) {
  islandMissionActive = false;
  islandStage = 0;
  islandHoldTimer = 0;
  south.setIslandTarget(-1);
  setDeliveryBanner(false);
  if (!raceMissionActive && !planeMissionActive && !deliveryMissionActive) missionHud.style.display = 'none';
  updateLevelUI();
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
        if (playerLevel < 4) {
          showLockAlert('SOUTH NEON BAY LOCKED', 'REACH LEVEL 4 (COMPLETE MISSION 3) TO UNLOCK MEGA SHIP');
        } else {
          const sx = pos.z > 480 ? pos.x + 18 : 0;
          const sz = pos.z > 480 ? pos.z : 620;
          fleet.push(new Watercraft(scene, { x: sx, z: sz, yaw: 0, type: 'ship' }));
          showToast('CHEAT: GIANT MEGA SHIP SPAWNED IN SOUTH OCEAN!');
        }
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
        fleet.push(new Aircraft(scene, { x: frontX, z: frontZ, yaw: camYaw, type: 'plane', name: 'Starter Prop Plane', modelUrl: './models/starterplane.glb', modelSize: 23.0, modelRotationY: Math.PI, exhaustSpread: 0.90, exhaustHeightRatio: 0.34, soundProfile: 'prop_plane', maxSpeed: 315, boostSpeed: 380 }));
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
        if (playerLevel < 2) {
          showLockAlert('WEST RACETRACK LOCKED', 'REACH LEVEL 2 (COMPLETE MISSION 1) TO UNLOCK GRAND PRIX STADIUM');
        } else {
          const gp = world.raceGaragePos || new THREE.Vector3(-516, 0.16, 78);
          pos.set(gp.x - 16, 0.09, gp.z);
          showToast('AT GRAND PRIX PADDOCK GARAGE! ENTER RACE CAR [F]');
        }
      } else if (cheatBuffer.endsWith('CARGO')) {
        pos.set(world.northStartPos.x, 0.09, world.northStartPos.z - 12);
        showToast('AT NORTH AUTO DEPOT! ENTER A CAR [F] OR PRESS [E] TO START');
      } else if (cheatBuffer.endsWith('BAY')) {
        if (playerLevel < 4) {
          showLockAlert('SOUTH NEON BAY LOCKED', 'REACH LEVEL 4 (COMPLETE MISSION 3) TO UNLOCK SOUTH NEON BAY');
        } else {
          pos.set(22, 0.25, 530);
          showToast("AT SOUTH PIER! BOARD ALMAN'S STREAMER [F] OR TYPE SHIP");
        }
      } else if (cheatBuffer.endsWith('GARAGE')) {
        openGarage();
      } else if (cheatBuffer.endsWith('AIRPORT')) {
        if (playerLevel < 3) {
          showLockAlert('AIRPORT LOCKED', 'REACH LEVEL 3 (COMPLETE MISSION 2) TO UNLOCK INTERNATIONAL AIRPORT');
        } else {
          pos.set(604, 0.09, -165);
          showToast('AT AIRPORT HANGARS! BOARD ANY PLANE [F]');
        }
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
        closeModals();
        cheatClearCurrentStage();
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

    if (!activeCar && south.isWaterAt(player.root.position.x, player.root.position.z)) {
      const dryPos = findNearestDryGroundPos(player.root.position);
      player.root.position.copy(dryPos);
      player.vy = 0;
      audio.playDoorChime();
      showToast('CLIMBED OUT OF WATER ONTO SOLID GROUND');
      return;
    }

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
      if (playerLevel < 2) {
        showLockAlert('MISSION 2 LOCKED', 'REACH LEVEL 2 (COMPLETE MISSION 1) TO UNLOCK GRAND PRIX');
      } else if (activeCar && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft) {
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
    if (!car.root.visible) continue;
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
      if (tc.isStolen || tc.isDestroyed || !tc.mesh.visible) continue;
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
  veh.root.visible = true;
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
    if (activeCar === hqRelayCar) {
      relayCarRing.visible = false;
      hqRelayCar = null;
    }
    const fromCargo = isInZone(activeCar.root.position, world.northCargoZone);
    world.setDeliveryStageMarker(deliveryStage, fromCargo);
    const stageName = world.deliveryStages[deliveryStage].name;
    showToast(`CAR ${deliveryStage + 1}/3 READY! FOLLOW THE GREEN ROAD TRAIL TO ${stageName}!`);
    return;
  }

  if (!autoTriggerMission) return;
  if (activeCar.isAircraft && activeCar.type === 'plane') {
    if (playerLevel >= 3) startPlaneMission(activeCar.hangarBayIndex);
  } else if (activeCar.isRaceStarter && !raceMissionActive) {
    if (playerLevel >= 2) showToast('PRESS [E] ANYWHERE IN THE RACETRACK TO START THE RACE!');
    else showLockAlert('MISSION 2 LOCKED', 'REACH LEVEL 2 (COMPLETE MISSION 1) TO START GRAND PRIX');
  } else if (activeCar.isDeliveryStarter && !deliveryMissionActive) {
    startDeliveryMission();
  } else if (activeCar.isWatercraft && !islandMissionActive) {
    if (playerLevel >= 4) startIslandMission();
    else showLockAlert('MISSION 4 LOCKED', 'REACH LEVEL 4 (COMPLETE MISSION 3) TO START ISLAND RUN');
  }
}

function toggleVehicle() {
  if (activeCar) {
    const tryPos = findNearestDryGroundPos(activeCar.root.position);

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
      updateLevelUI();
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

const minimapTrackPts = [];
if (world.raceTrackCurve) {
  for (let i = 0; i <= 48; i++) {
    const pt = world.raceTrackCurve.getPointAt((i % 48) / 48);
    minimapTrackPts.push({ x: pt.x, z: pt.z });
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

  if (minimapTrackPts.length > 0) {
    mctx.strokeStyle = 'rgba(255, 42, 133, 0.72)';
    mctx.lineWidth = 3.2;
    mctx.beginPath();
    for (let i = 0; i < minimapTrackPts.length; i++) {
      const px = (minimapTrackPts[i].x - focusPos.x) * scale;
      const pz = (minimapTrackPts[i].z - focusPos.z) * scale;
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

  if (deliveryMissionActive) {
    const wps = world.getDeliveryWaypoints();
    if (wps && wps.length >= 2) {
      mctx.strokeStyle = '#4ade80';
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
    { label: 'CRG', x: 0, z: -560, color: '#4ade80', reqLv: 1 },
    { label: 'TRK', x: -595, z: 160, color: '#f472b6', reqLv: 2 },
    { label: 'AIR', x: 750, z: 0, color: '#38bdf8', reqLv: 3 },
    { label: 'BAY', x: 0, z: 510, color: '#00f0ff', reqLv: 4 }
  ];
  mctx.font = 'bold 7.5px monospace';
  mctx.textAlign = 'center';
  for (const zm of cleanZones) {
    const locked = playerLevel < zm.reqLv;
    const [lx, lz] = projectRotated(zm.x, zm.z, r - 15);
    mctx.fillStyle = locked ? '#ef4444' : zm.color;
    mctx.beginPath(); mctx.arc(lx, lz, 3.2, 0, Math.PI * 2); mctx.fill();
    mctx.fillText(locked ? `${zm.label}[X]` : zm.label, lx, lz - 5);
  }

  const pulseR = 7 + Math.sin(nowSec * 6) * 3.0;

  if (trackedMission && missionWaypoints[trackedMission] && !deliveryMissionActive && !raceMissionActive && !planeMissionActive && !islandMissionActive) {
    const wp = missionWaypoints[trackedMission];
    const [wx, wz] = projectRotated(wp.x, wp.z, r - 14);
    mctx.save();
    mctx.setLineDash([4, 4]);
    mctx.strokeStyle = wp.color;
    mctx.lineWidth = 1.8;
    mctx.beginPath(); mctx.moveTo(0, 0); mctx.lineTo(wx, wz); mctx.stroke();
    mctx.restore();

    mctx.strokeStyle = wp.color;
    mctx.lineWidth = 2.2;
    mctx.beginPath(); mctx.arc(wx, wz, pulseR, 0, Math.PI * 2); mctx.stroke();

    mctx.fillStyle = wp.color;
    mctx.beginPath(); mctx.arc(wx, wz, 5, 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = '#ffffff'; mctx.lineWidth = 1.4; mctx.stroke();

    mctx.fillStyle = '#ffffff';
    mctx.font = 'bold 8px monospace';
    mctx.textAlign = 'center';
    mctx.fillText(wp.label, wx, wz - 8);
  }

  if (deliveryMissionActive) {
    const target = world.deliveryStages[deliveryStage]?.pos;
    if (target) {
      const [dx, dz] = projectRotated(target.x, target.z, r - 14);
      const col = '#4ade80';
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

  mctx.save();
  const playerHalo = 9.5 + Math.sin(nowSec * 5.0) * 2.0;
  mctx.strokeStyle = 'rgba(0, 240, 255, 0.48)';
  mctx.lineWidth = 1.5;
  mctx.beginPath();
  mctx.arc(0, 0, playerHalo, 0, Math.PI * 2);
  mctx.stroke();

  mctx.shadowColor = '#00f0ff';
  mctx.shadowBlur = 12;
  mctx.fillStyle = '#00f0ff';
  mctx.strokeStyle = '#ffffff';
  mctx.lineWidth = 1.6;
  mctx.beginPath();
  mctx.moveTo(0, -9);
  mctx.lineTo(6.8, 6.5);
  mctx.lineTo(0, 3.2);
  mctx.lineTo(-6.8, 6.5);
  mctx.closePath();
  mctx.fill();
  mctx.stroke();
  mctx.restore();

  mctx.restore();

  mctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
  mctx.lineWidth = 2.2;
  mctx.beginPath();
  mctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
  mctx.stroke();
}

function shouldUpdateVehicle(c) {
  if (c === activeCar || c.needsGroundSnap) return true;
  if (!c.root.visible) return false;
  if (c.isAircraft || c.isWatercraft) return true;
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
    if (c.isSpaceship) {
      c.root.rotation.x = 0;
      c.root.rotation.z = 0;
    } else {
      const fwdSlope = Math.cos(c.yaw) * info.slopeZ;
      const sideSlope = -Math.sin(c.yaw) * info.slopeZ;
      const targetPitch = -Math.atan(fwdSlope);
      const targetRoll = Math.atan(sideSlope);
      c.root.rotation.x = THREE.MathUtils.lerp(c.root.rotation.x, targetPitch, Math.min(1, dt * 11));
      c.root.rotation.z = THREE.MathUtils.lerp(c.root.rotation.z, targetRoll, Math.min(1, dt * 11));
    }
  } else if (c.root.position.y < surfY) {
    c.root.position.y = surfY;
    if (c.vy < 0) c.vy = 0;
  }
}

let frameCount = 0;
let lastTime = performance.now();
let fpsFrames = 0;
let fpsLastTime = performance.now();
let lastTrackedMission = 0;
let trackedBannerTimer = 0;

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
    if (lockCooldown > 0) lockCooldown -= dt;
    if (gateBounceLockTimer > 0) gateBounceLockTimer -= dt;
    mouseIdleTimer += dt;

    if (trackedMission !== lastTrackedMission) {
      lastTrackedMission = trackedMission;
      if (trackedMission > 0) trackedBannerTimer = 7.0;
    }
    if (trackedBannerTimer > 0) trackedBannerTimer -= dt;

    const basePulse = 0.18 + Math.sin(now * 0.006) * 0.08;
    for (let i = 0; i < lockedGates.length; i++) {
      const g = lockedGates[i];
      if (g.unlocked) continue;
      if (g.impactFlash && g.impactFlash > 0) {
        g.impactFlash = Math.max(0, g.impactFlash - dt * 3.0);
        g.fieldMat.opacity = basePulse + g.impactFlash * 0.52;
        g.fieldMat.color.setHex(g.impactFlash > 0.35 ? 0xff99bb : 0xef4444);
      } else {
        g.fieldMat.opacity = basePulse;
        g.fieldMat.color.setHex(0xef4444);
      }
    }

    if (relayCarRing.visible && hqRelayCar) {
      relayCarRing.position.set(hqRelayCar.root.position.x, 0.18, hqRelayCar.root.position.z);
      const s = 1.0 + Math.sin(now * 0.007) * 0.12;
      relayCarRing.scale.set(s, s, 1);
    }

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
      const carCullSq = IS_MOBILE ? 175 * 175 : 230 * 230;
      const airCullSq = IS_MOBILE ? 240 * 240 : 320 * 320;
      for (let i = 0; i < fleet.length; i++) {
        const c = fleet[i];
        if (c === activeCar) {
          c.root.visible = true;
        } else {
          const limitSq = (c.isAircraft || c.isWatercraft) ? airCullSq : carCullSq;
          c.root.visible = focusPos.distanceToSquared(c.root.position) < limitSq;
        }
        if (!c.root?.userData?._skipCustomPaint && c.customPaintHex !== undefined && !c._paintApplied) {
          if (applyCustomPaintToRoot(c.root, c.customPaintHex)) {
            c._paintApplied = true;
          }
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
            stopRaceMission('AI RIVAL FINISHED 1ST! FINISH 1ST TO LEVEL UP!');
            break;
          }
          const pt = world.raceTrackCurve.getPointAt(r.t);
          const tan = world.raceTrackCurve.getTangentAt(r.t).normalize();
          const right = new THREE.Vector3().crossVectors(tan, upVec).normalize();
          r.mesh.position.copy(pt).addScaledVector(right, r.lane);
          r.mesh.position.y = 0.09;
          r.mesh.rotation.y = Math.atan2(tan.x, tan.z);
        }
        if (raceMissionActive && frameCount % 10 === 0) {
          missionHud.textContent = `POS: ${getLiveRaceRank()}/4 • CP: ${raceCP} / ${world.raceCheckpoints.length}`;
        }
      }
    }

    if (activeCar) {
      const freezeInputs = (raceMissionActive && raceCountdown > 0) || gateBounceLockTimer > 0;
      const activeKeys = freezeInputs ? {} : keys;
      for (const c of fleet) {
        if (!shouldUpdateVehicle(c)) continue;
        const yBefore = c.root.position.y;
        c.update(dt, activeKeys, c === activeCar, world, fleet, audio);
        if (!c.isWatercraft) snapVehicleToSurface(c, yBefore, dt);
        if (c.isSpaceship) {
          c.root.rotation.x = 0;
          c.root.rotation.z = 0;
          for (let j = 0; j < c.root.children.length; j++) {
            c.root.children[j].rotation.x = 0;
            c.root.children[j].rotation.z = 0;
          }
        }
      }

      enforceLockedZoneAccess(activeCar.root.position, activeCar, dt);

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
            if (trackedBannerTimer <= 0) setDeliveryBanner(false);
          } else if (activeCar.root.position.y < 2.2) {
            if (!hasFlownPlaneOnce) {
              const onRwy = world.isOnRunway && world.isOnRunway(activeCar.root.position.x, activeCar.root.position.z);
              if (!onRwy) {
                setDeliveryBanner(true, `FOLLOW THE <span style="color:#facc15;">GLOWING RUNWAY TRAIL</span> TO TAKE OFF • OR HOLD <span style="color:#00f0ff;">[W + SPACE]</span> ANYWHERE`, '#facc15');
              } else {
                setDeliveryBanner(true, `ON RUNWAY 01! HOLD <span style="color:#4ade80;">[W]</span> (+ <span style="color:#00f0ff;">[SHIFT]</span> BOOST) & <span style="color:#00f0ff;">[SPACE]</span> TO LIFT OFF!`, '#4ade80');
              }
            } else if (trackedBannerTimer <= 0) {
              setDeliveryBanner(false);
            }
          } else {
            if (world.setAirportTaxiTrail) world.setAirportTaxiTrail(false);
            if (trackedBannerTimer <= 0) setDeliveryBanner(false);
          }
        }

        if (!raceMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && isInZone(activeCar.root.position, raceTrackZone)) {
          ui.prompt.innerHTML = 'VICE GRAND PRIX — Press <b>[E]</b> to Start Race';
          ui.prompt.classList.remove('hidden');
        } else if (!deliveryMissionActive && !activeCar.isAircraft && !activeCar.isTank && !activeCar.isWatercraft && isInZone(activeCar.root.position, world.northCargoZone)) {
          ui.prompt.innerHTML = 'NORTH AUTO DEPOT — Press <b>[E]</b> to Start Mission 1 (3-Car Delivery)';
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
              stopRaceMission('MISSION 2 COMPLETE! 1ST PLACE! +$5,000');
              checkLevelProgression();
            } else {
              const next = world.raceCheckpoints[raceCP];
              world.raceGate.position.copy(next.pos);
              world.raceGate.rotation.y = next.yaw;
              missionHud.textContent = `POS: ${getLiveRaceRank()}/4 • CP: ${raceCP} / ${world.raceCheckpoints.length}`;
              updateLevelUI();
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
              updateLevelUI();

              if (ringsPassed >= world.planeRings.length) {
                planeMissionActive = false;
                missionStatus.planeDone = true;
                addCash(5000);
                showToast('MISSION 3 COMPLETE! +$5,000 REWARD!');
                checkLevelProgression();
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
            const destName = deliveryStage === 1 ? 'GRAND HQ VIP BAY (LEVEL 1)' : 'MAGENTA VIP TOWER (LEVEL 3)';
            missionHud.textContent = `TAKE A CAR -> ${destName}`;
            const pickupHint = deliveryStage === 2
              ? `<span style="color:#38bdf8;">NEW SUPERCAR SPAWNED IN HQ COURTYARD!</span><br><span style="font-size:12px;color:#cbd5e1;">Enter the highlighted car [F] & follow the green trail to <b>${destName}</b></span>`
              : `<span style="color:#4ade80;">ENTER ANY PARKED CAR [F] FROM THIS GARAGE</span><br><span style="font-size:12px;color:#cbd5e1;">Follow the green trail to <b>${destName}</b></span>`;
            setDeliveryBanner(true, pickupHint, deliveryStage === 2 ? '#38bdf8' : '#4ade80');
          } else {
            const stageObj = world.deliveryStages[deliveryStage];
            const distToSlot = activeCar.root.position.distanceTo(stageObj.pos);
            const onRightFloor = Math.abs(activeCar.root.position.y - stageObj.pos.y) < 2.8;

            if (distToSlot < 9.0 && onRightFloor) {
              if (Math.abs(activeCar.speed) < 3.5) {
                parkHoldTimer += dt;
                const pct = Math.min(100, Math.round(parkHoldTimer * 100));
                missionHud.textContent = `PARKING CAR ${deliveryStage + 1}/3: ${pct}%`;
                setDeliveryBanner(true, `HOLD STILL — PARKING THE CAR... <span style="color:#4ade80;">${pct}%</span>`, '#4ade80');
                if (parkHoldTimer >= 1.0) {
                  parkHoldTimer = 0;
                  deliveredCars.add(activeCar);
                  deliveryStage++;
                  audio.playDoorChime();
                  toggleVehicle();
                  if (deliveryStage >= world.deliveryStages.length) {
                    missionStatus.deliveryDone = true;
                    addCash(6000);
                    stopDeliveryMission('MISSION 1 COMPLETE! ALL 3 CARS PARKED! +$6,000');
                    checkLevelProgression();
                  } else {
                    deliveryPhase = 'pickup';
                    world.setDeliveryStageMarker(deliveryStage, false);
                    updateLevelUI();

                    if (deliveryStage === 2) {
                      hqRelayCar = spawnCarByType('hyper', 56.5, 30, Math.PI, {
                        name: 'Cyber Volt X (HQ Relay)'
                      });
                      relayCarRing.position.set(56.5, 0.18, 30);
                      relayCarRing.visible = true;
                      showToast('CAR 2 PARKED IN HQ! NEW CAR SPAWNED IN COURTYARD — TAKE IT TO MAGENTA VIP TOWER!');
                    } else {
                      showToast('CAR 1 PARKED! ENTER A PARKED CAR [F] & FOLLOW TRAIL TO GRAND HQ VIP BAY!');
                    }
                  }
                }
              } else {
                parkHoldTimer = 0;
                missionHud.textContent = `STOP TO PARK CAR ${deliveryStage + 1}/3!`;
                setDeliveryBanner(true, '<span style="color:#4ade80;">STOP INSIDE THE GREEN BAY TO PARK THE CAR!</span>', '#4ade80');
              }
            } else {
              parkHoldTimer = 0;
              const floorHint = !onRightFloor ? ' (CLIMB WEST RAMP!)' : '';
              missionHud.textContent = `CAR ${deliveryStage + 1}/3 • ${stageObj.name}`;
              if (distToSlot < 64) {
                setDeliveryBanner(true, `DRIVE INTO GREEN HIGHLIGHTED BAY & <span style="color:#4ade80;">PARK THE CAR</span>${floorHint}`, '#4ade80');
              } else if (trackedBannerTimer <= 0) {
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

      const footKeys = gateBounceLockTimer > 0 ? {} : keys;
      player.update(dt, footKeys, camYaw, world, pSurfY);
      enforceLockedZoneAccess(player.root.position, null, dt);

      const nowInWaterXZ = south.isWaterAt(player.root.position.x, player.root.position.z);
      if (player.isJetpackAirborne) {
        ui.modeBadge.textContent = 'JETPACK';
      } else if (nowInWaterXZ && (keys.Space || player.root.position.y > -0.25)) {
        const dryPos = findNearestDryGroundPos(player.root.position);
        player.root.position.copy(dryPos);
        player.vy = 0;
        ui.modeBadge.textContent = 'ON FOOT';
      } else if (nowInWaterXZ && player.root.position.y <= 0.15) {
        player.root.position.y = -0.88;
        player.vy = 0;
        ui.modeBadge.textContent = 'IN WATER';
      } else if (!nowInWaterXZ && ui.modeBadge.textContent === 'IN WATER') {
        ui.modeBadge.textContent = 'ON FOOT';
      } else if (ui.modeBadge.textContent === 'JETPACK') {
        ui.modeBadge.textContent = 'ON FOOT';
      }

      for (const c of fleet) {
        if (!shouldUpdateVehicle(c)) continue;
        const yBefore = c.root.position.y;
        c.update(dt, keys, false, world, fleet, audio);
        if (!c.isWatercraft) snapVehicleToSurface(c, yBefore, dt);
        if (c.isSpaceship) {
          c.root.rotation.x = 0;
          c.root.rotation.z = 0;
          for (let j = 0; j < c.root.children.length; j++) {
            c.root.children[j].rotation.x = 0;
            c.root.children[j].rotation.z = 0;
          }
        }
      }
      audio.updateVehicleAudio(false, 0, false, 0);
      audio.updateFootsteps(dt, !nowInWaterXZ && !player.isJetpackAirborne && player.isMoving && player.root.position.y <= 6.5, player.isSprinting);

      if (deliveryMissionActive && deliveryPhase === 'pickup') {
        const destName = deliveryStage === 1 ? 'GRAND HQ VIP BAY (LEVEL 1)' : 'MAGENTA VIP TOWER (LEVEL 3)';
        missionHud.textContent = `TAKE A CAR -> ${destName}`;
        const pickupHint = deliveryStage === 2
          ? `<span style="color:#38bdf8;">NEW SUPERCAR SPAWNED IN HQ COURTYARD!</span><br><span style="font-size:12px;color:#cbd5e1;">Enter the highlighted car [F] & follow the green trail to <b>${destName}</b></span>`
          : `<span style="color:#4ade80;">ENTER ANY PARKED CAR [F] FROM THIS GARAGE</span><br><span style="font-size:12px;color:#cbd5e1;">Follow the green trail to <b>${destName}</b></span>`;
        setDeliveryBanner(true, pickupHint, deliveryStage === 2 ? '#38bdf8' : '#4ade80');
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

      if (nowInWaterXZ) {
        ui.prompt.innerHTML = 'IN WATER — Press <b>[SPACE]</b> or <b>[E]</b> to Climb onto Ground';
        ui.prompt.classList.remove('hidden');
      } else if (nearGarage) {
        ui.prompt.innerHTML = 'Press <b>[B]</b> to Open HQ Car Dealership';
        ui.prompt.classList.remove('hidden');
      } else if (nearHeliElev) {
        ui.prompt.innerHTML = `Press <b>[E]</b> for ${nearHeliElev.name} Elevator`;
        ui.prompt.classList.remove('hidden');
      } else if (inCargo && near) {
        ui.prompt.innerHTML = `Press <b>[F]</b> to Enter ${near.name} • Press <b>[E]</b> to Start Mission 1`;
        ui.prompt.classList.remove('hidden');
      } else if (inCargo) {
        ui.prompt.innerHTML = 'NORTH AUTO DEPOT — Press <b>[E]</b> to Start Mission 1 (3-Car Delivery)';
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
            `STOPPED AT <b>${targetIsl.name}</b> — DROPPING PACKAGE IN <span style="color:#4ade80;">${left.toFixed(1)}s</span>`,
            '#4ade80'
          );
          if (islandHoldTimer >= 5.0) {
            islandHoldTimer = 0;
            islandStage++;
            audio.playDoorChime();
            if (islandStage >= south.islands.length) {
              missionStatus.islandDone = true;
              addCash(7500);
              stopIslandMission('MISSION 4 COMPLETE! ALL 5 ISLAND PACKAGES DELIVERED! +$7,500');
              showLevelUpBanner('ALL MISSIONS CLEARED', 'NEON VICE 2099 100% COMPLETED!');
              updateLevelUI();
            } else {
              south.setIslandTarget(islandStage);
              missionHud.textContent = `ISLAND ${islandStage + 1}/5: ${south.islands[islandStage].name}`;
              updateLevelUI();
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
        } else if (trackedBannerTimer <= 0) {
          setDeliveryBanner(false);
        }
      }
    } else if (!deliveryMissionActive && !(activeCar && activeCar.isAircraft && activeCar.type === 'plane') && trackedBannerTimer <= 0) {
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
