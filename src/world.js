import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const worldGltfLoader = new GLTFLoader();
const worldDracoLoader = new DRACOLoader();
worldDracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
worldGltfLoader.setDRACOLoader(worldDracoLoader);

function createBoulevardTex(neon = false) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');

  g.fillStyle = neon ? '#060a14' : '#151922';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const shade = neon ? 14 + (i % 14) : 26 + (i % 18);
    g.fillStyle = `rgb(${shade},${shade + 3},${shade + 7})`;
    g.fillRect((i * 73) % 512, (i * 137) % 512, 2, 2);
  }

  g.fillStyle = neon ? '#00f0ff' : '#ffffff';
  g.fillRect(10, 0, 10, 512);
  g.fillRect(492, 0, 10, 512);

  g.fillStyle = neon ? '#e879f9' : '#fbbf24';
  g.fillRect(245, 0, 8, 512);
  g.fillRect(259, 0, 8, 512);

  g.fillStyle = neon ? '#38bdf8' : '#f8fafc';
  for (let y = 10; y < 512; y += 64) {
    g.fillRect(128, y, 8, 42);
    g.fillRect(376, y, 8, 42);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 36);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAvenueTex(neon = false) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');

  g.fillStyle = neon ? '#070c18' : '#1a202c';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const shade = neon ? 14 + (i % 12) : 30 + (i % 16);
    g.fillStyle = `rgb(${shade},${shade + 2},${shade + 6})`;
    g.fillRect((i * 53) % 256, (i * 97) % 256, 2, 2);
  }

  g.fillStyle = neon ? '#00f0ff' : '#f1f5f9';
  g.fillRect(8, 0, 7, 256);
  g.fillRect(241, 0, 7, 256);

  g.fillStyle = neon ? '#e879f9' : '#facc15';
  for (let y = 8; y < 256; y += 44) {
    g.fillRect(124, y, 8, 28);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 54);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSmallStreetTex(neon = false) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');

  g.fillStyle = neon ? '#0f172a' : '#2b3340';
  g.fillRect(0, 0, 128, 128);

  g.strokeStyle = neon ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.45)';
  g.lineWidth = 1.5;
  for (let y = 0; y < 128; y += 16) {
    g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke();
    const offset = (y / 16) % 2 === 0 ? 0 : 16;
    for (let x = offset; x < 128; x += 32) {
      g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke();
    }
  }

  g.fillStyle = neon ? '#00f0ff' : '#cbd5e1';
  g.fillRect(4, 0, 4, 128);
  g.fillRect(120, 0, 4, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCrosswalkTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 64);
  g.fillStyle = 'rgba(255, 255, 255, 0.92)';
  for (let x = 16; x < 240; x += 28) g.fillRect(x, 6, 15, 52);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createParkingFloorTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#1f2937';
  g.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 1200; i++) {
    const v = 28 + (i % 16);
    g.fillStyle = `rgb(${v},${v + 5},${v + 12})`;
    g.fillRect((i * 61) % 256, (i * 113) % 256, 2, 2);
  }
  g.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  g.lineWidth = 2;
  g.strokeRect(2, 2, 252, 252);
  g.beginPath();
  g.moveTo(128, 0); g.lineTo(128, 256);
  g.moveTo(0, 128); g.lineTo(256, 128);
  g.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createParkingSlotTex(borderColor = '#94a3b8', fillRgba = 'rgba(148, 163, 184, 0.14)') {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = fillRgba;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = borderColor;
  g.lineWidth = 10;
  g.strokeRect(5, 5, 118, 118);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRampArrowTex(arrowColor = '#00f0ff') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#1e293b';
  g.fillRect(0, 0, 256, 256);

  g.fillStyle = 'rgba(15, 23, 42, 0.45)';
  for (let y = 0; y < 256; y += 16) g.fillRect(0, y, 256, 5);

  g.fillStyle = arrowColor;
  g.fillRect(10, 0, 10, 256);
  g.fillRect(236, 0, 10, 256);

  g.strokeStyle = '#facc15';
  g.lineWidth = 18;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  [92, 200].forEach((cy) => {
    g.beginPath();
    g.moveTo(64, cy + 36);
    g.lineTo(128, cy - 26);
    g.lineTo(192, cy + 36);
    g.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHazardStripeTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#0f172a';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#facc15';
  for (let i = -128; i < 256; i += 32) {
    g.beginPath();
    g.moveTo(i, 0); g.lineTo(i + 16, 0);
    g.lineTo(i - 112, 128); g.lineTo(i - 128, 128);
    g.closePath();
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBarrierTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 32;
  const g = c.getContext('2d');
  for (let x = 0; x < 256; x += 32) {
    g.fillStyle = (x / 32) % 2 === 0 ? '#ef4444' : '#f8fafc';
    g.fillRect(x, 0, 32, 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGarageFacadeTex(accentHexStr) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#1e293b';
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#0f172a';
  for (let x = 8; x < 256; x += 24) g.fillRect(x, 12, 12, 104);
  g.fillStyle = accentHexStr;
  g.fillRect(0, 0, 256, 12);
  g.fillRect(0, 118, 256, 10);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBuildingTex(wall, win, lit, style = 0) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = wall; g.fillRect(0, 0, 256, 512);

  if (style === 1) {
    for (let y = 14; y < 500; y += 26) {
      g.fillStyle = Math.random() > 0.42 ? win : lit;
      g.fillRect(6, y, 244, 14);
    }
  } else if (style === 2) {
    for (let x = 12; x < 244; x += 38) {
      g.fillStyle = 'rgba(15, 23, 42, 0.55)';
      g.fillRect(x, 0, 24, 512);
      for (let y = 12; y < 500; y += 18) {
        g.fillStyle = Math.random() > 0.5 ? lit : win;
        g.fillRect(x + 4, y, 16, 10);
      }
    }
  } else {
    for (let y = 12; y < 500; y += 20) {
      for (let x = 8; x < 248; x += 32) {
        const r = Math.random();
        g.fillStyle = r > 0.58 ? lit : r > 0.25 ? win : '#0f172a';
        g.fillRect(x, y, 20, 10);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBillboardTex(title, subtitle, bg1, bg2, accent) {
  const c = document.createElement('canvas');
  c.width = 768; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 768, 256);
  grad.addColorStop(0, bg1); grad.addColorStop(1, bg2);
  g.fillStyle = grad; g.fillRect(0, 0, 768, 256);
  g.strokeStyle = accent; g.lineWidth = 10; g.strokeRect(10, 10, 748, 236);

  g.textAlign = 'center';
  let titleSize = 52;
  g.font = `bold ${titleSize}px sans-serif`;
  while (g.measureText(title).width > 690 && titleSize > 24) {
    titleSize -= 2;
    g.font = `bold ${titleSize}px sans-serif`;
  }
  g.fillStyle = '#ffffff';
  g.fillText(title, 384, 118);

  let subSize = 28;
  g.font = `bold ${subSize}px monospace`;
  while (g.measureText(subtitle).width > 690 && subSize > 16) {
    subSize -= 2;
    g.font = `bold ${subSize}px monospace`;
  }
  g.fillStyle = accent;
  g.fillText(subtitle, 384, 182);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Double-sided non-inverted signboard (reads forward from both front and back!)
function createDoubleSidedSign(w, h, title, subtitle, bg1, bg2, accent) {
  const grp = new THREE.Group();
  const tex = createBillboardTex(title, subtitle, bg1, bg2, accent);
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide });
  const backMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const backing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.24), backMat);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  front.position.z = 0.14;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  back.position.z = -0.14;
  back.rotation.y = Math.PI;
  grp.add(backing, front, back);
  return grp;
}

function createHelipadTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#0f172a';
  g.beginPath(); g.arc(128, 128, 124, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#ffbe0b'; g.lineWidth = 12;
  g.beginPath(); g.arc(128, 128, 112, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#00f0ff'; g.lineWidth = 5;
  g.beginPath(); g.arc(128, 128, 94, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#f8fafc';
  g.fillRect(82, 68, 22, 120);
  g.fillRect(152, 68, 22, 120);
  g.fillRect(82, 117, 92, 22);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTrailChevronTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(0, 240, 255, 0.9)';
  g.fillRect(8, 0, 8, 128);
  g.fillRect(112, 0, 8, 128);
  g.strokeStyle = '#fef08a';
  g.lineWidth = 14;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(30, 84);
  g.lineTo(64, 42);
  g.lineTo(98, 84);
  g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLightPoolTex() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.3)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function createSaturnTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const bands = ['#fde68a', '#f59e0b', '#fcd34d', '#d97706', '#fef3c7', '#b45309', '#fde047', '#ea580c'];
  for (let y = 0; y < 256; y += 8) {
    g.fillStyle = bands[(y / 8) % bands.length];
    g.fillRect(0, y, 256, 8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSaturnRingTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 32;
  const g = c.getContext('2d');
  for (let x = 0; x < 256; x++) {
    const t = x / 256;
    const gap = (t > 0.56 && t < 0.63) || (t > 0.82 && t < 0.86);
    const alpha = gap ? 0.08 : 0.45 + 0.45 * Math.sin(t * 48);
    g.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(2)})`;
    g.fillRect(x, 0, 1, 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAccretionDiskTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 32;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.98)');
  grad.addColorStop(0.22, 'rgba(253, 224, 71, 0.92)');
  grad.addColorStop(0.55, 'rgba(249, 115, 22, 0.72)');
  grad.addColorStop(0.85, 'rgba(225, 29, 72, 0.35)');
  grad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
  g.fillStyle = grad; g.fillRect(0, 0, 256, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarfield() {
  const count = 1200;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 1000 + Math.random() * 350;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(Math.random());
    pos[i * 3] = r * Math.sin(p) * Math.cos(t);
    pos[i * 3 + 1] = r * Math.cos(p) + 40;
    pos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xe0f2fe, size: 4.5, fog: false }));
}

function createWeatherSystem(count, color, size, spread, height) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 1] = Math.random() * height;
    pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.85 }));
  pts.visible = false;
  return { pts, spread, height };
}

function createCurvedRibbonGeo(curve, width, segments, yHeight = 0.08) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = (i % segments) / segments;
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();

    const leftPt = pt.clone().addScaledVector(right, -width / 2);
    const rightPt = pt.clone().addScaledVector(right, width / 2);

    positions.push(leftPt.x, yHeight, leftPt.z);
    positions.push(rightPt.x, yHeight, rightPt.z);

    const v = (i / segments) * 44;
    uvs.push(0, v, 1, v);

    if (i < segments) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const targetSlotMat = new THREE.MeshBasicMaterial({
  map: createParkingSlotTex('#22c55e', 'rgba(34, 197, 94, 0.36)'),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2
});
const cargoSlotMat = new THREE.MeshBasicMaterial({
  map: createParkingSlotTex('#fb923c', 'rgba(251, 146, 60, 0.14)'),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2
});
const hqSlotMat = new THREE.MeshBasicMaterial({
  map: createParkingSlotTex('#00f0ff', 'rgba(0, 240, 255, 0.18)'),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2
});

function createParkingSlotPad(colorHex, w = 12.4, d = 8.6, active = true) {
  const mat = colorHex === 0x00f0ff ? hqSlotMat : active ? targetSlotMat : cargoSlotMat;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

// Batches ALL parked garage cars, slots, pillars, hazard bases, LEDs & glow pools into 10 InstancedMeshes
// AND supports stealing any parked garage car with [F]!
function createGarageBatcher() {
  const parkedCars = [];
  const slotPads = [];
  const pillars = [];
  const hazards = [];
  const leds = [];
  const glowPools = [];

  let bodyInst = null;
  let canopyInst = null;
  let wingInst = null;
  let wheelInst = null;

  const parkedCarSpecs = [
    { name: 'Plasma Phantom GT', carType: 'car4' },
    { name: 'Quantum Hover RS',  carType: 'car5' },
    { name: 'Nova Hyperion X',   carType: 'car6' },
    { name: 'Cyber Hypercar',    carType: 'hyper' },
    { name: 'Aventador SVJ',     carType: 'lambo' },
    { name: 'Supercar #2',       carType: 'car2' }
  ];

  const zeroScaleMat = new THREE.Matrix4().makeScale(0, 0, 0);

  return {
    parkedCars,

    addParkedCar(x, y, z, rotY, colorHex, collider) {
      const idx = parkedCars.length;
      const spec = parkedCarSpecs[idx % parkedCarSpecs.length];
      parkedCars.push({
        x, y, z, rotY, colorHex, collider,
        name: spec.name,
        carType: spec.carType,
        idx,
        wheelBase: idx * 4,
        isStolen: false
      });
    },

    stealParkedCar(pc) {
      if (!pc || pc.isStolen) return;
      pc.isStolen = true;
      if (pc.collider) {
        pc.collider.minX = pc.collider.maxX = pc.collider.minZ = pc.collider.maxZ = 99999;
      }
      if (bodyInst) {
        bodyInst.setMatrixAt(pc.idx, zeroScaleMat);
        bodyInst.instanceMatrix.needsUpdate = true;
      }
      if (canopyInst) {
        canopyInst.setMatrixAt(pc.idx, zeroScaleMat);
        canopyInst.instanceMatrix.needsUpdate = true;
      }
      if (wingInst) {
        wingInst.setMatrixAt(pc.idx, zeroScaleMat);
        wingInst.instanceMatrix.needsUpdate = true;
      }
      if (wheelInst) {
        for (let k = 0; k < 4; k++) wheelInst.setMatrixAt(pc.wheelBase + k, zeroScaleMat);
        wheelInst.instanceMatrix.needsUpdate = true;
      }
    },

    addSlotPad: (x, y, z, w, d) => slotPads.push({ x, y, z, w, d }),
    addPillar: (x, h, z) => pillars.push({ x, h, z }),
    addHazard: (x, z) => hazards.push({ x, z }),
    addLed: (x, y, z) => leds.push({ x, y, z }),
    addGlowPool: (x, y, z) => glowPools.push({ x, y, z }),

    flush(scene, sharedMats) {
      const dummy = new THREE.Object3D();
      const tmpColor = new THREE.Color();

      if (parkedCars.length > 0) {
        const sc = 1.28;
        const bodyGeo = new THREE.BoxGeometry(2.2 * sc, 0.52 * sc, 4.8 * sc);
        const canopyGeo = new THREE.BoxGeometry(1.55 * sc, 0.42 * sc, 2.0 * sc);
        const wingGeo = new THREE.BoxGeometry(2.28 * sc, 0.09 * sc, 0.44 * sc);
        const wheelGeo = new THREE.CylinderGeometry(0.38 * sc, 0.38 * sc, 0.32 * sc, 8);
        wheelGeo.rotateZ(Math.PI / 2);

        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.72 });
        const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.9 });
        const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45, metalness: 0.5 });
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.8 });

        bodyInst = new THREE.InstancedMesh(bodyGeo, bodyMat, parkedCars.length);
        canopyInst = new THREE.InstancedMesh(canopyGeo, glassMat, parkedCars.length);
        wingInst = new THREE.InstancedMesh(wingGeo, carbonMat, parkedCars.length);
        wheelInst = new THREE.InstancedMesh(wheelGeo, wheelMat, parkedCars.length * 4);

        const wheelOffsets = [
          [-1.08 * sc, 0.38 * sc,  1.5 * sc],
          [ 1.08 * sc, 0.38 * sc,  1.5 * sc],
          [-1.10 * sc, 0.38 * sc, -1.45 * sc],
          [ 1.10 * sc, 0.38 * sc, -1.45 * sc]
        ];

        let wi = 0;
        parkedCars.forEach((c, i) => {
          const sin = Math.sin(c.rotY);
          const cos = Math.cos(c.rotY);

          dummy.scale.set(1, 1, 1);
          dummy.rotation.set(0, c.rotY, 0);

          dummy.position.set(c.x, c.y + 0.56 * sc, c.z);
          dummy.updateMatrix();
          bodyInst.setMatrixAt(i, dummy.matrix);
          bodyInst.setColorAt(i, tmpColor.setHex(c.colorHex));

          dummy.position.set(c.x, c.y + 0.98 * sc, c.z);
          dummy.updateMatrix();
          canopyInst.setMatrixAt(i, dummy.matrix);

          const wzWing = -2.18 * sc;
          dummy.position.set(c.x + wzWing * sin, c.y + 1.15 * sc, c.z + wzWing * cos);
          dummy.updateMatrix();
          wingInst.setMatrixAt(i, dummy.matrix);

          for (const [lx, ly, lz] of wheelOffsets) {
            dummy.position.set(c.x + lx * cos + lz * sin, c.y + ly, c.z - lx * sin + lz * cos);
            dummy.updateMatrix();
            wheelInst.setMatrixAt(wi++, dummy.matrix);
          }
        });

        bodyInst.instanceColor.needsUpdate = true;
        [bodyInst, canopyInst, wingInst, wheelInst].forEach((inst) => {
          inst.instanceMatrix.needsUpdate = true;
          scene.add(inst);
        });
      }

      if (slotPads.length > 0) {
        const padGeo = new THREE.PlaneGeometry(1, 1);
        padGeo.rotateX(-Math.PI / 2);
        const padMat = new THREE.MeshBasicMaterial({
          map: createParkingSlotTex('#94a3b8', 'rgba(148, 163, 184, 0.12)'),
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2
        });
        const padInst = new THREE.InstancedMesh(padGeo, padMat, slotPads.length);
        slotPads.forEach((p, i) => {
          dummy.position.set(p.x, p.y, p.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(p.w, 1, p.d);
          dummy.updateMatrix();
          padInst.setMatrixAt(i, dummy.matrix);
        });
        padInst.instanceMatrix.needsUpdate = true;
        scene.add(padInst);
      }

      if (pillars.length > 0) {
        const pilInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.7, 1, 1.7), sharedMats.pillarMat, pillars.length);
        pillars.forEach((p, i) => {
          dummy.position.set(p.x, p.h / 2, p.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, p.h, 1);
          dummy.updateMatrix();
          pilInst.setMatrixAt(i, dummy.matrix);
        });
        pilInst.instanceMatrix.needsUpdate = true;
        scene.add(pilInst);
      }
      if (hazards.length > 0) {
        const hazInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.9, 2.4, 1.9), sharedMats.hazardMat, hazards.length);
        hazards.forEach((h, i) => {
          dummy.position.set(h.x, 1.2, h.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          hazInst.setMatrixAt(i, dummy.matrix);
        });
        hazInst.instanceMatrix.needsUpdate = true;
        scene.add(hazInst);
      }

      if (leds.length > 0) {
        const housingInst = new THREE.InstancedMesh(new THREE.BoxGeometry(2.4, 0.35, 11), sharedMats.ledHousingMat, leds.length);
        const barInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.8, 0.16, 10.4), sharedMats.ledStripMat, leds.length);
        leds.forEach((l, i) => {
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.position.set(l.x, l.y - 0.85, l.z);
          dummy.updateMatrix();
          housingInst.setMatrixAt(i, dummy.matrix);
          dummy.position.set(l.x, l.y - 1.05, l.z);
          dummy.updateMatrix();
          barInst.setMatrixAt(i, dummy.matrix);
        });
        housingInst.instanceMatrix.needsUpdate = true;
        barInst.instanceMatrix.needsUpdate = true;
        scene.add(housingInst, barInst);
      }

      if (glowPools.length > 0) {
        const poolGeo = new THREE.PlaneGeometry(22, 22);
        poolGeo.rotateX(-Math.PI / 2);
        const poolInst = new THREE.InstancedMesh(poolGeo, sharedMats.glowPoolMat, glowPools.length);
        glowPools.forEach((g, i) => {
          dummy.position.set(g.x, g.y, g.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          poolInst.setMatrixAt(i, dummy.matrix);
        });
        poolInst.instanceMatrix.needsUpdate = true;
        scene.add(poolInst);
      }
    }
  };
}

function buildMultiFloorParkingComplex(scene, colliders, mapStructures, surfaceZones, parkingZones, garageGates, cfg, sharedMats, batcher) {
  const {
    cx, cz, floors, targetFloor,
    accentHexStr, trimColor, mapColor, mapLabel,
    openSide,
    bannerTitle, bannerSub
  } = cfg;

  const W = 84;
  const D = 84;
  const FLOOR_H = 12.5;
  const wallThick = 1.6;
  const halfW = W / 2;
  const halfD = D / 2;

  // Clean inset dimensions so corner walls, floor slabs & trims NEVER overlap or Z-fight!
  const innerSpanW = W - wallThick * 2 - 0.08;
  const innerTrimW = W - 0.48;

  const { deckMat, hazardMat, barrierMat } = sharedMats;
  const facadeMat = new THREE.MeshStandardMaterial({ map: createGarageFacadeTex(accentHexStr), roughness: 0.4, metalness: 0.45 });
  const trimMat = new THREE.MeshBasicMaterial({ color: trimColor });
  const rampArrowTex = createRampArrowTex(accentHexStr);
  const rampMat = new THREE.MeshStandardMaterial({ map: rampArrowTex, roughness: 0.48, metalness: 0.25 });

  const supercarColors = [0xef4444, 0x06b6d4, 0xf59e0b, 0xa855f7, 0xf8fafc, 0x22c55e, 0xec4899, 0x3b82f6];

  parkingZones.push({
    minX: cx - halfW - 3, maxX: cx + halfW + 3,
    minZ: cz - halfD - 3, maxZ: cz + halfD + 3,
    floors, floorH: FLOOR_H
  });

  const groundSlab = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.2, D - 0.2), deckMat);
  groundSlab.rotation.x = -Math.PI / 2;
  groundSlab.position.set(cx, 0.13, cz);
  groundSlab.receiveShadow = true;
  scene.add(groundSlab);

  const totalH = floors * FLOOR_H;

  colliders.push({ shape: 'box', minX: cx - halfW, maxX: cx - halfW + wallThick, minZ: cz - halfD, maxZ: cz + halfD, minY: 0, maxY: totalH + 3 });
  colliders.push({ shape: 'box', minX: cx + halfW - wallThick, maxX: cx + halfW, minZ: cz - halfD, maxZ: cz + halfD, minY: 0, maxY: totalH + 3 });
  if (openSide !== 'north') {
    colliders.push({ shape: 'box', minX: cx - halfW, maxX: cx + halfW, minZ: cz - halfD, maxZ: cz - halfD + wallThick, minY: 0, maxY: totalH + 3 });
  }
  if (openSide !== 'south') {
    colliders.push({ shape: 'box', minX: cx - halfW, maxX: cx + halfW, minZ: cz + halfD - wallThick, maxZ: cz + halfD, minY: 0, maxY: totalH + 3 });
  }

  // Front ground walls cleanly inset from the East corner wall (zero corner overlap!)
  const openZ = openSide === 'north' ? cz - halfD + wallThick / 2 : cz + halfD - wallThick / 2;
  const frontSegments = [
    { minX: cx - 23, maxX: cx + 7 },
    { minX: cx + 27, maxX: cx + halfW - wallThick - 0.06 }
  ];
  frontSegments.forEach((seg) => {
    const segW = seg.maxX - seg.minX;
    const segCX = (seg.minX + seg.maxX) / 2;
    const fWall = new THREE.Mesh(new THREE.BoxGeometry(segW, 2.6, wallThick), facadeMat);
    fWall.position.set(segCX, 1.3, openZ);
    const fTrim = new THREE.Mesh(new THREE.BoxGeometry(segW - 0.08, 0.38, 0.4), trimMat);
    fTrim.position.set(segCX, 2.8, openSide === 'north' ? cz - halfD : cz + halfD);
    scene.add(fWall, fTrim);
    colliders.push({
      shape: 'box',
      minX: seg.minX, maxX: seg.maxX,
      minZ: openZ - wallThick / 2, maxZ: openZ + wallThick / 2,
      minY: 0, maxY: 4.5
    });
  });

  const ramp1X = cx - 32;
  const ramp2X = cx - 16;
  const rampW = 13.0;
  const ramp1ZStart = openSide === 'south' ? cz + 22 : cz - 22;
  const ramp1ZEnd   = openSide === 'south' ? cz - 22 : cz + 22;
  const ramp2ZStart = ramp1ZEnd;
  const ramp2ZEnd   = ramp1ZStart;
  const rampRun = 44;

  // Interior structural pillars inset clear of perimeter walls (zero corner Z-fighting!)
  const colPositions = [];
  for (let i = -36; i <= 36; i += 18) {
    colPositions.push([cx - halfW + wallThick + 1.15, cz + i]);
    colPositions.push([cx + halfW - wallThick - 1.15, cz + i]);
  }
  [-20, 0, 20].forEach((ix) => {
    if (openSide !== 'north') colPositions.push([cx + ix, cz - halfD + wallThick + 1.15]);
    if (openSide !== 'south') colPositions.push([cx + ix, cz + halfD - wallThick - 1.15]);
  });

  colPositions.forEach(([px, pz]) => {
    batcher.addPillar(px, totalH, pz);
    batcher.addHazard(px, pz);
  });

  for (let f = 0; f < floors; f++) {
    const y = f * FLOOR_H;
    const paraH = 2.6;
    const paraY = y + paraH / 2;

    const wPara = new THREE.Mesh(new THREE.BoxGeometry(wallThick, paraH, D), facadeMat);
    wPara.position.set(cx - halfW + wallThick / 2, paraY, cz);
    const ePara = new THREE.Mesh(new THREE.BoxGeometry(wallThick, paraH, D), facadeMat);
    ePara.position.set(cx + halfW - wallThick / 2, paraY, cz);
    scene.add(wPara, ePara);

    if (openSide !== 'north' || f > 0) {
      const nPara = new THREE.Mesh(new THREE.BoxGeometry(innerSpanW, paraH, wallThick), facadeMat);
      nPara.position.set(cx, paraY, cz - halfD + wallThick / 2);
      scene.add(nPara);
      if (openSide === 'north' && f > 0) {
        colliders.push({
          shape: 'box',
          minX: cx - halfW, maxX: cx + halfW,
          minZ: cz - halfD, maxZ: cz - halfD + wallThick,
          minY: y - 0.5, maxY: y + 4.5
        });
      }
    }
    if (openSide !== 'south' || f > 0) {
      const sPara = new THREE.Mesh(new THREE.BoxGeometry(innerSpanW, paraH, wallThick), facadeMat);
      sPara.position.set(cx, paraY, cz + halfD - wallThick / 2);
      scene.add(sPara);
      if (openSide === 'south' && f > 0) {
        colliders.push({
          shape: 'box',
          minX: cx - halfW, maxX: cx + halfW,
          minZ: cz + halfD - wallThick, maxZ: cz + halfD,
          minY: y - 0.5, maxY: y + 4.5
        });
      }
    }

    const trimY = y + paraH + 0.2;
    const wTrim = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.38, D + 0.4), trimMat);
    wTrim.position.set(cx - halfW, trimY, cz);
    const eTrim = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.38, D + 0.4), trimMat);
    eTrim.position.set(cx + halfW, trimY, cz);
    scene.add(wTrim, eTrim);

    if (openSide !== 'north' || f > 0) {
      const nTrim = new THREE.Mesh(new THREE.BoxGeometry(innerTrimW, 0.38, 0.4), trimMat);
      nTrim.position.set(cx, trimY, cz - halfD);
      scene.add(nTrim);
    }
    if (openSide !== 'south' || f > 0) {
      const sTrim = new THREE.Mesh(new THREE.BoxGeometry(innerTrimW, 0.38, 0.4), trimMat);
      sTrim.position.set(cx, trimY, cz + halfD);
      scene.add(sTrim);
    }

    [-24, 0, 24].forEach((lz) => batcher.addGlowPool(cx + 17, y + 0.16, cz + lz));

    if (f > 0) {
      // Floor decks cleanly inset inside outer walls so slab edges never glitch through the facade
      const eastSlab = new THREE.Mesh(new THREE.BoxGeometry(48.2, 0.7, D - wallThick * 2 - 0.12), deckMat);
      eastSlab.position.set(cx + 16.2, y - 0.35, cz);
      scene.add(eastSlab);
      surfaceZones.push({ type: 'deck', minX: cx - 8.5, maxX: cx + halfW, minZ: cz - halfD, maxZ: cz + halfD, y });

      const northLanding = new THREE.Mesh(new THREE.BoxGeometry(32.2, 0.7, 18.2), deckMat);
      northLanding.position.set(cx - 24.1, y - 0.35, cz - 31.1);
      scene.add(northLanding);
      surfaceZones.push({ type: 'deck', minX: cx - halfW, maxX: cx - 7.5, minZ: cz - halfD, maxZ: cz - 21.5, y });

      const southLanding = new THREE.Mesh(new THREE.BoxGeometry(32.2, 0.7, 18.2), deckMat);
      southLanding.position.set(cx - 24.1, y - 0.35, cz + 31.1);
      scene.add(southLanding);
      surfaceZones.push({ type: 'deck', minX: cx - halfW, maxX: cx - 7.5, minZ: cz + 21.5, maxZ: cz + halfD, y });

      [-26, -8, 10, 28].forEach((lz) => {
        batcher.addLed(cx + 6, y, cz + lz);
        batcher.addLed(cx + 26, y, cz + lz);
      });
    }
  }

  const guideMat = new THREE.MeshBasicMaterial({ color: trimColor, side: THREE.DoubleSide });
  if (floors >= 2) {
    const entryTurnZ = openSide === 'south' ? cz + 32 : cz - 32;
    const stripW = Math.abs((cx + 17) - ramp1X);
    const guide1 = new THREE.Mesh(new THREE.PlaneGeometry(stripW, 1.4), guideMat);
    guide1.rotation.x = -Math.PI / 2;
    guide1.position.set((cx + 17 + ramp1X) / 2, 0.18, entryTurnZ);
    scene.add(guide1);

    const ramp1Sign = createDoubleSidedSign(13, 3.0, 'UP TO LEVEL 2 ▲', 'WIDE DRIVE-UP RAMP', '#090d16', '#1e293b', '#facc15');
    ramp1Sign.position.set(ramp1X, 6.2, ramp1ZStart + (openSide === 'south' ? 3.5 : -3.5));
    scene.add(ramp1Sign);
  }
  if (floors >= 3) {
    const turn2Z = openSide === 'south' ? cz - 32 : cz + 32;
    const guide2 = new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(ramp2X - ramp1X) + 4, 1.4), guideMat);
    guide2.rotation.x = -Math.PI / 2;
    guide2.position.set((ramp1X + ramp2X) / 2, FLOOR_H + 0.14, turn2Z);
    scene.add(guide2);

    const ramp2Sign = createDoubleSidedSign(13, 3.0, 'UP TO LEVEL 3 ▲', 'ROOFTOP VIP DECK', '#090d16', '#3b0764', '#e879f9');
    ramp2Sign.position.set(ramp2X, FLOOR_H + 6.2, ramp2ZStart + (openSide === 'south' ? -3.5 : 3.5));
    scene.add(ramp2Sign);
  }

  function addGarageRamp(rx, zStart, zEnd, y0, y1) {
    const rise = y1 - y0;
    const slopeLen = Math.hypot(rampRun, rise);
    const dirSign = zEnd < zStart ? 1 : -1;
    const angle = Math.atan2(rise, rampRun) * dirSign;

    const rampMesh = new THREE.Mesh(new THREE.BoxGeometry(rampW, 0.55, slopeLen), rampMat);
    rampMesh.position.set(rx, (y0 + y1) / 2 - 0.25, (zStart + zEnd) / 2);
    rampMesh.rotation.x = angle;
    scene.add(rampMesh);

    [-rampW / 2 + 0.35, rampW / 2 - 0.35].forEach((ox) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.9, slopeLen), trimMat);
      rail.position.set(rx + ox, (y0 + y1) / 2 + 0.35, (zStart + zEnd) / 2);
      rail.rotation.x = angle;
      scene.add(rail);
    });

    surfaceZones.push({
      type: 'ramp_z',
      minX: rx - rampW / 2 - 0.9, maxX: rx + rampW / 2 + 0.9,
      zStart, zEnd, yStart: y0, yEnd: y1
    });
  }

  if (floors >= 2) addGarageRamp(ramp1X, ramp1ZStart, ramp1ZEnd, 0, FLOOR_H);
  if (floors >= 3) addGarageRamp(ramp2X, ramp2ZStart, ramp2ZEnd, FLOOR_H, FLOOR_H * 2);

  // Automated red-and-white entry boom barriers placed cleanly across BOTH incoming driveway mouths!
  const gateZ = openSide === 'south' ? cz + halfD - 0.8 : cz - halfD + 0.8;
  function addEntryBarrier(postX, armLen, openDir, trigX) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 1.1), hazardMat);
    post.position.set(postX, 1.1, gateZ);
    const statusMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), statusMat);
    light.position.set(postX, 2.5, gateZ);
    scene.add(post, light);

    const armPivot = new THREE.Group();
    armPivot.position.set(postX, 1.75, gateZ);
    const gateArm = new THREE.Mesh(new THREE.BoxGeometry(armLen, 0.28, 0.22), barrierMat);
    gateArm.position.x = (armLen / 2) * openDir;
    armPivot.add(gateArm);
    scene.add(armPivot);

    garageGates.push({
      triggerPos: new THREE.Vector3(trigX, 0, gateZ),
      armPivot,
      statusMat,
      openDir,
      angle: 0
    });
  }

  // Gate 1: Main Aisle Entrance (cx + 7.6 -> cx + 25.4)
  addEntryBarrier(cx + 7.6, 17.8, 1, cx + 17);
  // Gate 2: West Ramp Entrance (cx - 23.6 -> cx - 39.4)
  addEntryBarrier(cx - 23.6, 15.8, -1, cx - 32);

  const floorLabel = targetFloor === 1 ? 'LEVEL 1' : targetFloor === 2 ? 'LEVEL 2 (UP RAMP)' : 'LEVEL 3 ROOFTOP';
  const sign = createDoubleSidedSign(38, 6.8, bannerTitle, `${floorLabel} • ${bannerSub}`, '#090e1c', '#1e293b', '#ffbe0b');
  if (openSide === 'south') {
    sign.position.set(cx + 6, FLOOR_H + 3.6, cz + halfD + 0.6);
  } else {
    sign.position.set(cx + 6, FLOOR_H + 3.6, cz - halfD - 0.6);
  }
  scene.add(sign);

  const eastZSlots = [-30, -18, -6, 6, 18, 30];
  const westZSlots = [-24, -12, 0, 12, 24];
  let slotPos = new THREE.Vector3(cx + 32, (targetFloor - 1) * FLOOR_H, cz);

  for (let f = 0; f < floors; f++) {
    const floorNum = f + 1;
    const y = f * FLOOR_H;

    eastZSlots.forEach((oz, idx) => {
      const sx = cx + 32;
      const sz = cz + oz;
      const isTarget = floorNum === targetFloor && idx === 2;

      if (isTarget) {
        const pad = createParkingSlotPad(0x22c55e, 12.6, 8.8, true);
        pad.position.set(sx, y + 0.17, sz);
        scene.add(pad);
        slotPos.set(sx, y, sz);
      } else {
        batcher.addSlotPad(sx, y + 0.17, sz, 12.6, 8.8);
        const bc = supercarColors[(f * 5 + idx) % supercarColors.length];
        const carCol = {
          shape: 'box',
          minX: sx - 3.2, maxX: sx + 3.2,
          minZ: sz - 1.7, maxZ: sz + 1.7,
          minY: y - 0.5, maxY: y + 4.0
        };
        colliders.push(carCol);
        batcher.addParkedCar(sx, y + 0.12, sz, -Math.PI / 2, bc, carCol);
      }
    });

    westZSlots.forEach((oz, idx) => {
      const sx = cx + 2;
      const sz = cz + oz;
      batcher.addSlotPad(sx, y + 0.17, sz, 11.6, 8.2);
      const bc = supercarColors[(f * 3 + idx + 4) % supercarColors.length];
      const carCol = {
        shape: 'box',
        minX: sx - 3.2, maxX: sx + 3.2,
        minZ: sz - 1.7, maxZ: sz + 1.7,
        minY: y - 0.5, maxY: y + 4.0
      };
      colliders.push(carCol);
      batcher.addParkedCar(sx, y + 0.12, sz, Math.PI / 2, bc, carCol);
    });

    const flSign = createDoubleSidedSign(
      20, 4.2,
      `LEVEL ${floorNum}`,
      floorNum === targetFloor ? 'TARGET GREEN BAY ON EAST ROW' : 'FOLLOW GLOWING PATH TO WEST RAMP ->',
      '#090d16', '#1e293b',
      floorNum === targetFloor ? '#22c55e' : '#38bdf8'
    );
    flSign.position.set(cx + 17, y + 8.6, openSide === 'north' ? cz + halfD - 2.6 : cz - halfD + 2.6);
    scene.add(flSign);
  }

  mapStructures.push({
    minX: cx - halfW, maxX: cx + halfW,
    minZ: cz - halfD, maxZ: cz + halfD,
    color: mapColor, label: mapLabel
  });

  return {
    slotPos,
    aisleX: cx + 17,
    ramp1X, ramp1ZStart, ramp1ZEnd,
    ramp2X, ramp2ZStart, ramp2ZEnd,
    floorH: FLOOR_H
  };
}
export function buildCityWorld(scene, renderer, opts = {}) {
  const isMobile = !!opts.isMobile;
  const colliders = [];
  const mapStructures = [];
  const surfaceZones = [];
  const parkingZones = [];
  const garageGates = [];
  const rooftopHelipads = [];
  const buildings = [];
  const trafficCars = [];
  const boostPads = [];

  const BLOCK_STEP = 54;
  const BOULEVARD_WIDTH = 24;
  const AVENUE_WIDTH = 15;
  const ALLEY_WIDTH = 8.5;
  const GRID_EXTENT = 8;
  const CITY_HALF = GRID_EXTENT * BLOCK_STEP;

  const isBoulevardIndex = (i) => i === 0 || Math.abs(i) === 4 || Math.abs(i) === 8;

  function freezeStatic(obj) {
    obj.updateMatrix();
    obj.matrixAutoUpdate = false;
    return obj;
  }

  // --- PLAYER-CENTERED SKY RIG ---
  const skyRig = new THREE.Group();
  scene.add(skyRig);

  const sky = new Sky();
  sky.scale.setScalar(2200);
  skyRig.add(sky);

  const stars = createStarfield();
  skyRig.add(stars);

  const celestialMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  const celestialOrb = new THREE.Mesh(new THREE.SphereGeometry(55, 16, 16), celestialMat);
  skyRig.add(celestialOrb);

  // --- 3D SATURN WITH RINGS ---
  const saturnGroup = new THREE.Group();
  saturnGroup.position.set(-640, 560, -960);
  saturnGroup.rotation.set(0.32, 0.25, -0.36);

  const saturnPlanet = new THREE.Mesh(
    new THREE.SphereGeometry(155, 22, 16),
    new THREE.MeshBasicMaterial({ map: createSaturnTex(), fog: false })
  );
  saturnGroup.add(saturnPlanet);

  const saturnRingGeo = new THREE.RingGeometry(195, 345, 44);
  const ringPos = saturnRingGeo.attributes.position;
  const ringUv = saturnRingGeo.attributes.uv;
  for (let i = 0; i < ringPos.count; i++) {
    const r = Math.hypot(ringPos.getX(i), ringPos.getY(i));
    ringUv.setXY(i, (r - 195) / (345 - 195), 0.5);
  }
  const saturnRings = new THREE.Mesh(
    saturnRingGeo,
    new THREE.MeshBasicMaterial({ map: createSaturnRingTex(), side: THREE.DoubleSide, transparent: true, fog: false })
  );
  saturnRings.rotation.x = Math.PI / 2.25;
  saturnGroup.add(saturnRings);

  const titanMoon = new THREE.Mesh(
    new THREE.SphereGeometry(22, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, fog: false })
  );
  titanMoon.position.set(390, 45, -80);
  saturnGroup.add(titanMoon);

  saturnGroup.visible = false;
  skyRig.add(saturnGroup);

  // --- 3D GARGANTUA BLACK HOLE ---
  const blackHoleGroup = new THREE.Group();
  blackHoleGroup.position.set(620, 540, -940);
  blackHoleGroup.rotation.set(0.24, -0.3, 0.28);

  const eventHorizon = new THREE.Mesh(
    new THREE.SphereGeometry(120, 22, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, fog: false })
  );
  blackHoleGroup.add(eventHorizon);

  const photonRing = new THREE.Mesh(
    new THREE.TorusGeometry(125, 4.5, 10, 44),
    new THREE.MeshBasicMaterial({ color: 0xfef9c3, fog: false })
  );
  blackHoleGroup.add(photonRing);

  const lensingHalo = new THREE.Mesh(
    new THREE.TorusGeometry(152, 7.5, 10, 44),
    new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.75, fog: false })
  );
  lensingHalo.rotation.x = 0.18;
  blackHoleGroup.add(lensingHalo);

  const diskGeo = new THREE.RingGeometry(132, 340, 44);
  const diskPos = diskGeo.attributes.position;
  const diskUv = diskGeo.attributes.uv;
  for (let i = 0; i < diskPos.count; i++) {
    const r = Math.hypot(diskPos.getX(i), diskPos.getY(i));
    diskUv.setXY(i, (r - 132) / (340 - 132), 0.5);
  }
  const accretionDisk = new THREE.Mesh(
    diskGeo,
    new THREE.MeshBasicMaterial({
      map: createAccretionDiskTex(),
      side: THREE.DoubleSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    })
  );
  accretionDisk.rotation.x = Math.PI / 2.35;
  blackHoleGroup.add(accretionDisk);

  blackHoleGroup.visible = false;
  skyRig.add(blackHoleGroup);

  const snowWeather = createWeatherSystem(isMobile ? 450 : 900, 0xffffff, 0.55, 160, 70);
  const rainWeather = createWeatherSystem(isMobile ? 550 : 1000, 0x93c5fd, 0.28, 140, 70);
  scene.add(snowWeather.pts, rainWeather.pts);

  const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x94a3b8, 1.35);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xf0f9ff, 2.2);
  sun.castShadow = !isMobile;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 900;
  const d = 240;
  sun.shadow.camera.left = -d; sun.shadow.camera.right = d;
  sun.shadow.camera.top = d; sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.6);
  rimLight.position.set(-180, 140, -160);
  scene.add(rimLight);

  // Deep seabed far below ocean (-0.18)
  const baseGroundMat = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.9, metalness: 0.1 });
  const baseGround = new THREE.Mesh(new THREE.PlaneGeometry(3600, 3600), baseGroundMat);
  baseGround.rotation.x = -Math.PI / 2;
  baseGround.position.y = -0.5;
  scene.add(freezeStatic(baseGround));

  // SOLID CITY LANDMASS (x: -446..+446, z: -446..+516)
  const cityLandmassMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85, metalness: 0.1 });
  const cityLandmass = new THREE.Mesh(new THREE.BoxGeometry(892, 0.4, 962), cityLandmassMat);
  cityLandmass.position.set(0, -0.19, 35);
  cityLandmass.receiveShadow = !isMobile;
  scene.add(freezeStatic(cityLandmass));

  // --- CRISP HIGH-VISIBILITY ROAD MATERIALS ---
  const dayBlvdTex = createBoulevardTex(false);
  const neonBlvdTex = createBoulevardTex(true);
  const dayAveTex = createAvenueTex(false);
  const neonAveTex = createAvenueTex(true);
  const daySmallTex = createSmallStreetTex(false);
  const neonSmallTex = createSmallStreetTex(true);

  const maxAniso = renderer ? Math.min(isMobile ? 4 : 8, renderer.capabilities.getMaxAnisotropy()) : 4;
  [dayBlvdTex, neonBlvdTex, dayAveTex, neonAveTex, daySmallTex, neonSmallTex].forEach((t) => {
    t.anisotropy = maxAniso;
    t.needsUpdate = true;
  });

  const aveMat = new THREE.MeshStandardMaterial({
    map: dayAveTex, roughness: 0.62, metalness: 0.1,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
  });
  const blvdMat = new THREE.MeshStandardMaterial({
    map: dayBlvdTex, roughness: 0.62, metalness: 0.1,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
  });
  const smallStreetMat = new THREE.MeshStandardMaterial({
    map: daySmallTex, roughness: 0.72, metalness: 0.1,
    polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3
  });
  const crosswalkMat = new THREE.MeshBasicMaterial({
    map: createCrosswalkTex(), transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4
  });

  const roadLen = CITY_HALF * 2 + BOULEVARD_WIDTH;
  const roadNetwork = [];
  const blvdPlaneGeo = new THREE.PlaneGeometry(BOULEVARD_WIDTH, roadLen);
  const avePlaneGeo = new THREE.PlaneGeometry(AVENUE_WIDTH, roadLen);

  for (let i = -GRID_EXTENT; i <= GRID_EXTENT; i++) {
    const coord = i * BLOCK_STEP;
    const isBlvd = isBoulevardIndex(i);
    const width = isBlvd ? BOULEVARD_WIDTH : AVENUE_WIDTH;
    const mat = isBlvd ? blvdMat : aveMat;
    const geo = isBlvd ? blvdPlaneGeo : avePlaneGeo;

    const roadNS = new THREE.Mesh(geo, mat);
    roadNS.rotation.x = -Math.PI / 2;
    roadNS.position.set(coord, isBlvd ? 0.06 : 0.03, 0);
    roadNS.receiveShadow = !isMobile;
    scene.add(freezeStatic(roadNS));

    const roadEW = new THREE.Mesh(geo, mat);
    roadEW.rotation.x = -Math.PI / 2;
    roadEW.rotation.z = Math.PI / 2;
    roadEW.position.set(0, isBlvd ? 0.08 : 0.045, coord);
    roadEW.receiveShadow = !isMobile;
    scene.add(freezeStatic(roadEW));

    roadNetwork.push({ axis: 'z', coord, width, isBlvd });
    roadNetwork.push({ axis: 'x', coord, width, isBlvd });
  }

  // Instanced Crosswalks (50 crosswalks -> 1 draw call)
  const dummy = new THREE.Object3D();
  const cwGeo = new THREE.PlaneGeometry(BOULEVARD_WIDTH - 2, 4.5);
  cwGeo.rotateX(-Math.PI / 2);
  const cwInst = new THREE.InstancedMesh(cwGeo, crosswalkMat, 50);
  let cwIdx = 0;
  [-432, -216, 0, 216, 432].forEach((bx) => {
    [-432, -216, 0, 216, 432].forEach((bz) => {
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.position.set(bx, 0.10, bz - 14.5);
      dummy.updateMatrix();
      cwInst.setMatrixAt(cwIdx++, dummy.matrix);
      dummy.position.set(bx, 0.10, bz + 14.5);
      dummy.updateMatrix();
      cwInst.setMatrixAt(cwIdx++, dummy.matrix);
    });
  });
  cwInst.instanceMatrix.needsUpdate = true;
  scene.add(freezeStatic(cwInst));

  // Instanced Cobblestone Alleys (excludes 1,1 which is part of Grand HQ!)
  const smallStreets = [];
  const alleyBlockList = [
    [-2, -2, 'z'], [2, 2, 'z'],
    [-3, -1, 'x'], [3, -1, 'x'], [-3, 1, 'x'], [3, 1, 'x'],
    [-1, -2, 'z'], [2, 1, 'x'], [-2, -1, 'x']
  ];
  const alleyBlockSet = new Map();
  const alleyGeo = new THREE.PlaneGeometry(ALLEY_WIDTH, BLOCK_STEP);
  alleyGeo.rotateX(-Math.PI / 2);
  const alleyInst = new THREE.InstancedMesh(alleyGeo, smallStreetMat, alleyBlockList.length);
  alleyBlockList.forEach(([gx, gz, axis], idx) => {
    const cx = (gx + 0.5) * BLOCK_STEP;
    const cz = (gz + 0.5) * BLOCK_STEP;
    dummy.position.set(cx, 0.09, cz);
    dummy.rotation.set(0, axis === 'x' ? Math.PI / 2 : 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    alleyInst.setMatrixAt(idx, dummy.matrix);
    smallStreets.push({ cx, cz, axis, width: ALLEY_WIDTH });
    alleyBlockSet.set(`${gx},${gz}`, axis);
  });
  alleyInst.instanceMatrix.needsUpdate = true;
  scene.add(freezeStatic(alleyInst));

  const cityTexes = [
    createBuildingTex('#1e3a5f', '#38bdf8', '#fde68a', 0),
    createBuildingTex('#312e81', '#f472b6', '#fef08a', 1),
    createBuildingTex('#134e4a', '#34d399', '#fde68a', 2),
    createBuildingTex('#4c1d95', '#fb923c', '#fef08a', 1)
  ];
  const neonTexes = [
    createBuildingTex('#0f172a', '#1e3a8a', '#00f0ff', 0),
    createBuildingTex('#0b1120', '#4c1d95', '#e879f9', 1),
    createBuildingTex('#090d16', '#0c4a6e', '#38bdf8', 2),
    createBuildingTex('#1e1b4b', '#831843', '#ff2a85', 1)
  ];
  const buildingMats = cityTexes.map((tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.28, metalness: 0.48 }));

  const billboardMats = [
    new THREE.MeshBasicMaterial({ map: createBillboardTex('CYBER COLA', 'ZERO SUGAR • MAX NITRO', '#0f172a', '#0284c7', '#00f0ff'), side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({ map: createBillboardTex('NEON DRIFT', 'PRESS [M] FOR MISSIONS', '#3b0764', '#be185d', '#f472b6'), side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({ map: createBillboardTex('HQ DEALERSHIP', 'BUY CARS INSIDE HQ [B]', '#18181b', '#b45309', '#facc15'), side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial({ map: createBillboardTex('NORTH CARGO HUB', 'PRESS [E] TO DELIVER', '#431407', '#c2410c', '#fb923c'), side: THREE.DoubleSide })
  ];
  const billboardGeo = new THREE.PlaneGeometry(14, 7);
  const neonTrimMats = [
    new THREE.MeshBasicMaterial({ color: 0x00f0ff }),
    new THREE.MeshBasicMaterial({ color: 0xe879f9 }),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  ];

  // --- EXACT-FOOTPRINT HELIPAD HELPER ---
  const helipadTex = createHelipadTex();
  const helipadMat = new THREE.MeshBasicMaterial({ map: helipadTex, side: THREE.DoubleSide });
  const elevRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide });

  function addRooftopHelipad(name, roofX, roofY, roofZ, elevX, elevZ, roofW = 18, roofD = 18) {
    const padRadius = Math.min(7.2, Math.min(roofW, roofD) * 0.45);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(padRadius, 24), helipadMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(roofX, roofY + 0.12, roofZ);
    scene.add(freezeStatic(pad));

    const elevRing = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.8, 24), elevRingMat);
    elevRing.rotation.x = -Math.PI / 2;
    elevRing.position.set(elevX, 0.19, elevZ);
    scene.add(freezeStatic(elevRing));

    surfaceZones.push({
      type: 'deck',
      minX: roofX - roofW / 2, maxX: roofX + roofW / 2,
      minZ: roofZ - roofD / 2, maxZ: roofZ + roofD / 2,
      y: roofY + 0.15
    });

    rooftopHelipads.push({
      name,
      roofPos: new THREE.Vector3(roofX, roofY + 0.15, roofZ),
      elevPos: new THREE.Vector3(elevX, 0, elevZ)
    });
  }

  // =========================================================================
  // 1. GRAND 4-BLOCK NEON VICE HQ COMPOUND + INTEGRATED CAR DEALERSHIP
  //    Spans x: 13..99, z: 13..99 (86m x 86m private estate with 10 car bays!)
  // =========================================================================
  const hqZone = { minX: 12, maxX: 100, minZ: 12, maxZ: 100 };
  const hqStartPos = new THREE.Vector3(56.5, 0.16, 52);
  const garagePos = new THREE.Vector3(31, 0.16, 50);
  const garageSpawnPos = new THREE.Vector3(45, 0.16, 42);

  // Raised luxury HQ plaza slab (top = +0.14, completely covers internal x=54/z=54 roads with zero Z-fighting)
  const hqPlazaMat = new THREE.MeshStandardMaterial({
    map: createParkingFloorTex(),
    color: 0x1e3a5f,
    roughness: 0.48,
    metalness: 0.28
  });
  const hqPlaza = new THREE.Mesh(new THREE.BoxGeometry(86, 0.24, 86), hqPlazaMat);
  hqPlaza.position.set(56, 0.02, 56); // Top face = +0.14
  hqPlaza.receiveShadow = !isMobile;
  scene.add(freezeStatic(hqPlaza));

  surfaceZones.push({ type: 'deck', minX: 13, maxX: 99, minZ: 13, maxZ: 99, y: 0.08 });

  // Courtyard center neon runway & drive loop lines
  const hqDriveLane = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 52),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
  );
  hqDriveLane.rotation.x = -Math.PI / 2;
  hqDriveLane.position.set(56.5, 0.155, 39);
  scene.add(freezeStatic(hqDriveLane));

  // HQ Perimeter Security Walls (Leaves wide 28m North Main Entrance at x = 42..70)
  const hqWallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.55 });
  const hqNeonCyan = neonTrimMats[0];
  const hqNeonGold = neonTrimMats[2];

  function addHqWall(x, z, w, d) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, d), hqWallMat);
    wall.position.set(x, 1.2, z);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.24, d + 0.08), hqNeonCyan);
    cap.position.set(x, 2.38, z);
    scene.add(freezeStatic(wall), freezeStatic(cap));
    colliders.push({ shape: 'box', minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, maxY: 3.5 });
  }
  addHqWall(13.8, 56, 1.4, 84.4);  // West Wall
  addHqWall(98.2, 56, 1.4, 84.4);  // East Wall
  addHqWall(56, 98.2, 85.8, 1.4);  // South Wall
  addHqWall(27.5, 13.8, 28.6, 1.4); // North-West Wall
  addHqWall(84.5, 13.8, 28.6, 1.4); // North-East Wall

  // Grand HQ North Entrance Arch & Double-Sided Sign
  [-14, 14].forEach((ox) => {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(2.2, 13, 2.2), hqWallMat);
    pylon.position.set(56 + ox, 6.6, 13.8);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 2.4), hqNeonCyan);
    glow.position.set(56 + ox, 13.1, 13.8);
    scene.add(freezeStatic(pylon), freezeStatic(glow));
  });
  const hqArchSign = createDoubleSidedSign(28, 5.2, 'NEON VICE HQ ESTATE', 'PERSONAL GARAGE • DEALERSHIP [B] • HELIPAD', '#090e1c', '#0c4a6e', '#00f0ff');
  hqArchSign.position.set(56, 12.2, 13.8);
  scene.add(freezeStatic(hqArchSign));

  // Grand HQ Citadel Main Tower (South-Center of estate: x = 56, z = 83)
  const hqMat = new THREE.MeshStandardMaterial({ map: cityTexes[2], color: 0x38bdf8, roughness: 0.2, metalness: 0.65 });
  const hqBase = new THREE.Mesh(new THREE.BoxGeometry(36, 36, 18), hqMat);
  hqBase.position.set(56, 18, 83);
  const hqUpper = new THREE.Mesh(new THREE.BoxGeometry(24, 26, 14), hqMat);
  hqUpper.position.set(56, 49, 83);
  const hqHalo1 = new THREE.Mesh(new THREE.TorusGeometry(16, 0.45, 8, 28), hqNeonCyan);
  hqHalo1.rotation.x = Math.PI / 2;
  hqHalo1.position.set(56, 36.2, 83);
  const hqHalo2 = new THREE.Mesh(new THREE.TorusGeometry(13, 0.42, 8, 28), neonTrimMats[1]);
  hqHalo2.rotation.x = Math.PI / 2;
  hqHalo2.position.set(56, 56, 83);
  const hqTowerSign = createDoubleSidedSign(22, 4.8, 'CITADEL HQ', 'ROOFTOP HELIPAD ELEVATOR [E]', '#090e1c', '#134e4a', '#00f0ff');
  hqTowerSign.position.set(56, 11.5, 73.7);
  scene.add(freezeStatic(hqBase), freezeStatic(hqUpper), freezeStatic(hqHalo1), freezeStatic(hqHalo2), freezeStatic(hqTowerSign));

  addRooftopHelipad('HQ CITADEL HELIPAD', 56, 62, 83, 56, 70, 24, 14);

  const hqCol = { shape: 'box', minX: 38, maxX: 74, minZ: 74, maxZ: 92, maxY: 61.0 };
  colliders.push(hqCol);
  mapStructures.push({ minX: 13, maxX: 99, minZ: 13, maxZ: 99, color: 'rgba(0, 240, 255, 0.28)', label: '' });
  mapStructures.push({ ...hqCol, color: '#00f0ff', label: 'HQ' });

  // Integrated Car Dealership Showroom inside HQ West Wing (x = 23, z = 69)
  const dealerBuilding = new THREE.Mesh(
    new THREE.BoxGeometry(15, 13, 28),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.65 })
  );
  dealerBuilding.position.set(22.5, 6.6, 69);
  const dealerRotunda = new THREE.Mesh(
    new THREE.CylinderGeometry(6.8, 7.6, 6.5, 14),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xb45309, emissiveIntensity: 0.35, roughness: 0.2 })
  );
  dealerRotunda.position.set(22.5, 16.2, 69);
  const dealerTrim = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.75, 28.6), hqNeonGold);
  dealerTrim.position.set(22.5, 13.3, 69);
  const dealerSign = createDoubleSidedSign(18, 4.6, 'HQ DEALERSHIP', 'STAND ON GOLD PAD & PRESS [B]', '#18181b', '#b45309', '#facc15');
  dealerSign.position.set(30.4, 9.6, 69);
  dealerSign.rotation.y = Math.PI / 2;
  scene.add(freezeStatic(dealerBuilding), freezeStatic(dealerRotunda), freezeStatic(dealerTrim), freezeStatic(dealerSign));

  const dealerCol = { shape: 'box', minX: 15, maxX: 30, minZ: 55, maxZ: 83, maxY: 20 };
  colliders.push(dealerCol);
  mapStructures.push({ ...dealerCol, color: '#facc15', label: 'GAR' });

  const garagePad = new THREE.Mesh(
    new THREE.RingGeometry(4.2, 5.2, 24),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  garagePad.rotation.x = -Math.PI / 2;
  garagePad.position.set(garagePos.x, 0.17, garagePos.z);
  scene.add(freezeStatic(garagePad));

  // 10 Personal HQ Parking Bays (Save stolen & purchased cars here!)
  // East Row: 5 bays (x = 88)
  [24, 36, 48, 60, 72].forEach((bz) => {
    const bay = createParkingSlotPad(0x00f0ff, 12.2, 8.6, false);
    bay.position.set(88, 0.165, bz);
    scene.add(freezeStatic(bay));
  });
  // West-North Row: 2 bays (x = 24)
  [24, 36].forEach((bz) => {
    const bay = createParkingSlotPad(0x00f0ff, 12.2, 8.6, false);
    bay.position.set(24, 0.165, bz);
    scene.add(freezeStatic(bay));
  });
  // Center Courtyard Showcase Bays: 3 bays (z = 42, Starter Car sits in middle bay 56.5!)
  [45, 56.5, 68].forEach((bx) => {
    const bay = createParkingSlotPad(0x00f0ff, 8.6, 12.2, false);
    bay.position.set(bx, 0.165, 42);
    scene.add(freezeStatic(bay));
  });

  // --- 2. NORTH CARGO & PARKING HUB (5 Bays: car2, hyper, Lambo center, hyper, car2) ---
  const northStartPos = new THREE.Vector3(0, 0, -492);
  const northCargoZone = { minX: -92, maxX: 92, minZ: -594, maxZ: -458 };

  const northApron = new THREE.Mesh(
    new THREE.BoxGeometry(180, 0.4, 130),
    new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.72, metalness: 0.2 })
  );
  northApron.position.set(0, -0.17, -527);
  scene.add(freezeStatic(northApron));

  const northStartRing = new THREE.Mesh(
    new THREE.RingGeometry(5.5, 6.6, 28),
    new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide })
  );
  northStartRing.rotation.x = -Math.PI / 2;
  northStartRing.position.set(northStartPos.x, 0.09, northStartPos.z);
  scene.add(freezeStatic(northStartRing));

  // All 5 cargo bays filled!
  [-28, -14, 0, 14, 28].forEach((bx) => {
    const bay = createParkingSlotPad(0xfb923c, 8.2, 11.4, false);
    bay.position.set(bx, 0.08, -522);
    scene.add(freezeStatic(bay));
  });

  const northHubBuilding = new THREE.Mesh(
    new THREE.BoxGeometry(56, 18, 20),
    new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.35, metalness: 0.55 })
  );
  northHubBuilding.position.set(0, 9, -556);
  const northHubArch = new THREE.Mesh(
    new THREE.TorusGeometry(16, 1.1, 8, 24, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0xa855f7 })
  );
  northHubArch.position.set(0, 18, -546);
  const northHubSign = createDoubleSidedSign(24, 7.2, 'NORTH CARGO HUB', 'PRESS [E] ANYWHERE TO START DELIVERY', '#431407', '#c2410c', '#fb923c');
  northHubSign.position.set(0, 11.5, -545.5);
  scene.add(freezeStatic(northHubBuilding), freezeStatic(northHubArch), freezeStatic(northHubSign));

  const northCol = { shape: 'box', minX: -28, maxX: 28, minZ: -566, maxZ: -546, maxY: 20 };
  colliders.push(northCol);
  mapStructures.push({ ...northCol, color: '#f97316', label: 'CRG' });

  // --- 3. GRAND 84m x 84m MULTI-FLOOR PARKING COMPLEXES (Instanced Batcher + Stealable Cars) ---
  const lightPoolTex = createLightPoolTex();
  const sharedParkingMats = {
    deckMat: new THREE.MeshStandardMaterial({ map: createParkingFloorTex(), roughness: 0.58, metalness: 0.16 }),
    pillarMat: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.45 }),
    hazardMat: new THREE.MeshStandardMaterial({ map: createHazardStripeTex(), roughness: 0.5 }),
    ledStripMat: new THREE.MeshBasicMaterial({ color: 0xe0f2fe }),
    ledHousingMat: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.7 }),
    barrierMat: new THREE.MeshBasicMaterial({ map: createBarrierTex() }),
    glowPoolMat: new THREE.MeshBasicMaterial({
      map: lightPoolTex, color: 0xbae6fd, transparent: true, opacity: 0.22,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
  };

  // HQ Automated Entry Boom Barrier (x = 42.4 -> 69.6)
  const hqGatePost = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 1.1), sharedParkingMats.hazardMat);
  hqGatePost.position.set(42.4, 1.1, 14.8);
  const hqGateStatus = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const hqGateLight = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), hqGateStatus);
  hqGateLight.position.set(42.4, 2.5, 14.8);
  const hqGatePivot = new THREE.Group();
  hqGatePivot.position.set(42.4, 1.75, 14.8);
  const hqGateArm = new THREE.Mesh(new THREE.BoxGeometry(26.2, 0.28, 0.22), sharedParkingMats.barrierMat);
  hqGateArm.position.x = 13.1;
  hqGatePivot.add(hqGateArm);
  scene.add(hqGatePost, hqGateLight, hqGatePivot);
  garageGates.push({
    triggerPos: new THREE.Vector3(56, 0, 14.8),
    armPivot: hqGatePivot,
    statusMat: hqGateStatus,
    openDir: 1,
    angle: 0
  });

  const garageBatcher = createGarageBatcher();

  const stage1Garage = buildMultiFloorParkingComplex(scene, colliders, mapStructures, surfaceZones, parkingZones, garageGates, {
    cx: 160, cz: -108, floors: 2, targetFloor: 1,
    accentHexStr: '#10b981', trimColor: 0x10b981, mapColor: '#10b981', mapLabel: 'P1',
    openSide: 'south', bannerTitle: 'EMERALD GRAND PARKING', bannerSub: 'PARK IN OPEN GREEN BAY'
  }, sharedParkingMats, garageBatcher);

  const stage2Garage = buildMultiFloorParkingComplex(scene, colliders, mapStructures, surfaceZones, parkingZones, garageGates, {
    cx: 565, cz: 95, floors: 2, targetFloor: 2,
    accentHexStr: '#14b8a6', trimColor: 0xfacc15, mapColor: '#14b8a6', mapLabel: 'P2',
    openSide: 'north', bannerTitle: 'AIRPORT SKY-DECK', bannerSub: 'DRIVE UP WEST RAMP'
  }, sharedParkingMats, garageBatcher);

  const stage3Garage = buildMultiFloorParkingComplex(scene, colliders, mapStructures, surfaceZones, parkingZones, garageGates, {
    cx: -108, cz: 160, floors: 3, targetFloor: 3,
    accentHexStr: '#d946ef', trimColor: 0xe879f9, mapColor: '#e879f9', mapLabel: 'P3',
    openSide: 'north', bannerTitle: 'MAGENTA VIP TOWER', bannerSub: 'CLIMB BOTH RAMPS TO ROOF'
  }, sharedParkingMats, garageBatcher);

  garageBatcher.flush(scene, sharedParkingMats);

  const deliveryStages = [
    {
      name: 'STAGE 1: EMERALD PARKING (LEVEL 1)',
      pos: stage1Garage.slotPos,
      color: 0x10b981,
      fixedPath: [
        new THREE.Vector3(0, 0.16, -492),
        new THREE.Vector3(0, 0.16, -54),
        new THREE.Vector3(stage1Garage.aisleX, 0.16, -54),
        new THREE.Vector3(stage1Garage.aisleX, 0.2, stage1Garage.slotPos.z),
        stage1Garage.slotPos.clone().add(new THREE.Vector3(0, 0.2, 0))
      ]
    },
    {
      name: 'STAGE 2: AIRPORT SKY-DECK (LEVEL 2)',
      pos: stage2Garage.slotPos,
      color: 0xfacc15,
      fixedPath: [
        stage1Garage.slotPos.clone().add(new THREE.Vector3(0, 0.2, 0)),
        new THREE.Vector3(stage1Garage.aisleX, 0.2, stage1Garage.slotPos.z),
        new THREE.Vector3(stage1Garage.aisleX, 0.16, -54),
        new THREE.Vector3(432, 0.16, -54),
        new THREE.Vector3(432, 0.16, 0),
        new THREE.Vector3(stage2Garage.ramp1X, 0.16, 0),
        new THREE.Vector3(stage2Garage.ramp1X, 0.2, stage2Garage.ramp1ZStart),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.2, stage2Garage.ramp1ZEnd),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.2, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.2, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.2, stage2Garage.slotPos.z),
        stage2Garage.slotPos.clone().add(new THREE.Vector3(0, 0.2, 0))
      ]
    },
    {
      name: 'STAGE 3: MAGENTA VIP TOWER (LEVEL 3)',
      pos: stage3Garage.slotPos,
      color: 0xe879f9,
      fixedPath: [
        stage2Garage.slotPos.clone().add(new THREE.Vector3(0, 0.2, 0)),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.2, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.2, stage2Garage.ramp1ZEnd),
        new THREE.Vector3(stage2Garage.ramp1X, 0.2, stage2Garage.ramp1ZStart),
        new THREE.Vector3(stage2Garage.ramp1X, 0.16, 0),
        new THREE.Vector3(0, 0.16, 0),
        new THREE.Vector3(0, 0.16, 108),
        new THREE.Vector3(stage3Garage.ramp1X, 0.16, 108),
        new THREE.Vector3(stage3Garage.ramp1X, 0.2, stage3Garage.ramp1ZStart),
        new THREE.Vector3(stage3Garage.ramp1X, stage3Garage.floorH + 0.2, stage3Garage.ramp1ZEnd),
        new THREE.Vector3(stage3Garage.ramp1X, stage3Garage.floorH + 0.2, stage3Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH + 0.2, stage3Garage.ramp2ZStart + 10),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH + 0.2, stage3Garage.ramp2ZStart),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH * 2 + 0.2, stage3Garage.ramp2ZEnd),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH * 2 + 0.2, stage3Garage.ramp2ZEnd - 10),
        new THREE.Vector3(stage3Garage.aisleX, stage3Garage.floorH * 2 + 0.2, stage3Garage.ramp2ZEnd - 10),
        new THREE.Vector3(stage3Garage.aisleX, stage3Garage.floorH * 2 + 0.2, stage3Garage.slotPos.z),
        stage3Garage.slotPos.clone().add(new THREE.Vector3(0, 0.2, 0))
      ]
    }
  ];

  const deliveryTargetGroup = new THREE.Group();
  const deliveryRing = new THREE.Mesh(
    new THREE.RingGeometry(3.4, 4.3, 24),
    new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide })
  );
  deliveryRing.rotation.x = -Math.PI / 2;
  const deliveryBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(2.3, 2.3, 22, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
  );
  deliveryBeacon.position.y = 11;
  deliveryTargetGroup.add(deliveryRing, deliveryBeacon);
  deliveryTargetGroup.visible = false;
  scene.add(deliveryTargetGroup);

  const trailTex = createTrailChevronTex();
  const trailMat = new THREE.MeshBasicMaterial({
    map: trailTex,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const trailMesh = new THREE.Mesh(new THREE.BufferGeometry(), trailMat);
  trailMesh.visible = false;
  scene.add(trailMesh);
  let activeTrailWaypoints = [];

  function buildFixedStageTrail(pts) {
    activeTrailWaypoints = pts;
    if (!pts || pts.length < 2) {
      trailMesh.visible = false;
      return;
    }

    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.04);
    const totalLen = Math.max(4, curve.getLength());
    const segs = Math.min(220, Math.max(24, Math.floor(totalLen / 3.5)));
    const halfW = 1.75;

    const positions = [];
    const uvs = [];
    const indices = [];
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tan, up).normalize();

      positions.push(pt.x - right.x * halfW, pt.y, pt.z - right.z * halfW);
      positions.push(pt.x + right.x * halfW, pt.y, pt.z + right.z * halfW);

      const v = (t * totalLen) / 6.0;
      uvs.push(0, v, 1, v);

      if (i < segs) {
        const a = i * 2;
        const b = i * 2 + 1;
        const c = (i + 1) * 2;
        const d = (i + 1) * 2 + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    trailMesh.geometry.dispose();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    trailMesh.geometry = geo;
    trailMesh.visible = true;
  }

  function setDeliveryStageMarker(stageIdx) {
    if (stageIdx < 0 || stageIdx >= deliveryStages.length) {
      deliveryTargetGroup.visible = false;
      trailMesh.visible = false;
      activeTrailWaypoints = [];
      return;
    }
    const st = deliveryStages[stageIdx];
    deliveryTargetGroup.position.set(st.pos.x, st.pos.y + 0.18, st.pos.z);
    deliveryRing.material.color.setHex(st.color);
    deliveryBeacon.material.color.setHex(st.color);
    deliveryTargetGroup.visible = true;
    buildFixedStageTrail(st.fixedPath);
  }

  // --- 4. NEON VICE GRAND PRIX RACETRACK (WEST) ---
  const trackApron = new THREE.Mesh(
    new THREE.BoxGeometry(820, 0.4, 960),
    new THREE.MeshStandardMaterial({ color: 0x090d1a, roughness: 0.85, metalness: 0.15 })
  );
  trackApron.position.set(-892, -0.19, 0);
  scene.add(freezeStatic(trackApron));

  const raceTrackCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-580, 0,  160),
    new THREE.Vector3(-580, 0, -160),
    new THREE.Vector3(-680, 0, -370),
    new THREE.Vector3(-920, 0, -400),
    new THREE.Vector3(-1130, 0, -240),
    new THREE.Vector3(-1160, 0,   40),
    new THREE.Vector3(-1060, 0,  310),
    new THREE.Vector3(-820, 0,  390),
    new THREE.Vector3(-620, 0,  330)
  ], true, 'catmullrom', 0.5);

  const trackRoadTex = createAvenueTex(true);
  trackRoadTex.repeat.set(1, 1);
  trackRoadTex.anisotropy = maxAniso;

  const trackOuterGlow = new THREE.Mesh(
    createCurvedRibbonGeo(raceTrackCurve, 40, 120, 0.04),
    new THREE.MeshBasicMaterial({ color: 0xff2a85 })
  );
  const trackInnerGlow = new THREE.Mesh(
    createCurvedRibbonGeo(raceTrackCurve, 37, 120, 0.065),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff })
  );
  const trackAsphalt = new THREE.Mesh(
    createCurvedRibbonGeo(raceTrackCurve, 34, 120, 0.085),
    new THREE.MeshStandardMaterial({ map: trackRoadTex, roughness: 0.4, metalness: 0.25 })
  );
  scene.add(freezeStatic(trackOuterGlow), freezeStatic(trackInnerGlow), freezeStatic(trackAsphalt));

  const raceStartPos = raceTrackCurve.getPointAt(0);
  const raceStartTan = raceTrackCurve.getTangentAt(0).normalize();
  const raceStartYaw = Math.atan2(raceStartTan.x, raceStartTan.z);

  const startArch = new THREE.Mesh(
    new THREE.TorusGeometry(18, 0.9, 8, 28, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0xff2a85 })
  );
  startArch.position.copy(raceStartPos);
  startArch.rotation.y = raceStartYaw;
  scene.add(freezeStatic(startArch));

  const gpBanner = createDoubleSidedSign(28, 6.5, 'VICE GRAND PRIX', 'SIT IN RACE CAR [F] OR PRESS [E]', '#0f172a', '#be185d', '#facc15');
  gpBanner.position.set(raceStartPos.x, 17, raceStartPos.z);
  gpBanner.rotation.y = raceStartYaw;
  scene.add(freezeStatic(gpBanner));

  const archCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const archPink = new THREE.MeshBasicMaterial({ color: 0xe879f9 });
  const padMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide });
  const trackArchGeo = new THREE.TorusGeometry(19, 0.55, 8, 24, Math.PI);
  const boostPadGeo = new THREE.PlaneGeometry(10, 14);

  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const pt = raceTrackCurve.getPointAt(t);
    const tan = raceTrackCurve.getTangentAt(t).normalize();
    const yaw = Math.atan2(tan.x, tan.z);

    const arch = new THREE.Mesh(trackArchGeo, i % 2 === 0 ? archCyan : archPink);
    arch.position.copy(pt);
    arch.rotation.y = yaw;
    scene.add(freezeStatic(arch));

    if (i === 1 || i === 3 || i === 5 || i === 6) {
      const pad = new THREE.Mesh(boostPadGeo, padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.rotation.z = -yaw;
      pad.position.set(pt.x, 0.11, pt.z);
      scene.add(freezeStatic(pad));
      boostPads.push({ pos: pt.clone(), mesh: pad });
    }
  }

  const grandstand = new THREE.Mesh(
    new THREE.BoxGeometry(22, 18, 140),
    new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.4, metalness: 0.6 })
  );
  grandstand.position.set(-536, 9, 110);
  scene.add(freezeStatic(grandstand));
  colliders.push({ shape: 'box', minX: -547, maxX: -525, minZ: 40, maxZ: 180, maxY: 20 });
  mapStructures.push({ minX: -547, maxX: -525, minZ: 40, maxZ: 180, color: '#ff2a85', label: 'TRK' });

  const raceCheckpoints = [];
  const cpCount = 10;
  for (let i = 1; i <= cpCount; i++) {
    const t = (i % cpCount) / cpCount;
    const pt = raceTrackCurve.getPointAt(t);
    const tan = raceTrackCurve.getTangentAt(t).normalize();
    raceCheckpoints.push({ pos: pt, yaw: Math.atan2(tan.x, tan.z) });
  }

  const raceGate = new THREE.Group();
  const raceGateMat = new THREE.MeshBasicMaterial({ color: 0xffbe0b });
  raceGate.add(new THREE.Mesh(new THREE.TorusGeometry(16, 0.75, 8, 24, Math.PI), raceGateMat));
  raceGate.visible = false;
  scene.add(raceGate);

  // --- 5. NEON VICE INTERNATIONAL AIRPORT (EAST) ---
  const airportApron = new THREE.Mesh(
    new THREE.BoxGeometry(280, 0.4, 390),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7, metalness: 0.25 })
  );
  airportApron.position.set(622, -0.19, 0);
  scene.add(freezeStatic(airportApron));

  const runway = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 340),
    new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.45, metalness: 0.35 })
  );
  runway.rotation.x = -Math.PI / 2;
  runway.position.set(660, 0.06, 0);
  scene.add(freezeStatic(runway));
  mapStructures.push({ minX: 646, maxX: 674, minZ: -170, maxZ: 170, color: '#22c55e', label: 'RWY' });

  const rwWhite = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const rwCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const rwPink = new THREE.MeshBasicMaterial({ color: 0xff2a85 });

  const stripeGeo = new THREE.PlaneGeometry(1.6, 12);
  stripeGeo.rotateX(-Math.PI / 2);
  const stripeInst = new THREE.InstancedMesh(stripeGeo, rwWhite, 12);
  let stIdx = 0;
  [-158, 158].forEach((endZ) => {
    for (let sx = -10; sx <= 10; sx += 4) {
      dummy.position.set(660 + sx, 0.085, endZ);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      stripeInst.setMatrixAt(stIdx++, dummy.matrix);
    }
  });
  stripeInst.instanceMatrix.needsUpdate = true;
  scene.add(freezeStatic(stripeInst));

  const dashGeo = new THREE.PlaneGeometry(0.8, 9);
  dashGeo.rotateX(-Math.PI / 2);
  const beaconGeo = new THREE.BoxGeometry(0.55, 0.65, 0.55);
  const dashInst = new THREE.InstancedMesh(dashGeo, rwCyan, 16);
  const beaconCyanInst = new THREE.InstancedMesh(beaconGeo, rwCyan, 16);
  const beaconPinkInst = new THREE.InstancedMesh(beaconGeo, rwPink, 16);
  let dIdx = 0, bcIdx = 0, bpIdx = 0;
  for (let rz = -140; rz <= 140; rz += 18) {
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.position.set(660, 0.085, rz);
    dummy.updateMatrix();
    dashInst.setMatrixAt(dIdx++, dummy.matrix);

    const isCyan = Math.round((rz + 140) / 18) % 2 === 0;
    [-15, 15].forEach((side) => {
      dummy.position.set(660 + side, 0.32, rz);
      dummy.updateMatrix();
      if (isCyan) beaconCyanInst.setMatrixAt(bcIdx++, dummy.matrix);
      else beaconPinkInst.setMatrixAt(bpIdx++, dummy.matrix);
    });
  }
  dashInst.count = dIdx;
  beaconCyanInst.count = bcIdx;
  beaconPinkInst.count = bpIdx;
  [dashInst, beaconCyanInst, beaconPinkInst].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true;
    scene.add(freezeStatic(inst));
  });

  const heliPadOuter = new THREE.Mesh(new THREE.RingGeometry(10.5, 11.4, 24), new THREE.MeshBasicMaterial({ color: 0xff2a85, side: THREE.DoubleSide }));
  heliPadOuter.rotation.x = -Math.PI / 2; heliPadOuter.position.set(570, 0.085, -35);
  const heliPadInner = new THREE.Mesh(new THREE.RingGeometry(8.2, 9.0, 24), new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide }));
  heliPadInner.rotation.x = -Math.PI / 2; heliPadInner.position.set(570, 0.085, -35);
  scene.add(freezeStatic(heliPadOuter), freezeStatic(heliPadInner));

  const atcMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.35, metalness: 0.65 });
  const atcShaft = new THREE.Mesh(new THREE.BoxGeometry(8, 30, 8), atcMat);
  atcShaft.position.set(570, 15, -95);
  scene.add(freezeStatic(atcShaft));
  colliders.push({ shape: 'box', minX: 565, maxX: 575, minZ: -100, maxZ: -90, maxY: 32 });

  // --- 6. SOUTH WATERFRONT PROMENADE, PAVILIONS & FLUSH PIER ---
  const southBoardwalk = new THREE.Mesh(
    new THREE.BoxGeometry(888, 0.4, 72),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.68 })
  );
  southBoardwalk.position.set(0, -0.15, 480);
  scene.add(freezeStatic(southBoardwalk));

  const pavColors = [0x0ea5e9, 0xec4899, 0x10b981, 0xf59e0b, 0x8b5cf6, 0x06b6d4];
  const pavPositions = [-350, -225, -100, 100, 225, 350];
  pavPositions.forEach((px, i) => {
    const pavW = 54;
    const pavD = 28;
    const pavH = 11 + (i % 2) * 5;
    const pavMesh = new THREE.Mesh(
      new THREE.BoxGeometry(pavW, pavH, pavD),
      buildingMats[i % buildingMats.length]
    );
    pavMesh.position.set(px, pavH / 2, 476);
    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(pavW + 3, 0.7, pavD + 3),
      new THREE.MeshBasicMaterial({ color: pavColors[i] })
    );
    awning.position.set(px, pavH + 0.35, 476);
    scene.add(freezeStatic(pavMesh), freezeStatic(awning));

    const pCol = { shape: 'box', minX: px - pavW / 2, maxX: px + pavW / 2, minZ: 476 - pavD / 2, maxZ: 476 + pavD / 2, maxY: pavH };
    colliders.push(pCol);
    mapStructures.push({ ...pCol, color: '#38bdf8', label: '' });
  });

  const southPier = new THREE.Mesh(
    new THREE.BoxGeometry(28, 0.6, 130),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
  );
  southPier.position.set(0, -0.25, 580);
  scene.add(freezeStatic(southPier));
  mapStructures.push({ minX: -14, maxX: 14, minZ: 515, maxZ: 645, color: '#38bdf8', label: 'PIER' });

  // --- 7. 10 WIDE-SPACED GIANT AERIAL SKY RINGS (450m-650m apart for smooth jet flight!) ---
  const ringCoords = [
    new THREE.Vector3( 660,  48, -320),
    new THREE.Vector3( 520,  82, -720),
    new THREE.Vector3(  40, 110, -820),
    new THREE.Vector3(-520, 125, -640),
    new THREE.Vector3(-980, 120, -180),
    new THREE.Vector3(-920, 110,  380),
    new THREE.Vector3(-360, 100,  740),
    new THREE.Vector3( 260,  92,  740),
    new THREE.Vector3( 740,  72,  420),
    new THREE.Vector3( 660,  46,  -20)
  ];

  const ringGeo = new THREE.TorusGeometry(28, 1.5, 8, 28);
  const planeRings = ringCoords.map((pos, idx) => {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffbe0b, transparent: true, opacity: 0.92 });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.position.copy(pos);
    mesh.lookAt(ringCoords[(idx + 1) % ringCoords.length]);
    mesh.visible = false;
    scene.add(mesh);
    return { pos, mesh, mat, passed: false };
  });

  function setPlaneRingsVisible(visible) { planeRings.forEach((r) => { r.mesh.visible = visible; }); }
  function resetPlaneRings() {
    planeRings.forEach((r) => {
      r.passed = false;
      r.mat.color.setHex(0xffbe0b);
      r.mat.opacity = 0.92;
      r.mesh.visible = true;
    });
  }

  // --- INSTANCED TREES & STREETLAMPS ---
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
  const MAX_TREES = 240;
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.92 });
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.44, 3.6, 6);
  const branchGeo = new THREE.CylinderGeometry(0.11, 0.2, 2.1, 5);
  const canopyGeo = new THREE.DodecahedronGeometry(1.65, 1);

  const treeTrunkInst = new THREE.InstancedMesh(trunkGeo, barkMat, MAX_TREES);
  const treeBranchLInst = new THREE.InstancedMesh(branchGeo, barkMat, MAX_TREES);
  const treeBranchRInst = new THREE.InstancedMesh(branchGeo, barkMat, MAX_TREES);

  const oakMat1 = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 });
  const oakMat2 = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.75 });
  const sakuraMat1 = new THREE.MeshStandardMaterial({ color: 0xf9a8d4, roughness: 0.65 });
  const sakuraMat2 = new THREE.MeshStandardMaterial({ color: 0xfce7f3, roughness: 0.6 });
  const cherryMat1 = new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.65 });
  const cherryMat2 = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.6 });

  const oakCanopyA = new THREE.InstancedMesh(canopyGeo, oakMat1, MAX_TREES * 2);
  const oakCanopyB = new THREE.InstancedMesh(canopyGeo, oakMat2, MAX_TREES);
  const sakuraCanopyA = new THREE.InstancedMesh(canopyGeo, sakuraMat1, MAX_TREES * 2);
  const sakuraCanopyB = new THREE.InstancedMesh(canopyGeo, sakuraMat2, MAX_TREES);
  const cherryCanopyA = new THREE.InstancedMesh(canopyGeo, cherryMat1, MAX_TREES * 2);
  const cherryCanopyB = new THREE.InstancedMesh(canopyGeo, cherryMat2, MAX_TREES);

  scene.add(
    treeTrunkInst, treeBranchLInst, treeBranchRInst,
    oakCanopyA, oakCanopyB, sakuraCanopyA, sakuraCanopyB, cherryCanopyA, cherryCanopyB
  );

  const totalLamps = (GRID_EXTENT * 2) * (GRID_EXTENT * 2) * 2;
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.3 });
  const lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const lightPoolMat = new THREE.MeshBasicMaterial({
    map: lightPoolTex, color: 0xfde047, transparent: true, opacity: 0.65,
    blending: THREE.AdditiveBlending, depthWrite: false
  });

  const poleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.16, 7.6, 5), poleMat, totalLamps);
  const armInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.8, 0.16, 0.22), poleMat, totalLamps);
  const bulbInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.2, 0.38), lampBulbMat, totalLamps);
  const poolGeo = new THREE.PlaneGeometry(14, 14);
  poolGeo.rotateX(-Math.PI / 2);
  const poolInst = new THREE.InstancedMesh(poolGeo, lightPoolMat, totalLamps);
  scene.add(poleInst, armInst, bulbInst, poolInst);

  const sidewalkItems = [];
  const trimItems = [[], [], [], []];
  const boxDecoItems = [[], [], [], []];
  const coneDecoItems = [[], [], [], []];
  const spireItems = [[], [], [], []];
  const haloItems = [[], [], [], []];
  const billboardItems = [[], [], [], []];

  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const unitCylGeo = new THREE.CylinderGeometry(0.86, 1, 1, 16);

  let bIdx = 0;
  let lampIdx = 0;
  let treeIdx = 0;
  let oakA = 0, oakB = 0, sakA = 0, sakB = 0, chrA = 0, chrB = 0;

  function placeRealisticTree(tx, tz, seed) {
    if (treeIdx >= MAX_TREES) return;
    const sc = 0.85 + ((seed * 17) % 10) * 0.045;
    const rotY = ((seed * 37) % 628) / 100;
    const cos = Math.cos(rotY);
    const sin = Math.sin(rotY);

    dummy.position.set(tx, 1.8 * sc, tz);
    dummy.rotation.set(0, rotY, 0);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    treeTrunkInst.setMatrixAt(treeIdx, dummy.matrix);

    dummy.position.set(tx + cos * 0.65 * sc, 3.35 * sc, tz - sin * 0.65 * sc);
    dummy.rotation.set(0, rotY, -0.58);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    treeBranchLInst.setMatrixAt(treeIdx, dummy.matrix);

    dummy.position.set(tx - cos * 0.6 * sc, 3.25 * sc, tz + sin * 0.6 * sc);
    dummy.rotation.set(0, rotY, 0.55);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    treeBranchRInst.setMatrixAt(treeIdx, dummy.matrix);

    const kind = seed % 3;
    const primaryInst = kind === 0 ? oakCanopyA : kind === 1 ? sakuraCanopyA : cherryCanopyA;
    const highlightInst = kind === 0 ? oakCanopyB : kind === 1 ? sakuraCanopyB : cherryCanopyB;

    const p1 = [tx + cos * 1.15 * sc, 4.55 * sc, tz - sin * 1.15 * sc, 1.05 * sc, 0.78 * sc, 1.05 * sc];
    const p2 = [tx - cos * 1.05 * sc, 4.35 * sc, tz + sin * 1.05 * sc, 0.96 * sc, 0.75 * sc, 0.96 * sc];
    const pTop = [tx + sin * 0.25 * sc, 5.55 * sc, tz + cos * 0.25 * sc, 1.12 * sc, 0.85 * sc, 1.12 * sc];

    [p1, p2].forEach(([px, py, pz, sx, sy, sz]) => {
      dummy.position.set(px, py, pz);
      dummy.rotation.set(0.2, rotY + px, 0.15);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      if (kind === 0) primaryInst.setMatrixAt(oakA++, dummy.matrix);
      else if (kind === 1) primaryInst.setMatrixAt(sakA++, dummy.matrix);
      else primaryInst.setMatrixAt(chrA++, dummy.matrix);
    });

    dummy.position.set(pTop[0], pTop[1], pTop[2]);
    dummy.rotation.set(0.1, rotY, -0.1);
    dummy.scale.set(pTop[3], pTop[4], pTop[5]);
    dummy.updateMatrix();
    if (kind === 0) highlightInst.setMatrixAt(oakB++, dummy.matrix);
    else if (kind === 1) highlightInst.setMatrixAt(sakB++, dummy.matrix);
    else highlightInst.setMatrixAt(chrB++, dummy.matrix);

    treeIdx++;
  }

  function placeLamp(x, z, armDirX) {
    dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
    dummy.position.set(x, 3.8, z); dummy.updateMatrix(); poleInst.setMatrixAt(lampIdx, dummy.matrix);
    dummy.position.set(x + armDirX * 0.8, 7.5, z); dummy.updateMatrix(); armInst.setMatrixAt(lampIdx, dummy.matrix);
    dummy.position.set(x + armDirX * 1.45, 7.36, z); dummy.updateMatrix(); bulbInst.setMatrixAt(lampIdx, dummy.matrix);
    dummy.position.set(x + armDirX * 2.4, 0.10, z); dummy.updateMatrix(); poolInst.setMatrixAt(lampIdx, dummy.matrix);
    lampIdx++;
  }

  function addStyledBuilding(cx, cz, w, depth, h, idx, isDowntown, allowBillboard = true, flatHelipadName = null, elevX = 0, elevZ = 0) {
    const matIdx = idx % buildingMats.length;
    const trimIdx = idx % neonTrimMats.length;
    const mat = buildingMats[matIdx];
    const archStyle = flatHelipadName ? 4 : (idx % 5);
    const decoRefs = [];

    let tower;
    let col;
    if (archStyle === 2 && isDowntown && w >= 18 && depth >= 18) {
      const r = Math.min(w, depth) * 0.48;
      tower = new THREE.Mesh(unitCylGeo, mat);
      tower.scale.set(r, h, r);
      tower.position.set(cx, h / 2, cz);

      decoRefs.push({ pool: 'halo', c: trimIdx, i: haloItems[trimIdx].length });
      haloItems[trimIdx].push({ x: cx, y: h * 0.78, z: cz, r: r + 0.5 });

      decoRefs.push({ pool: 'spire', c: trimIdx, i: spireItems[trimIdx].length });
      spireItems[trimIdx].push({ x: cx, y: h + 7, z: cz, sx: 1.0, sy: 14, sz: 1.0 });

      col = { shape: 'circle', cx, cz, r, minX: cx - r, maxX: cx + r, minZ: cz - r, maxZ: cz + r, maxY: h };
    } else {
      tower = new THREE.Mesh(unitBoxGeo, mat);
      tower.scale.set(w, h, depth);
      tower.position.set(cx, h / 2, cz);

      if (archStyle === 0 && isDowntown && w >= 16 && depth >= 16) {
        const m1 = (idx + 1) % buildingMats.length;
        decoRefs.push({ pool: 'boxDeco', c: m1, i: boxDecoItems[m1].length });
        boxDecoItems[m1].push({ x: cx, y: h + 6, z: cz, sx: w * 0.72, sy: 12, sz: depth * 0.72 });

        decoRefs.push({ pool: 'boxDeco', c: matIdx, i: boxDecoItems[matIdx].length });
        boxDecoItems[matIdx].push({ x: cx, y: h + 15.5, z: cz, sx: w * 0.42, sy: 7, sz: depth * 0.42 });

        decoRefs.push({ pool: 'spire', c: trimIdx, i: spireItems[trimIdx].length });
        spireItems[trimIdx].push({ x: cx, y: h + 26, z: cz, sx: 0.6, sy: 15, sz: 0.6 });
      } else if (archStyle === 1 && w >= 14 && depth >= 14) {
        const m2 = (idx + 2) % buildingMats.length;
        const cr = Math.min(w, depth) * 0.68;
        decoRefs.push({ pool: 'coneDeco', c: m2, i: coneDecoItems[m2].length });
        coneDecoItems[m2].push({ x: cx, y: h + 5.5, z: cz, r: cr, sy: 11 });
      } else if (archStyle === 3) {
        const m1 = (idx + 1) % buildingMats.length;
        decoRefs.push({ pool: 'boxDeco', c: m1, i: boxDecoItems[m1].length });
        boxDecoItems[m1].push({ x: cx, y: 3.0, z: cz, sx: w + 2.4, sy: 6, sz: depth + 2.4 });
      }

      decoRefs.push({ pool: 'trim', c: trimIdx, i: trimItems[trimIdx].length });
      trimItems[trimIdx].push({ x: cx, y: h + 0.25, z: cz, sx: w + 0.35, sy: 0.55, sz: depth + 0.35 });

      const padExtra = archStyle === 3 ? 1.2 : 0;
      col = {
        shape: 'box',
        minX: cx - w / 2 - padExtra, maxX: cx + w / 2 + padExtra,
        minZ: cz - depth / 2 - padExtra, maxZ: cz + depth / 2 + padExtra,
        maxY: flatHelipadName ? h - 0.5 : h
      };
    }

    if (flatHelipadName) {
      addRooftopHelipad(flatHelipadName, cx, h + 0.52, cz, elevX, elevZ, w, depth);
    }

    if (!isMobile && Math.hypot(cx, cz) < 140) tower.castShadow = true;
    tower.receiveShadow = !isMobile;
    scene.add(tower);

    if (allowBillboard && isDowntown && archStyle !== 2 && w >= 18 && depth >= 18) {
      const bm = idx % billboardMats.length;
      if (idx % 3 === 0) {
        decoRefs.push({ pool: 'billboard', c: bm, i: billboardItems[bm].length });
        billboardItems[bm].push({ x: cx, y: Math.min(h - 6, 18), z: cz - depth / 2 - 0.25, rotY: Math.PI });
      } else if (idx % 3 === 1) {
        decoRefs.push({ pool: 'billboard', c: bm, i: billboardItems[bm].length });
        billboardItems[bm].push({ x: cx + w / 2 + 0.25, y: Math.min(h - 6, 18), z: cz, rotY: Math.PI / 2 });
      }
    }

    colliders.push(col);
    buildings.push({ mesh: tower, collider: col, hp: 2, destroyed: false, collapsing: false, decoRefs, decoCleared: false });
  }

  // Reserve 4 central blocks (0,0; 1,0; 0,1; 1,1) for Grand HQ Compound + 8 blocks for P1/P3 Garages
  const skippedBlocks = new Set([
    '0,0', '1,0', '0,1', '1,1',
    '2,-3', '3,-3', '2,-2', '3,-2',
    '-3,2', '-2,2', '-3,3', '-2,3'
  ]);

  const helipadBlocks = new Map([
    ['1,-1', 'COBALT SKYLINE HELIPAD'],
    ['-3,-3', 'NORTH-WEST PLAZA HELIPAD'],
    ['3,2', 'SOUTH-EAST TOWER HELIPAD']
  ]);

  for (let gx = -GRID_EXTENT; gx < GRID_EXTENT; gx++) {
    for (let gz = -GRID_EXTENT; gz < GRID_EXTENT; gz++) {
      if (skippedBlocks.has(`${gx},${gz}`)) continue;

      const cx = (gx + 0.5) * BLOCK_STEP;
      const cz = (gz + 0.5) * BLOCK_STEP;

      const westHalfRoad = (isBoulevardIndex(gx) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;
      const eastHalfRoad = (isBoulevardIndex(gx + 1) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;
      const northHalfRoad = (isBoulevardIndex(gz) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;
      const southHalfRoad = (isBoulevardIndex(gz + 1) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;

      const minX = gx * BLOCK_STEP + westHalfRoad + 0.6;
      const maxX = (gx + 1) * BLOCK_STEP - eastHalfRoad - 0.6;
      const minZ = gz * BLOCK_STEP + northHalfRoad + 0.6;
      const maxZ = (gz + 1) * BLOCK_STEP - southHalfRoad - 0.6;

      const swW = maxX - minX;
      const swD = maxZ - minZ;
      const swCX = (minX + maxX) / 2;
      const swCZ = (minZ + maxZ) / 2;

      placeLamp(minX + 1.0, minZ + 1.5, -1);
      placeLamp(maxX - 1.0, maxZ - 1.5, 1);

      const alleyAxis = alleyBlockSet.get(`${gx},${gz}`);
      const dist = Math.hypot(cx, cz);
      const isDowntown = dist < 185;
      const heliName = helipadBlocks.get(`${gx},${gz}`) || null;

      if (alleyAxis === 'z' && !heliName) {
        const subW = (swW - ALLEY_WIDTH) / 2;
        const leftCX = minX + subW / 2;
        const rightCX = maxX - subW / 2;
        sidewalkItems.push({ x: leftCX, z: swCZ, w: subW, d: swD });
        sidewalkItems.push({ x: rightCX, z: swCZ, w: subW, d: swD });

        addStyledBuilding(leftCX, swCZ, Math.max(9, subW - 3.2), Math.max(14, swD - 4.5), 22 + ((bIdx * 13) % 36), bIdx, isDowntown, false);
        addStyledBuilding(rightCX, swCZ, Math.max(9, subW - 3.2), Math.max(14, swD - 4.5), 26 + ((bIdx * 17) % 42), bIdx + 1, isDowntown, false);
      } else if (alleyAxis === 'x' && !heliName) {
        const subD = (swD - ALLEY_WIDTH) / 2;
        const topCZ = minZ + subD / 2;
        const botCZ = maxZ - subD / 2;
        sidewalkItems.push({ x: swCX, z: topCZ, w: swW, d: subD });
        sidewalkItems.push({ x: swCX, z: botCZ, w: swW, d: subD });

        addStyledBuilding(swCX, topCZ, Math.max(14, swW - 4.5), Math.max(9, subD - 3.2), 20 + ((bIdx * 11) % 34), bIdx, isDowntown, false);
        addStyledBuilding(swCX, botCZ, Math.max(14, swW - 4.5), Math.max(9, subD - 3.2), 28 + ((bIdx * 19) % 40), bIdx + 1, isDowntown, false);
      } else {
        sidewalkItems.push({ x: swCX, z: swCZ, w: swW, d: swD });

        if (isBoulevardIndex(gx) || isBoulevardIndex(gz) || (bIdx % 3 === 0)) {
          placeRealisticTree(minX + 2.0, maxZ - 2.0, bIdx);
          if (isBoulevardIndex(gx) && isBoulevardIndex(gz)) {
            placeRealisticTree(maxX - 2.0, minZ + 2.0, bIdx + 1);
          }
        }

        const w = Math.min(swW - 4.5, 20 + ((bIdx * 7) % 8));
        const depth = Math.min(swD - 4.5, 20 + ((bIdx * 11) % 8));
        const h = heliName ? 56 : (isDowntown ? 46 + ((bIdx * 19) % 78) : 18 + ((bIdx * 13) % 42));
        addStyledBuilding(swCX, swCZ, w, depth, h, bIdx, isDowntown, !heliName, heliName, swCX, maxZ - 1.5);
      }

      bIdx++;
    }
  }

  // Ornamental Sakura & Oak trees inside HQ Courtyard corners + South Waterfront
  [[20, 90], [92, 90], [20, 20], [92, 20]].forEach(([hx, hz], idx) => placeRealisticTree(hx, hz, idx + 1));
  [-410, -288, -162, -45, 45, 162, 288, 410].forEach((bx, idx) => placeRealisticTree(bx, 502, idx + 1));

  // Flush Sidewalks -> 1 InstancedMesh
  const swInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.16, 1), sidewalkMat, sidewalkItems.length);
  sidewalkItems.forEach((s, i) => {
    dummy.position.set(s.x, 0.10, s.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(s.w, 1, s.d);
    dummy.updateMatrix();
    swInst.setMatrixAt(i, dummy.matrix);
  });
  swInst.instanceMatrix.needsUpdate = true;
  scene.add(freezeStatic(swInst));

  // Flush Building Trims, Roof Caps, Cones, Spires, Halos & Billboards
  const decoPools = { trim: [], boxDeco: [], coneDeco: [], spire: [], halo: [], billboard: [] };
  const unitConeGeo = new THREE.ConeGeometry(1, 1, 4);
  const unitHaloGeo = new THREE.TorusGeometry(1, 0.032, 6, 20);
  unitHaloGeo.rotateX(Math.PI / 2);

  for (let c = 0; c < 4; c++) {
    if (trimItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitBoxGeo, neonTrimMats[c], trimItems[c].length);
      trimItems[c].forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.sx, t.sy, t.sz);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      scene.add(freezeStatic(inst));
      decoPools.trim[c] = inst;
    }
    if (boxDecoItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitBoxGeo, buildingMats[c], boxDecoItems[c].length);
      boxDecoItems[c].forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.sx, t.sy, t.sz);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      scene.add(freezeStatic(inst));
      decoPools.boxDeco[c] = inst;
    }
    if (coneDecoItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitConeGeo, buildingMats[c], coneDecoItems[c].length);
      coneDecoItems[c].forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, Math.PI / 4, 0); dummy.scale.set(t.r, t.sy, t.r);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      scene.add(freezeStatic(inst));
      decoPools.coneDeco[c] = inst;
    }
    if (spireItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitBoxGeo, neonTrimMats[c], spireItems[c].length);
      spireItems[c].forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.sx, t.sy, t.sz);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      scene.add(freezeStatic(inst));
      decoPools.spire[c] = inst;
    }
    if (haloItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitHaloGeo, neonTrimMats[c], haloItems[c].length);
      haloItems[c].forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.r, t.r, t.r);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      scene.add(freezeStatic(inst));
      decoPools.halo[c] = inst;
    }
    if (billboardItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(billboardGeo, billboardMats[c], billboardItems[c].length);
      billboardItems[c].forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, t.rotY, 0); dummy.scale.set(1, 1, 1);
        dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      scene.add(freezeStatic(inst));
      decoPools.billboard[c] = inst;
    }
  }

  treeTrunkInst.count = treeIdx;
  treeBranchLInst.count = treeIdx;
  treeBranchRInst.count = treeIdx;
  oakCanopyA.count = oakA; oakCanopyB.count = oakB;
  sakuraCanopyA.count = sakA; sakuraCanopyB.count = sakB;
  cherryCanopyA.count = chrA; cherryCanopyB.count = chrB;

  poleInst.count = lampIdx;
  armInst.count = lampIdx;
  bulbInst.count = lampIdx;
  poolInst.count = lampIdx;

  [
    treeTrunkInst, treeBranchLInst, treeBranchRInst,
    oakCanopyA, oakCanopyB, sakuraCanopyA, sakuraCanopyB, cherryCanopyA, cherryCanopyB,
    poleInst, armInst, bulbInst, poolInst
  ].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true;
    freezeStatic(inst);
  });

  // --- GLB TRAFFIC MIXTURE (Excludes x=54/z=54 so traffic never enters Grand HQ!) ---
  const trafficSpecs = [
    { name: 'Plasma Phantom', carType: 'car4', url: './models/car4.glb', rotY: Math.PI, size: 6.5 },
    { name: 'Quantum Viper',  carType: 'car5', url: './models/car5.glb', rotY: 0,       size: 6.5 },
    { name: 'Nova Hyperion',  carType: 'car6', url: './models/car6.glb', rotY: Math.PI, size: 6.8 },
    { name: 'Neon Wraith',    carType: 'car4', url: './models/car4.glb', rotY: Math.PI, size: 6.5 },
    { name: 'Cyber Solstice', carType: 'car5', url: './models/car5.glb', rotY: 0,       size: 6.5 },
    { name: 'Ion Spectre',    carType: 'car6', url: './models/car6.glb', rotY: Math.PI, size: 6.8 }
  ];
  const avenueCoords = [-324, -270, -216, -108, -54, 0, 108, 216, 270, 324];
  const trafficSlotsByUrl = { './models/car4.glb': [], './models/car5.glb': [], './models/car6.glb': [] };
  const trafficCount = isMobile ? 12 : 18;

  for (let i = 0; i < trafficCount; i++) {
    const axis = i % 2 === 0 ? 'x' : 'z';
    const dir = i % 4 < 2 ? 1 : -1;
    const roadCoord = avenueCoords[i % avenueCoords.length];
    const laneOffset = dir * 3.8;
    const startAlong = -CITY_HALF + 45 + ((i * 73) % (CITY_HALF * 2 - 90));
    const homeRotY = axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);

    const spec = trafficSpecs[i % trafficSpecs.length];
    const holder = new THREE.Group();

    if (axis === 'x') {
      holder.position.set(startAlong, 0.11, roadCoord + laneOffset);
    } else {
      holder.position.set(roadCoord - laneOffset, 0.11, startAlong);
    }
    holder.rotation.y = homeRotY;

    scene.add(holder);
    trafficSlotsByUrl[spec.url].push({ holder, rotY: spec.rotY });

    const maxSpd = 16 + (i % 5) * 3.5;
    trafficCars.push({
      mesh: holder, name: spec.name, carType: spec.carType,
      axis, dir, roadCoord, laneOffset, homeRotY,
      maxSpeed: maxSpd, currentSpeed: maxSpd, limit: CITY_HALF - 12,
      isStolen: false, isDestroyed: false
    });
  }

  [
    { url: './models/car4.glb', size: 6.5 },
    { url: './models/car5.glb', size: 6.5 },
    { url: './models/car6.glb', size: 6.8 }
  ].forEach(({ url, size }) => {
    worldGltfLoader.load(url, (gltf) => {
      const base = gltf.scene;
      base.updateMatrixWorld(true);
      const validMeshes = [];
      base.traverse((child) => {
        if (!child.isMesh) return;
        const n = child.name.toLowerCase();
        const b = new THREE.Box3().setFromObject(child);
        const s = b.getSize(new THREE.Vector3());
        const isFlat = s.y < Math.max(s.x, s.z) * 0.035 && (s.x > 1.2 || s.z > 1.2);
        if (isFlat || n.includes('floor') || n.includes('ground') || n.includes('shadow') || n.includes('plane') || n.includes('base')) {
          child.visible = false;
          return;
        }
        child.castShadow = false;
        child.receiveShadow = !isMobile;
        validMeshes.push(child);
      });
      const box = new THREE.Box3();
      validMeshes.forEach((m) => box.expandByObject(m));
      const sz = box.getSize(new THREE.Vector3());
      base.scale.setScalar(size / (Math.max(sz.x, sz.y, sz.z) || 1));
      base.updateMatrixWorld(true);

      const finalBox = new THREE.Box3();
      validMeshes.forEach((m) => finalBox.expandByObject(m));
      const center = finalBox.getCenter(new THREE.Vector3());
      base.position.set(-center.x, -finalBox.min.y, -center.z);

      trafficSlotsByUrl[url].forEach(({ holder, rotY }) => {
        const clone = base.clone(true);
        const pivot = new THREE.Group();
        pivot.rotation.y = rotY;
        pivot.add(clone);
        holder.add(pivot);
      });
    });
  });

  // Pre-Cache Reflection Maps for all 4 Worlds
  const envCache = {};
  if (renderer) {
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envConfigs = [
        ['FROST DAYLIGHT',    0x38bdf8, 0xffffff, 0xbae6fd],
        ['NIGHT NEON',        0x070b1a, 0x00f0ff, 0xe879f9],
        ['SATURN HORIZON',    0x0ea5e9, 0xfef08a, 0xf59e0b],
        ['GARGANTUA ECLIPSE', 0x334155, 0xfef9c3, 0xf97316]
      ];
      for (const [name, bgHex, l1, l2] of envConfigs) {
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(bgHex);
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(60, 18), new THREE.MeshBasicMaterial({ color: l1, side: THREE.DoubleSide }));
        p1.position.set(0, 18, -35); envScene.add(p1);
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(60, 18), new THREE.MeshBasicMaterial({ color: l2, side: THREE.DoubleSide }));
        p2.position.set(0, 18, 35); envScene.add(p2);
        envCache[name] = pmrem.fromScene(envScene, 0.04).texture;
      }
      pmrem.dispose();
    } catch (_) {}
  }

  const themes = ['FROST DAYLIGHT', 'NIGHT NEON', 'SATURN HORIZON', 'GARGANTUA ECLIPSE'];
  const fog = new THREE.FogExp2(0xcbe5ff, 0.00042);
  scene.fog = fog;
  let themeIndex = 0;

  function applyTheme(idx) {
    themeIndex = ((idx % themes.length) + themes.length) % themes.length;
    const name = themes[themeIndex];

    saturnGroup.visible = false;
    blackHoleGroup.visible = false;

    if (name === 'FROST DAYLIGHT') {
      sky.visible = true; stars.visible = false;
      const sunPos = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(62), THREE.MathUtils.degToRad(135));
      sky.material.uniforms['turbidity'].value = 2.0; sky.material.uniforms['rayleigh'].value = 1.6;
      sky.material.uniforms['mieCoefficient'].value = 0.002; sky.material.uniforms['mieDirectionalG'].value = 0.75;
      sky.material.uniforms['sunPosition'].value.copy(sunPos);

      celestialMat.color.setHex(0xffffff);
      celestialOrb.visible = true;
      celestialOrb.position.copy(sunPos).multiplyScalar(1400);

      scene.background = new THREE.Color(0x7cc4fa);
      fog.color.setHex(0xcbe5ff); fog.density = 0.00042;
      hemi.color.setHex(0xe0f2fe); hemi.groundColor.setHex(0x94a3b8); hemi.intensity = 1.35;
      sun.color.setHex(0xf0f9ff); sun.intensity = 2.2; sun.position.copy(sunPos).multiplyScalar(260);
      rimLight.color.setHex(0xbae6fd); rimLight.intensity = 0.55;
      blvdMat.map = dayBlvdTex; aveMat.map = dayAveTex; smallStreetMat.map = daySmallTex;
      buildingMats.forEach((m, i) => { m.map = cityTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0xcbd5e1); sidewalkMat.color.setHex(0xe2e8f0);
      lampBulbMat.color.setHex(0xe0f2fe); lightPoolMat.opacity = 0.15;
    } else if (name === 'NIGHT NEON') {
      sky.visible = false; stars.visible = true;
      celestialMat.color.setHex(0xe879f9);
      celestialOrb.visible = true;
      celestialOrb.position.set(700, 620, -900);

      scene.background = new THREE.Color(0x050816);
      fog.color.setHex(0x090e24); fog.density = 0.00062;
      hemi.color.setHex(0x38bdf8); hemi.groundColor.setHex(0x3b0764); hemi.intensity = 1.85;
      sun.color.setHex(0xbae6fd); sun.intensity = 2.3; sun.position.set(160, 220, 140);
      rimLight.color.setHex(0xe879f9); rimLight.intensity = 1.5;
      blvdMat.map = neonBlvdTex; aveMat.map = neonAveTex; smallStreetMat.map = neonSmallTex;
      buildingMats.forEach((m, i) => { m.map = neonTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0x090d1a); sidewalkMat.color.setHex(0x1e293b);
      lampBulbMat.color.setHex(0x00f0ff); lightPoolMat.color.setHex(0x38bdf8); lightPoolMat.opacity = 0.8;
    } else if (name === 'SATURN HORIZON') {
      sky.visible = true; stars.visible = true;
      saturnGroup.visible = true;
      celestialOrb.visible = false;

      const sunPos = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(58), THREE.MathUtils.degToRad(45));
      sky.material.uniforms['turbidity'].value = 5.5; sky.material.uniforms['rayleigh'].value = 2.3;
      sky.material.uniforms['mieCoefficient'].value = 0.004; sky.material.uniforms['mieDirectionalG'].value = 0.8;
      sky.material.uniforms['sunPosition'].value.copy(sunPos);

      scene.background = new THREE.Color(0x38bdf8);
      fog.color.setHex(0xfef3c7); fog.density = 0.0004;
      hemi.color.setHex(0xfef9c3); hemi.groundColor.setHex(0xd97706); hemi.intensity = 1.45;
      sun.color.setHex(0xfef08a); sun.intensity = 2.35; sun.position.copy(sunPos).multiplyScalar(260);
      rimLight.color.setHex(0x38bdf8); rimLight.intensity = 0.75;
      blvdMat.map = dayBlvdTex; aveMat.map = dayAveTex; smallStreetMat.map = daySmallTex;
      buildingMats.forEach((m, i) => { m.map = cityTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0xfde68a); sidewalkMat.color.setHex(0xfef3c7);
      lampBulbMat.color.setHex(0xfef08a); lightPoolMat.opacity = 0.15;
    } else {
      sky.visible = false; stars.visible = true;
      blackHoleGroup.visible = true;
      celestialOrb.visible = false;

      scene.background = new THREE.Color(0x1e293b);
      fog.color.setHex(0x334155); fog.density = 0.00044;
      hemi.color.setHex(0xfef3c7); hemi.groundColor.setHex(0x64748b); hemi.intensity = 1.75;
      sun.color.setHex(0xfde68a); sun.intensity = 2.45; sun.position.set(220, 210, -240);
      rimLight.color.setHex(0xfb923c); rimLight.intensity = 1.1;
      blvdMat.map = dayBlvdTex; aveMat.map = dayAveTex; smallStreetMat.map = daySmallTex;
      buildingMats.forEach((m, i) => { m.map = cityTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0x94a3b8); sidewalkMat.color.setHex(0xcbd5e1);
      lampBulbMat.color.setHex(0xfef08a); lightPoolMat.color.setHex(0xfb923c); lightPoolMat.opacity = 0.35;
    }

    if (envCache[name]) scene.environment = envCache[name];
    blvdMat.needsUpdate = true;
    aveMat.needsUpdate = true;
    smallStreetMat.needsUpdate = true;
    if (renderer && renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    return name;
  }

  applyTheme(0);

  const worldObj = {
    isMobile, decoPools,
    hqZone, hqStartPos, garagePos, garageSpawnPos, northCargoZone,
    parkedCars: garageBatcher.parkedCars,
    stealParkedCar: garageBatcher.stealParkedCar,
    colliders, mapStructures, rooftopHelipads, garageGates, roadNetwork, smallStreets, buildings, trafficCars, boostPads,
    skyRig, snowWeather, rainWeather, saturnGroup, blackHoleGroup, trailTex,
    planeRings, setPlaneRingsVisible, resetPlaneRings,
    raceTrackCurve, raceStartPos, raceStartYaw, raceCheckpoints, raceGate,
    northStartPos, deliveryStages, setDeliveryStageMarker,
    getSurfaceHeight: (x, z, currentY = 0) => {
      // Walkable island docks, beaches, hills & South Pier wooden dock
      if (worldObj.getIslandSurfaceHeight) {
        const islY = worldObj.getIslandSurfaceHeight(x, z);
        if (islY !== null) return islY;
      }
      if (worldObj.isWaterAt && worldObj.isWaterAt(x, z)) return -2.0;

      for (const sz of surfaceZones) {
        if (sz.type === 'ramp_z' && x >= sz.minX && x <= sz.maxX) {
          const minZ = Math.min(sz.zStart, sz.zEnd);
          const maxZ = Math.max(sz.zStart, sz.zEnd);
          if (z >= minZ && z <= maxZ) {
            const t = THREE.MathUtils.clamp((z - sz.zStart) / (sz.zEnd - sz.zStart), 0, 1);
            const rampY = THREE.MathUtils.lerp(sz.yStart, sz.yEnd, t);
            if (Math.abs(currentY - rampY) < 4.5) return rampY + 0.09;
          }
        }
      }
      let bestDeckY = 0.09;
      for (const sz of surfaceZones) {
        if (sz.type === 'deck' && x >= sz.minX && x <= sz.maxX && z >= sz.minZ && z <= sz.maxZ) {
          if (currentY >= sz.y - 3.4 && sz.y + 0.09 > bestDeckY) bestDeckY = sz.y + 0.09;
        }
      }
      return bestDeckY;
    },
    getParkingZoneAt: (x, z) => {
      for (const pz of parkingZones) {
        if (x >= pz.minX && x <= pz.maxX && z >= pz.minZ && z <= pz.maxZ) return pz;
      }
      return null;
    },
    getDeliveryWaypoints: () => activeTrailWaypoints,
    cityHalf: 1350,
    blockStep: BLOCK_STEP,
    landmarks: [
      { label: 'HQ',  x: 56,   z: 52,   color: '#00f0ff' },
      { label: 'GAR', x: 31,   z: 50,   color: '#facc15' },
      { label: 'AIR', x: 630,  z: 0,    color: '#22c55e' },
      { label: 'TRK', x: raceStartPos.x, z: raceStartPos.z, color: '#ff2a85' },
      { label: 'CRG', x: northStartPos.x, z: northStartPos.z, color: '#f97316' },
      { label: 'BAY', x: 0,    z: 540,  color: '#38bdf8' }
    ],
    cycleTheme: () => applyTheme(themeIndex + 1),
    setThemeByIndex: (i) => applyTheme(i),
    toggleSnow: () => { snowWeather.pts.visible = !snowWeather.pts.visible; return snowWeather.pts.visible; },
    toggleRain: () => { rainWeather.pts.visible = !rainWeather.pts.visible; return rainWeather.pts.visible; },
    getThemeName: () => themes[themeIndex]
  };

  return worldObj;
}

const zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

export function updateWorldProps(dt, world, focusPos = null, frameCount = 0) {
  if (!world) return;

  if (focusPos && world.skyRig) {
    world.skyRig.position.set(focusPos.x, 0, focusPos.z);
  }

  if (world.saturnGroup && world.saturnGroup.visible) {
    world.saturnGroup.children[0].rotation.y += dt * 0.04;
  }
  if (world.blackHoleGroup && world.blackHoleGroup.visible) {
    world.blackHoleGroup.children[3].rotation.z += dt * 0.18;
  }

  if (world.trailTex) {
    world.trailTex.offset.y -= dt * 2.2;
  }

  if (world.decoPools && frameCount % 6 === 0) {
    const bList = world.buildings;
    for (let i = 0; i < bList.length; i++) {
      const b = bList[i];
      if (b.destroyed && !b.decoCleared) {
        b.decoCleared = true;
        if (b.decoRefs) {
          for (const ref of b.decoRefs) {
            const inst = world.decoPools[ref.pool]?.[ref.c];
            if (inst) {
              inst.setMatrixAt(ref.i, zeroMatrix);
              inst.instanceMatrix.needsUpdate = true;
            }
          }
        }
      }
    }
  }

  // Lift all automated entry boom barriers UPWARD in their correct openDir!
  if (focusPos && world.garageGates) {
    for (const gate of world.garageGates) {
      const near = focusPos.distanceTo(gate.triggerPos) < 26 && focusPos.y < 5;
      const targetAngle = near ? Math.PI * 0.46 * (gate.openDir || 1) : 0;
      gate.angle = THREE.MathUtils.lerp(gate.angle, targetAngle, Math.min(1, dt * 6));
      gate.armPivot.rotation.z = gate.angle;
      gate.statusMat.color.setHex(near ? 0x22c55e : 0xef4444);
    }
  }

  if (focusPos && world.snowWeather && world.snowWeather.pts.visible) {
    const sw = world.snowWeather;
    sw.pts.position.set(focusPos.x, 0, focusPos.z);
    const pos = sw.pts.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - 8.5 * dt;
      if (y < 0) y = sw.height;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  }

  if (focusPos && world.rainWeather && world.rainWeather.pts.visible) {
    const rw = world.rainWeather;
    rw.pts.position.set(focusPos.x, 0, focusPos.z);
    const pos = rw.pts.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - 48 * dt;
      if (y < 0) y = rw.height;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  }

  const cars = world.trafficCars || [];
  const cullDistSq = world.isMobile ? 160 * 160 : 230 * 230;

  for (let i = 0; i < cars.length; i++) {
    const tc = cars[i];
    if (tc.isStolen || tc.isDestroyed) continue;

    if (focusPos) {
      const dpx = focusPos.x - tc.mesh.position.x;
      const dpz = focusPos.z - tc.mesh.position.z;
      tc.mesh.visible = (dpx * dpx + dpz * dpz) < cullDistSq;
    }

    let blocked = false;
    if (tc.mesh.visible) {
      const fx = tc.axis === 'x' ? tc.dir : 0;
      const fz = tc.axis === 'z' ? tc.dir : 0;

      for (let j = 0; j < cars.length; j++) {
        if (i === j || cars[j].isStolen || cars[j].isDestroyed || !cars[j].mesh.visible) continue;
        const other = cars[j];
        const dx = other.mesh.position.x - tc.mesh.position.x;
        const dz = other.mesh.position.z - tc.mesh.position.z;
        const forwardDist = dx * fx + dz * fz;
        const sideDist = Math.abs(dx * -fz + dz * fx);
        if (forwardDist > 0.5 && forwardDist < 13.5 && sideDist < 4.2) {
          blocked = true; break;
        }
      }

      if (!blocked && focusPos) {
        const dx = focusPos.x - tc.mesh.position.x;
        const dz = focusPos.z - tc.mesh.position.z;
        const forwardDist = dx * fx + dz * fz;
        const sideDist = Math.abs(dx * -fz + dz * fx);
        if (forwardDist > 0.5 && forwardDist < 12.0 && sideDist < 4.0) blocked = true;
      }
    }

    const targetSpeed = blocked ? 0 : tc.maxSpeed;
    tc.currentSpeed = THREE.MathUtils.lerp(tc.currentSpeed, targetSpeed, Math.min(1, dt * (blocked ? 10 : 4.5)));

    if (tc.axis === 'x') {
      tc.mesh.position.x += tc.dir * tc.currentSpeed * dt;
      if (tc.mesh.position.x > tc.limit) tc.mesh.position.x = -tc.limit;
      if (tc.mesh.position.x < -tc.limit) tc.mesh.position.x = tc.limit;
    } else {
      tc.mesh.position.z += tc.dir * tc.currentSpeed * dt;
      if (tc.mesh.position.z > tc.limit) tc.mesh.position.z = -tc.limit;
      if (tc.mesh.position.z < -tc.limit) tc.mesh.position.z = tc.limit;
    }
  }
}

export function resolveBuildingCollision(pos, radius, colliders) {
  let hit = false;
  const py = pos.y || 0;
  const rSq = radius * radius;

  for (let i = 0; i < colliders.length; i++) {
    const box = colliders[i];

    if (
      pos.x + radius < box.minX || pos.x - radius > box.maxX ||
      pos.z + radius < box.minZ || pos.z - radius > box.maxZ
    ) continue;

    if (box.minY !== undefined && py + 1.5 < box.minY) continue;
    if (box.maxY !== undefined && py > box.maxY) continue;

    if (box.shape === 'circle') {
      const dx = pos.x - box.cx;
      const dz = pos.z - box.cz;
      const minDist = box.r + radius;
      const distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq) || 0.001;
        const push = minDist - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
        hit = true;
      }
    } else {
      const closestX = Math.max(box.minX, Math.min(pos.x, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(pos.z, box.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < rSq) {
        const dist = Math.sqrt(distSq) || 0.001;
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
        hit = true;
      }
    }
  }
  return hit;
}