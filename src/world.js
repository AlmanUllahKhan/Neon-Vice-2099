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

function createRaceTrackTex() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');

  g.fillStyle = '#080c16';
  g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 1600; i++) {
    const shade = 14 + (i % 14);
    g.fillStyle = `rgb(${shade},${shade + 3},${shade + 8})`;
    g.fillRect((i * 67) % 512, (i * 131) % 256, 2, 2);
  }

  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = (y / 32) % 2 === 0 ? '#00f0ff' : '#f8fafc';
    g.fillRect(0, y, 16, 32);
    g.fillStyle = (y / 32) % 2 === 0 ? '#ff2a85' : '#f8fafc';
    g.fillRect(496, y, 16, 32);
  }

  g.fillStyle = 'rgba(226, 232, 240, 0.35)';
  for (let y = 12; y < 256; y += 48) {
    g.fillRect(136, y, 5, 28);
    g.fillRect(253, y, 6, 28);
    g.fillRect(371, y, 5, 28);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 76);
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

function createContainerTex(baseHex, stripeHex) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = baseHex;
  g.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 16) {
    g.fillStyle = 'rgba(0,0,0,0.22)';
    g.fillRect(x, 0, 5, 128);
    g.fillStyle = 'rgba(255,255,255,0.10)';
    g.fillRect(x + 5, 0, 3, 128);
  }
  g.fillStyle = stripeHex;
  g.fillRect(0, 96, 256, 14);
  g.strokeStyle = '#0f172a';
  g.lineWidth = 6;
  g.strokeRect(3, 3, 250, 122);
  const tex = new THREE.CanvasTexture(c);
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
  const grad = g.createLinearGradient(0, 0, 128, 0);
  grad.addColorStop(0.0, 'rgba(34, 197, 94, 0.0)');
  grad.addColorStop(0.15, 'rgba(34, 197, 94, 0.22)');
  grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.32)');
  grad.addColorStop(0.85, 'rgba(34, 197, 94, 0.22)');
  grad.addColorStop(1.0, 'rgba(34, 197, 94, 0.0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);

  g.strokeStyle = '#4ade80';
  g.lineWidth = 14;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(28, 88);
  g.lineTo(64, 38);
  g.lineTo(100, 88);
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
  const count = 900;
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

function createWideTrailBoundaryWallsGeo(curve, halfTrailW, wallH, segments, yBase = 0.14) {
  const positions = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);
  const railThick = 0.42;

  function pushSide(sideSign) {
    const baseOffset = positions.length / 3;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tan, up).normalize();

      const innerOff = sideSign * (halfTrailW - railThick * 0.5);
      const outerOff = sideSign * (halfTrailW + railThick * 0.5);

      const ix = pt.x + right.x * innerOff;
      const iz = pt.z + right.z * innerOff;
      const ox = pt.x + right.x * outerOff;
      const oz = pt.z + right.z * outerOff;

      positions.push(
        ix, yBase, iz,
        ix, yBase + wallH, iz,
        ox, yBase + wallH, oz,
        ox, yBase, oz
      );

      if (i < segments) {
        const a = baseOffset + i * 4;
        const b = baseOffset + (i + 1) * 4;
        indices.push(a + 0, a + 1, b + 0, a + 1, b + 1, b + 0);
        indices.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
        indices.push(a + 2, a + 3, b + 2, a + 3, b + 3, b + 2);
      }
    }
  }

  pushSide(-1);
  pushSide(1);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createContinuousNeonWallGeo(curve, offsetFromCenter, wallWidth, wallHeight, segments, yBase = 0.08, skipGapFn = null) {
  const positions = [];
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);
  const halfW = wallWidth / 2;

  for (let i = 0; i <= segments; i++) {
    const t = (i % segments) / segments;
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();

    const innerOff = offsetFromCenter - halfW;
    const outerOff = offsetFromCenter + halfW;

    const ix = pt.x + right.x * innerOff;
    const iz = pt.z + right.z * innerOff;
    const ox = pt.x + right.x * outerOff;
    const oz = pt.z + right.z * outerOff;

    positions.push(
      ix, yBase, iz,
      ix, yBase + wallHeight, iz,
      ox, yBase + wallHeight, oz,
      ox, yBase, oz
    );

    if (i < segments) {
      const midX = pt.x + right.x * offsetFromCenter;
      const midZ = pt.z + right.z * offsetFromCenter;
      if (skipGapFn && skipGapFn(midX, midZ, t)) continue;

      const a = i * 4;
      const b = (i + 1) * 4;
      indices.push(a + 0, a + 1, b + 0, a + 1, b + 1, b + 0);
      indices.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
      indices.push(a + 2, a + 3, b + 2, a + 3, b + 3, b + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const targetSlotMat = new THREE.MeshBasicMaterial({
  map: createParkingSlotTex('#22c55e', 'rgba(34, 197, 94, 0.42)'),
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2
});
const cargoSlotMat = new THREE.MeshBasicMaterial({
  map: createParkingSlotTex('#10b981', 'rgba(16, 185, 129, 0.16)'),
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
    { name: 'Quantum Eclipse',           carType: 'car5' },
    { name: 'Nova Hyperion',             carType: 'car6' },
    { name: 'Plasma Phantom',            carType: 'car4' },
    { name: 'Cyber Volt X',              carType: 'hyper' },
    { name: 'Lamborghini Aventador SVJ', carType: 'lambo' },
    { name: 'Apex Viper GT',             carType: 'car2' }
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

  colliders.push({ shape: 'box', minX: cx - halfW, maxX: cx - halfW + wallThick, minZ: cz - halfD, maxZ: cz + halfD, minY: 0, maxY: totalH + 4 });
  colliders.push({ shape: 'box', minX: cx + halfW - wallThick, maxX: cx + halfW, minZ: cz - halfD, maxZ: cz + halfD, minY: 0, maxY: totalH + 4 });
  if (openSide !== 'north') {
    colliders.push({ shape: 'box', minX: cx - halfW, maxX: cx + halfW, minZ: cz - halfD, maxZ: cz - halfD + wallThick, minY: 0, maxY: totalH + 4 });
  }
  if (openSide !== 'south') {
    colliders.push({ shape: 'box', minX: cx - halfW, maxX: cx + halfW, minZ: cz + halfD - wallThick, maxZ: cz + halfD, minY: 0, maxY: totalH + 4 });
  }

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

      const shaftGuard = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.4, 42.5), facadeMat);
      shaftGuard.position.set(cx - 8.2, y + 0.7, cz);
      const shaftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.25, 42.5), trimMat);
      shaftTrim.position.set(cx - 8.2, y + 1.5, cz);
      scene.add(shaftGuard, shaftTrim);
      colliders.push({
        shape: 'box',
        minX: cx - 8.7, maxX: cx - 7.7,
        minZ: cz - 21.2, maxZ: cz + 21.2,
        minY: y - 0.5, maxY: y + 3.2
      });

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

    const minZ = Math.min(zStart, zEnd);
    const maxZ = Math.max(zStart, zEnd);

    [-rampW / 2 + 0.35, rampW / 2 - 0.35].forEach((ox) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.05, slopeLen), trimMat);
      rail.position.set(rx + ox, (y0 + y1) / 2 + 0.42, (zStart + zEnd) / 2);
      rail.rotation.x = angle;
      scene.add(rail);

      colliders.push({
        shape: 'box',
        minX: rx + ox - 0.4, maxX: rx + ox + 0.4,
        minZ: minZ + 0.8, maxZ: maxZ - 0.8,
        minY: y0 - 0.5, maxY: y1 + 3.0
      });
    });

    surfaceZones.push({
      type: 'ramp_z',
      minX: rx - rampW / 2 - 0.6, maxX: rx + rampW / 2 + 0.6,
      zStart, zEnd, yStart: y0, yEnd: y1
    });
  }

  if (floors >= 2) addGarageRamp(ramp1X, ramp1ZStart, ramp1ZEnd, 0, FLOOR_H);
  if (floors >= 3) addGarageRamp(ramp2X, ramp2ZStart, ramp2ZEnd, FLOOR_H, FLOOR_H * 2);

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

  addEntryBarrier(cx + 7.6, 17.8, 1, cx + 17);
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
      floorNum === targetFloor ? 'PARK CAR IN GREEN BAY ON EAST ROW' : 'FOLLOW GREEN TRAIL TO WEST RAMP ->',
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

  const cargoDetailGroup = new THREE.Group();
  const trackDetailGroup = new THREE.Group();
  const airportDetailGroup = new THREE.Group();
  scene.add(cargoDetailGroup, trackDetailGroup, airportDetailGroup);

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

  const snowWeather = createWeatherSystem(isMobile ? 350 : 800, 0xffffff, 0.55, 160, 70);
  const rainWeather = createWeatherSystem(isMobile ? 450 : 900, 0x93c5fd, 0.28, 140, 70);
  scene.add(snowWeather.pts, rainWeather.pts);

  const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x94a3b8, 1.35);
  scene.add(hemi);

  // Crisp 2048x2048 player-following shadow camera
  const sun = new THREE.DirectionalLight(0xf0f9ff, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 700;
  const SHADOW_RANGE = 135;
  sun.shadow.camera.left = -SHADOW_RANGE;
  sun.shadow.camera.right = SHADOW_RANGE;
  sun.shadow.camera.top = SHADOW_RANGE;
  sun.shadow.camera.bottom = -SHADOW_RANGE;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.045;
  scene.add(sun);
  scene.add(sun.target);
  const sunDirOffset = new THREE.Vector3(220, 210, -240);

  const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.6);
  rimLight.position.set(-180, 140, -160);
  scene.add(rimLight);

  const baseGroundMat = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.9, metalness: 0.1 });
  const baseGround = new THREE.Mesh(new THREE.PlaneGeometry(3600, 3600), baseGroundMat);
  baseGround.rotation.x = -Math.PI / 2;
  baseGround.position.y = -0.5;
  scene.add(freezeStatic(baseGround));

  const cityLandmassMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85, metalness: 0.1 });
  const cityLandmass = new THREE.Mesh(new THREE.BoxGeometry(892, 0.4, 908), cityLandmassMat);
  cityLandmass.position.set(0, -0.19, 8);
  cityLandmass.receiveShadow = true;
  scene.add(freezeStatic(cityLandmass));

  const dayBlvdTex = createBoulevardTex(false);
  const neonBlvdTex = createBoulevardTex(true);
  const dayAveTex = createAvenueTex(false);
  const neonAveTex = createAvenueTex(true);
  const daySmallTex = createSmallStreetTex(false);
  const neonSmallTex = createSmallStreetTex(true);

  const maxAniso = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 8;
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

  // Instanced roads (collapses 34 road draw calls into 2)
  const roadLen = CITY_HALF * 2 + BOULEVARD_WIDTH;
  const roadNetwork = [];
  const blvdPlaneGeo = new THREE.PlaneGeometry(BOULEVARD_WIDTH, roadLen);
  blvdPlaneGeo.rotateX(-Math.PI / 2);
  const avePlaneGeo = new THREE.PlaneGeometry(AVENUE_WIDTH, roadLen);
  avePlaneGeo.rotateX(-Math.PI / 2);

  const blvdCoords = [];
  const aveCoords = [];
  for (let i = -GRID_EXTENT; i <= GRID_EXTENT; i++) {
    const coord = i * BLOCK_STEP;
    const isBlvd = isBoulevardIndex(i);
    const width = isBlvd ? BOULEVARD_WIDTH : AVENUE_WIDTH;
    (isBlvd ? blvdCoords : aveCoords).push(coord);
    roadNetwork.push({ axis: 'z', coord, width, isBlvd });
    roadNetwork.push({ axis: 'x', coord, width, isBlvd });
  }

  const roadDummy = new THREE.Object3D();
  function addInstancedRoads(coords, geo, mat, yNS, yEW) {
    const inst = new THREE.InstancedMesh(geo, mat, coords.length * 2);
    inst.receiveShadow = true;
    let idx = 0;
    for (const coord of coords) {
      roadDummy.position.set(coord, yNS, 0);
      roadDummy.rotation.set(0, 0, 0);
      roadDummy.updateMatrix();
      inst.setMatrixAt(idx++, roadDummy.matrix);

      roadDummy.position.set(0, yEW, coord);
      roadDummy.rotation.set(0, Math.PI / 2, 0);
      roadDummy.updateMatrix();
      inst.setMatrixAt(idx++, roadDummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
    scene.add(freezeStatic(inst));
  }
  addInstancedRoads(blvdCoords, blvdPlaneGeo, blvdMat, 0.06, 0.08);
  addInstancedRoads(aveCoords, avePlaneGeo, aveMat, 0.03, 0.045);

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
  [...cityTexes, ...neonTexes].forEach((t) => {
    t.anisotropy = maxAniso;
    t.needsUpdate = true;
  });
  const buildingMats = cityTexes.map((tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.28, metalness: 0.48 }));

  const neonTrimMats = [
    new THREE.MeshBasicMaterial({ color: 0x00f0ff }),
    new THREE.MeshBasicMaterial({ color: 0xe879f9 }),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 }),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  ];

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
  // 1. REDESIGNED GRAND HQ ESTATE + 4 PLANTER BEDS + CLEAN CAR DEALERSHIP
  // =========================================================================
  const hqZone = { minX: 12, maxX: 100, minZ: 12, maxZ: 100 };
  const hqStartPos = new THREE.Vector3(56.5, 0.16, 52);
  const garagePos = new THREE.Vector3(31.5, 0.16, 49.5);
  const garageSpawnPos = new THREE.Vector3(45, 0.16, 42);

  const hqPlazaMat = new THREE.MeshStandardMaterial({
    map: createParkingFloorTex(),
    color: 0x1e3a5f,
    roughness: 0.40,
    metalness: 0.38
  });
  const hqPlaza = new THREE.Mesh(new THREE.BoxGeometry(86, 0.24, 86), hqPlazaMat);
  hqPlaza.position.set(56, 0.02, 56);
  hqPlaza.receiveShadow = true;
  scene.add(freezeStatic(hqPlaza));

  surfaceZones.push({ type: 'deck', minX: 13, maxX: 99, minZ: 13, maxZ: 99, y: 0.08 });

  const hqDriveLane = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 62),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.52 })
  );
  hqDriveLane.rotation.x = -Math.PI / 2;
  hqDriveLane.position.set(56.5, 0.155, 44);
  scene.add(freezeStatic(hqDriveLane));

  const hqWallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.58 });
  const hqNeonCyan = neonTrimMats[0];
  const hqNeonPink = neonTrimMats[1];
  const hqNeonGold = neonTrimMats[2];
  const hqNeonGreen = neonTrimMats[3];

  [43.3, 69.7].forEach((lx) => {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 58), hqNeonCyan);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(lx, 0.165, 44);
    scene.add(freezeStatic(strip));
  });

  const hqCourtyardRing = new THREE.Mesh(
    new THREE.RingGeometry(11.5, 12.6, 36),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide })
  );
  hqCourtyardRing.rotation.x = -Math.PI / 2;
  hqCourtyardRing.position.set(56.5, 0.165, 42);
  const hqInnerRing = new THREE.Mesh(
    new THREE.RingGeometry(8.2, 8.6, 36),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  hqInnerRing.rotation.x = -Math.PI / 2;
  hqInnerRing.position.set(56.5, 0.167, 42);
  scene.add(freezeStatic(hqCourtyardRing), freezeStatic(hqInnerRing));

  function addHqWall(x, z, w, d) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 3.2, d), hqWallMat);
    wall.position.set(x, 1.7, z);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.34, d + 0.1), hqNeonCyan);
    cap.position.set(x, 3.45, z);
    const midBand = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.18, d + 0.06), hqNeonPink);
    midBand.position.set(x, 1.8, z);
    scene.add(freezeStatic(wall), freezeStatic(cap), freezeStatic(midBand));
    colliders.push({ shape: 'box', minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, maxY: 4.5 });
  }
  addHqWall(13.8, 56, 1.6, 86.0);
  addHqWall(98.2, 56, 1.6, 86.0);
  addHqWall(56, 98.2, 86.0, 1.6);
  addHqWall(27.5, 13.8, 28.6, 1.6);
  addHqWall(84.5, 13.8, 28.6, 1.6);

  [[13.8, 13.8], [98.2, 13.8], [13.8, 98.2], [98.2, 98.2]].forEach(([bx, bz]) => {
    const bastion = new THREE.Mesh(new THREE.BoxGeometry(4.2, 11.5, 4.2), hqWallMat);
    bastion.position.set(bx, 5.8, bz);
    const crown = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.55, 4.6), hqNeonGold);
    crown.position.set(bx, 11.7, bz);
    scene.add(freezeStatic(bastion), freezeStatic(crown));
    colliders.push({ shape: 'box', minX: bx - 2.1, maxX: bx + 2.1, minZ: bz - 2.1, maxZ: bz + 2.1, maxY: 12 });
  });

  const gateHeader = new THREE.Mesh(new THREE.BoxGeometry(30.2, 1.8, 2.8), hqWallMat);
  gateHeader.position.set(56, 13.6, 13.8);
  const gateHeaderGlow = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.36, 3.0), hqNeonGold);
  gateHeaderGlow.position.set(56, 14.6, 13.8);
  scene.add(freezeStatic(gateHeader), freezeStatic(gateHeaderGlow));

  [-14, 14].forEach((ox) => {
    const px = 56 + ox;
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(2.4, 13.5, 2.4), hqWallMat);
    pylon.position.set(px, 6.8, 13.8);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 2.6), hqNeonCyan);
    glow.position.set(px, 13.5, 13.8);
    scene.add(freezeStatic(pylon), freezeStatic(glow));
    colliders.push({ shape: 'box', minX: px - 1.2, maxX: px + 1.2, minZ: 12.6, maxZ: 15.0, maxY: 14 });
  });
  const hqArchSign = createDoubleSidedSign(26, 4.8, 'NEON VICE HQ ESTATE', 'CLOSED COMPOUND • DEALERSHIP [B] • HELIPAD', '#090e1c', '#0c4a6e', '#00f0ff');
  hqArchSign.position.set(56, 11.4, 13.8);
  scene.add(freezeStatic(hqArchSign));

  const hqMat = new THREE.MeshStandardMaterial({ map: cityTexes[2], color: 0x38bdf8, roughness: 0.2, metalness: 0.65 });
  const hqBase = new THREE.Mesh(new THREE.BoxGeometry(38, 36, 18), hqMat);
  hqBase.position.set(56, 18, 83);
  const hqUpper = new THREE.Mesh(new THREE.BoxGeometry(26, 26, 14), hqMat);
  hqUpper.position.set(56, 49, 83);
  const hqHalo1 = new THREE.Mesh(new THREE.TorusGeometry(17, 0.48, 8, 28), hqNeonCyan);
  hqHalo1.rotation.x = Math.PI / 2;
  hqHalo1.position.set(56, 36.2, 83);
  const hqHalo2 = new THREE.Mesh(new THREE.TorusGeometry(14, 0.45, 8, 28), hqNeonPink);
  hqHalo2.rotation.x = Math.PI / 2;
  hqHalo2.position.set(56, 56, 83);
  const hqTowerSign = createDoubleSidedSign(24, 5.0, 'CITADEL HQ', 'ROOFTOP HELIPAD ELEVATOR [E]', '#090e1c', '#134e4a', '#00f0ff');
  hqTowerSign.position.set(56, 11.5, 73.7);
  scene.add(freezeStatic(hqBase), freezeStatic(hqUpper), freezeStatic(hqHalo1), freezeStatic(hqHalo2), freezeStatic(hqTowerSign));

  addRooftopHelipad('HQ CITADEL HELIPAD', 56, 62, 83, 56, 70, 24, 14);

  const hqCol = { shape: 'box', minX: 37, maxX: 75, minZ: 74, maxZ: 92, maxY: 61.0 };
  colliders.push(hqCol);
  mapStructures.push({ minX: 13, maxX: 99, minZ: 13, maxZ: 99, color: 'rgba(0, 240, 255, 0.28)', label: '' });
  mapStructures.push({ ...hqCol, color: '#00f0ff', label: 'HQ' });

  const dealerBuilding = new THREE.Mesh(
    new THREE.BoxGeometry(14, 12, 26),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.65 })
  );
  dealerBuilding.position.set(22.5, 6.1, 70);
  const dealerTrim = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.6, 26.6), hqNeonGold);
  dealerTrim.position.set(22.5, 12.4, 70);
  const dealerRotunda = new THREE.Mesh(
    new THREE.CylinderGeometry(6.0, 6.8, 5.6, 14),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xb45309, emissiveIntensity: 0.35, roughness: 0.2 })
  );
  dealerRotunda.position.set(22.5, 15.5, 70);

  const dealerCanopy = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.4, 13.0), hqWallMat);
  dealerCanopy.position.set(31.5, 6.2, 49.5);
  const dealerCanopyGlow = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.2, 13.2), hqNeonGold);
  dealerCanopyGlow.position.set(31.5, 6.52, 49.5);

  const dealerSign = createDoubleSidedSign(18, 4.4, 'HQ DEALERSHIP', 'STAND ON GOLD PAD & PRESS [B]', '#18181b', '#b45309', '#facc15');
  dealerSign.position.set(30.0, 9.2, 70);
  dealerSign.rotation.y = Math.PI / 2;
  scene.add(freezeStatic(dealerBuilding), freezeStatic(dealerRotunda), freezeStatic(dealerTrim), freezeStatic(dealerCanopy), freezeStatic(dealerCanopyGlow), freezeStatic(dealerSign));

  const dealerCol = { shape: 'box', minX: 15.5, maxX: 29.5, minZ: 57, maxZ: 83, maxY: 20 };
  colliders.push(dealerCol);
  mapStructures.push({ ...dealerCol, color: '#facc15', label: 'GAR' });

  const garagePad = new THREE.Mesh(
    new THREE.RingGeometry(4.2, 5.2, 24),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  garagePad.rotation.x = -Math.PI / 2;
  garagePad.position.set(garagePos.x, 0.17, garagePos.z);
  scene.add(freezeStatic(garagePad));

  [24, 36, 48, 60, 72].forEach((bz) => {
    const bay = createParkingSlotPad(0x00f0ff, 12.2, 8.6, false);
    bay.position.set(88, 0.165, bz);
    scene.add(freezeStatic(bay));
  });
  [24, 36].forEach((bz) => {
    const bay = createParkingSlotPad(0x00f0ff, 12.2, 8.6, false);
    bay.position.set(24, 0.165, bz);
    scene.add(freezeStatic(bay));
  });
  [40, 48, 56.5, 65, 73].forEach((bx) => {
    const bay = createParkingSlotPad(0x00f0ff, 7.4, 11.4, false);
    bay.position.set(bx, 0.165, 42);
    scene.add(freezeStatic(bay));
  });

  const planterSoilMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 });
  const hqTreeSpots = [
    [19, 19], [93, 19],
    [38, 66], [74, 66]
  ];
  const planterBoxInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.8, 0.7, 3.8), hqWallMat, hqTreeSpots.length);
  const planterSoilInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.3, 0.76, 3.3), planterSoilMat, hqTreeSpots.length);
  const planterTrimInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.92, 0.14, 3.92), hqNeonGreen, hqTreeSpots.length);
  hqTreeSpots.forEach(([tx, tz], i) => {
    dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
    dummy.position.set(tx, 0.45, tz); dummy.updateMatrix(); planterBoxInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(tx, 0.48, tz); dummy.updateMatrix(); planterSoilInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(tx, 0.82, tz); dummy.updateMatrix(); planterTrimInst.setMatrixAt(i, dummy.matrix);
  });
  [planterBoxInst, planterSoilInst, planterTrimInst].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true;
    scene.add(freezeStatic(inst));
  });

  // =========================================================================
  // 2. NORTH AUTO-LOGISTICS & PARKING-EXPANSION DEPOT (370m x 248m TIGHTENED)
  // =========================================================================
  const northStartPos = new THREE.Vector3(0, 0, -492);
  const northCargoZone = { minX: -185, maxX: 185, minZ: -718, maxZ: -470 };
  const cargoProps = {
    gantryTrolleys: [],
    hoists: [],
    weldSparks: [],
    beacons: []
  };

  const depotDeckTex = createParkingFloorTex();
  depotDeckTex.repeat.set(24, 16);
  const depotGround = new THREE.Mesh(
    new THREE.BoxGeometry(370, 0.4, 248),
    new THREE.MeshStandardMaterial({ map: depotDeckTex, color: 0x334155, roughness: 0.62, metalness: 0.18 })
  );
  depotGround.position.set(0, -0.17, -594);
  depotGround.receiveShadow = true;
  scene.add(freezeStatic(depotGround));

  const cargoHazardMat = new THREE.MeshStandardMaterial({ map: createHazardStripeTex(), roughness: 0.5 });
  const steelDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.72 });
  const steelFrameMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.68 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.72, metalness: 0.15 });
  const depotEmeraldMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
  const depotCyanMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
  const safetyNetMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.28, side: THREE.DoubleSide });

  const asphaltLaneMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
  const stagingPad = new THREE.Mesh(new THREE.PlaneGeometry(116, 48), asphaltLaneMat);
  stagingPad.rotation.x = -Math.PI / 2;
  stagingPad.position.set(0, 0.065, -514);
  const crossDrive = new THREE.Mesh(new THREE.PlaneGeometry(340, 18), asphaltLaneMat);
  crossDrive.rotation.x = -Math.PI / 2;
  crossDrive.position.set(0, 0.055, -576);
  scene.add(freezeStatic(stagingPad), freezeStatic(crossDrive));

  [-28, -14, 0, 14, 28].forEach((bx) => {
    const bay = createParkingSlotPad(0x10b981, 8.2, 11.4, false);
    bay.position.set(bx, 0.085, -522);
    scene.add(freezeStatic(bay));
  });

  const canopyRoof = new THREE.Mesh(new THREE.BoxGeometry(78, 0.8, 18), steelDarkMat);
  canopyRoof.position.set(0, 12.2, -522);
  const canopyTrimF = new THREE.Mesh(new THREE.BoxGeometry(78.4, 0.45, 0.5), depotEmeraldMat);
  canopyTrimF.position.set(0, 11.9, -513);
  const canopyTrimB = new THREE.Mesh(new THREE.BoxGeometry(78.4, 0.45, 0.5), depotCyanMat);
  canopyTrimB.position.set(0, 11.9, -531);
  const shedSign = createDoubleSidedSign(36, 5.4, 'NORTH AUTO-PARKING DEPOT', 'DELIVER 3 SUPERCAR ORDERS • PRESS [E]', '#090e1c', '#064e3b', '#10b981');
  shedSign.position.set(0, 15.6, -512.7);
  scene.add(freezeStatic(canopyRoof), freezeStatic(canopyTrimF), freezeStatic(canopyTrimB), freezeStatic(shedSign));

  [-38, -19, 19, 38].forEach((px) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(1.1, 12.2, 1.1), steelFrameMat);
    post.position.set(px, 6.1, -530.5);
    scene.add(freezeStatic(post));
  });

  {
    const tx = 0, tz = -660;
    const tW = 92, tD = 52;
    const fH = 10.0;
    const floorsBuilt = 4;
    const totalTowerH = floorsBuilt * fH;

    const foundation = new THREE.Mesh(new THREE.BoxGeometry(tW + 6, 0.8, tD + 6), concreteMat);
    foundation.position.set(tx, 0.4, tz);
    scene.add(freezeStatic(foundation));

    const wingFacadeMat = new THREE.MeshStandardMaterial({ map: createGarageFacadeTex('#10b981'), roughness: 0.4, metalness: 0.45 });
    for (let f = 1; f <= 3; f++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(tW, 0.85, tD), concreteMat);
      slab.position.set(tx, f * fH, tz);
      const parapetF = new THREE.Mesh(new THREE.BoxGeometry(tW, 2.2, 1.0), wingFacadeMat);
      parapetF.position.set(tx, f * fH + 1.1, tz + tD / 2 - 0.5);
      const parapetB = new THREE.Mesh(new THREE.BoxGeometry(tW, 2.2, 1.0), wingFacadeMat);
      parapetB.position.set(tx, f * fH + 1.1, tz - tD / 2 + 0.5);
      scene.add(freezeStatic(slab), freezeStatic(parapetF), freezeStatic(parapetB));

      if (f === 3) {
        const netF = new THREE.Mesh(new THREE.PlaneGeometry(tW - 2, fH * 0.72), safetyNetMat);
        netF.position.set(tx, f * fH + fH * 0.48, tz + tD / 2 + 0.25);
        cargoDetailGroup.add(freezeStatic(netF));
      }
    }

    const core = new THREE.Mesh(new THREE.BoxGeometry(18, totalTowerH + 10, 16), steelDarkMat);
    core.position.set(tx, (totalTowerH + 10) / 2, tz);
    scene.add(freezeStatic(core));

    const colCoords = [];
    for (let cx = -42; cx <= 42; cx += 14) {
      colCoords.push([tx + cx, tz - 23]);
      colCoords.push([tx + cx, tz + 23]);
    }
    const steelColInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.3, totalTowerH + 8, 1.3), steelFrameMat, colCoords.length);
    colCoords.forEach(([px, pz], i) => {
      dummy.position.set(px, (totalTowerH + 8) / 2, pz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      steelColInst.setMatrixAt(i, dummy.matrix);
    });
    steelColInst.instanceMatrix.needsUpdate = true;
    scene.add(freezeStatic(steelColInst));

    [-23, 0, 23].forEach((oz) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(tW + 2, 1.3, 1.3), steelFrameMat);
      beam.position.set(tx, totalTowerH + 6, tz + oz);
      cargoDetailGroup.add(freezeStatic(beam));
    });

    const hoistMast = new THREE.Mesh(new THREE.BoxGeometry(1.5, totalTowerH + 6, 1.5), steelFrameMat);
    hoistMast.position.set(tx - 20, (totalTowerH + 6) / 2, tz + tD / 2 + 2.2);
    cargoDetailGroup.add(freezeStatic(hoistMast));

    const hoistCage = new THREE.Group();
    hoistCage.position.set(tx - 20, 8, tz + tD / 2 + 4.2);
    const cageFloor = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.45, 4.0), steelDarkMat);
    const cageFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 4.4, 3.8), safetyNetMat);
    cageFrame.position.y = 2.3;
    const cageRoof = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 4.2), depotCyanMat);
    cageRoof.position.y = 4.6;
    const cageLight = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), depotEmeraldMat);
    cageLight.position.set(0, 5.2, 0);
    hoistCage.add(cageFloor, cageFrame, cageRoof, cageLight);
    cargoDetailGroup.add(hoistCage);
    cargoProps.hoists.push({ mesh: hoistCage, minY: 2.5, maxY: totalTowerH - 3.5, speed: 0.44, phase: 0 });

    const sparkGeo = new THREE.OctahedronGeometry(1.3, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xbae6fd });
    [[-26, totalTowerH + 5.5, tz + 23], [16, totalTowerH + 5.5, tz + 23], [36, 3 * fH + 1.5, tz + 23]].forEach(([sx, sy, sz], idx) => {
      const sp = new THREE.Mesh(sparkGeo, sparkMat);
      sp.position.set(sx, sy, sz);
      cargoDetailGroup.add(sp);
      cargoProps.weldSparks.push({ mesh: sp, phase: idx * 2.1 });
    });

    const towerBanner = createDoubleSidedSign(48, 7.0, 'PARKING EXPANSION TOWER', 'AUTOMATED MULTI-DECK CONSTRUCTION', '#090e1c', '#064e3b', '#38bdf8');
    towerBanner.position.set(tx + 12, 16, tz + tD / 2 + 0.8);
    cargoDetailGroup.add(freezeStatic(towerBanner));

    colliders.push({ shape: 'box', minX: tx - tW / 2 - 2, maxX: tx + tW / 2 + 2, minZ: tz - tD / 2 - 2, maxZ: tz + tD / 2 + 5, maxY: totalTowerH + 12 });
    mapStructures.push({ minX: tx - tW / 2, maxX: tx + tW / 2, minZ: tz - tD / 2, maxZ: tz + tD / 2, color: '#10b981', label: 'CRG' });
  }

  const tankerColors = [
    { body: 0x0284c7, band: 0x38bdf8 },
    { body: 0x059669, band: 0x34d399 },
    { body: 0x0d9488, band: 0x2dd4bf },
    { body: 0x1d4ed8, band: 0x60a5fa }
  ];
  const tankerBodyMats = tankerColors.map((c) => new THREE.MeshStandardMaterial({ color: c.body, roughness: 0.28, metalness: 0.65 }));
  const tankerBandMats = tankerColors.map((c) => new THREE.MeshBasicMaterial({ color: c.band }));

  const vTankPositions = [
    [114, -692, 0], [144, -692, 1], [170, -692, 2],
    [114, -646, 1], [144, -646, 3], [170, -646, 0]
  ];
  vTankPositions.forEach(([tx, tz, ci], idx) => {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, 24, 16), tankerBodyMats[ci]);
    tank.position.set(tx, 12, tz);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(9.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), tankerBodyMats[ci]);
    dome.position.set(tx, 24, tz);
    const band1 = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 9.4, 1.4, 16), tankerBandMats[ci]);
    band1.position.set(tx, 19.5, tz);
    const band2 = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 9.4, 0.9, 16), steelDarkMat);
    band2.position.set(tx, 6.0, tz);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.75, 8, 8), idx % 2 === 0 ? depotCyanMat : depotEmeraldMat);
    beacon.position.set(tx, 33.4, tz);
    scene.add(freezeStatic(tank), freezeStatic(dome), freezeStatic(band1), freezeStatic(band2));
    cargoDetailGroup.add(beacon);
    cargoProps.beacons.push({ mesh: beacon, phase: idx * 1.1 });
    colliders.push({ shape: 'circle', cx: tx, cz: tz, r: 9.8, minX: tx - 9.8, maxX: tx + 9.8, minZ: tz - 9.8, maxZ: tz + 9.8, maxY: 32 });
  });

  [-692, -646].forEach((pz) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 58, 10), steelFrameMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(142, 21.5, pz);
    cargoDetailGroup.add(freezeStatic(pipe));
  });
  [114, 144, 170].forEach((px) => {
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.5, 46), steelDarkMat);
    bridge.position.set(px, 24.4, -669);
    cargoDetailGroup.add(freezeStatic(bridge));
  });

  const hTankGeo = new THREE.CylinderGeometry(5.2, 5.2, 26, 14);
  hTankGeo.rotateZ(Math.PI / 2);
  const hTankBandGeo = new THREE.CylinderGeometry(5.38, 5.38, 1.8, 14);
  hTankBandGeo.rotateZ(Math.PI / 2);

  [
    [122, -536, 0], [162, -536, 1],
    [122, -504, 2], [162, -504, 3]
  ].forEach(([hx, hz, ci]) => {
    const cyl = new THREE.Mesh(hTankGeo, tankerBodyMats[ci]);
    cyl.position.set(hx, 6.8, hz);
    const band = new THREE.Mesh(hTankBandGeo, tankerBandMats[ci]);
    band.position.set(hx, 6.8, hz);
    const legL = new THREE.Mesh(new THREE.BoxGeometry(2.4, 4.2, 8.6), concreteMat);
    legL.position.set(hx - 8.5, 2.1, hz);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(2.4, 4.2, 8.6), concreteMat);
    legR.position.set(hx + 8.5, 2.1, hz);
    scene.add(freezeStatic(cyl), freezeStatic(band), freezeStatic(legL), freezeStatic(legR));
    colliders.push({ shape: 'box', minX: hx - 13.8, maxX: hx + 13.8, minZ: hz - 5.8, maxZ: hz + 5.8, maxY: 12.5 });
  });

  const containerMats = [
    new THREE.MeshStandardMaterial({ map: createContainerTex('#0369a1', '#38bdf8'), roughness: 0.45, metalness: 0.3 }),
    new THREE.MeshStandardMaterial({ map: createContainerTex('#047857', '#34d399'), roughness: 0.45, metalness: 0.3 }),
    new THREE.MeshStandardMaterial({ map: createContainerTex('#0f766e', '#2dd4bf'), roughness: 0.45, metalness: 0.3 }),
    new THREE.MeshStandardMaterial({ map: createContainerTex('#1e3a8a', '#60a5fa'), roughness: 0.45, metalness: 0.3 })
  ];

  const containerStacks = [
    { x: -166, z: -690, levels: 2, mat: 0 },
    { x: -150, z: -690, levels: 2, mat: 1 },
    { x: -116, z: -690, levels: 2, mat: 2 },
    { x: -166, z: -640, levels: 2, mat: 3 },
    { x: -150, z: -640, levels: 1, mat: 0 },
    { x: -116, z: -640, levels: 2, mat: 1 },
    { x: -166, z: -536, levels: 2, mat: 2 },
    { x: -150, z: -536, levels: 2, mat: 0 },
    { x: -116, z: -536, levels: 2, mat: 3 },
    { x: -166, z: -502, levels: 1, mat: 1 },
    { x: -116, z: -502, levels: 2, mat: 0 }
  ];
  containerStacks.forEach((st) => {
    for (let lv = 0; lv < st.levels; lv++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.6, 17.5), containerMats[(st.mat + lv) % containerMats.length]);
      box.position.set(st.x, 2.3 + lv * 4.65, st.z);
      scene.add(freezeStatic(box));
    }
    colliders.push({
      shape: 'box',
      minX: st.x - 4.3, maxX: st.x + 4.3,
      minZ: st.z - 9.0, maxZ: st.z + 9.0,
      maxY: st.levels * 4.8
    });
  });

  [-666, -520].forEach((gz, idx) => {
    const gx = -140;
    const spanW = 72;
    const gH = 26;

    [[-spanW / 2, -14], [spanW / 2, -14], [-spanW / 2, 14], [spanW / 2, 14]].forEach(([ox, oz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(2.0, gH, 2.0), steelFrameMat);
      leg.position.set(gx + ox, gH / 2, gz + oz);
      cargoDetailGroup.add(freezeStatic(leg));
    });
    const beamN = new THREE.Mesh(new THREE.BoxGeometry(spanW + 6, 2.4, 2.2), steelDarkMat);
    beamN.position.set(gx, gH + 1.0, gz - 14);
    const beamS = new THREE.Mesh(new THREE.BoxGeometry(spanW + 6, 2.4, 2.2), steelDarkMat);
    beamS.position.set(gx, gH + 1.0, gz + 14);
    const trimBar = new THREE.Mesh(new THREE.BoxGeometry(spanW + 6, 0.5, 0.5), idx === 0 ? depotCyanMat : depotEmeraldMat);
    trimBar.position.set(gx, gH + 2.3, gz + 15.2);
    cargoDetailGroup.add(freezeStatic(beamN), freezeStatic(beamS), freezeStatic(trimBar));

    const trolley = new THREE.Group();
    trolley.position.set(gx, gH - 0.2, gz);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.6, 30), steelFrameMat);
    const cables = new THREE.Mesh(new THREE.BoxGeometry(0.4, 8.5, 9.0), depotCyanMat);
    cables.position.y = -4.8;
    const loadBox = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.4, 17.0), containerMats[idx % 2]);
    loadBox.position.y = -10.8;
    trolley.add(bridge, cables, loadBox);
    cargoDetailGroup.add(trolley);
    cargoProps.gantryTrolleys.push({ mesh: trolley, baseX: gx, range: 24, speed: 0.55, phase: idx * Math.PI });
  });

  // --- 3. GRAND 84m x 84m MULTI-FLOOR PARKING COMPLEXES ---
  const lightPoolTex = createLightPoolTex();
  const sharedParkingMats = {
    deckMat: new THREE.MeshStandardMaterial({ map: createParkingFloorTex(), roughness: 0.58, metalness: 0.16 }),
    pillarMat: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.45 }),
    hazardMat: cargoHazardMat,
    ledStripMat: new THREE.MeshBasicMaterial({ color: 0xe0f2fe }),
    ledHousingMat: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.7 }),
    barrierMat: new THREE.MeshBasicMaterial({ map: createBarrierTex() }),
    glowPoolMat: new THREE.MeshBasicMaterial({
      map: lightPoolTex, color: 0xbae6fd, transparent: true, opacity: 0.22,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
  };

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
    openSide: 'south', bannerTitle: 'EMERALD GRAND PARKING', bannerSub: 'PARK CAR IN OPEN GREEN BAY'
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
      name: 'EMERALD GRAND PARKING (LEVEL 1)',
      pos: stage1Garage.slotPos,
      color: 0x22c55e,
      fromCargoPath: [
        new THREE.Vector3(0, 0.28, -514),
        new THREE.Vector3(0, 0.28, -460),
        new THREE.Vector3(0, 0.28, -54),
        new THREE.Vector3(stage1Garage.aisleX, 0.28, -54),
        new THREE.Vector3(stage1Garage.aisleX, 0.28, stage1Garage.slotPos.z),
        stage1Garage.slotPos.clone().add(new THREE.Vector3(0, 0.28, 0))
      ],
      fixedPath: [
        new THREE.Vector3(0, 0.28, -514),
        new THREE.Vector3(0, 0.28, -54),
        new THREE.Vector3(stage1Garage.aisleX, 0.28, -54),
        new THREE.Vector3(stage1Garage.aisleX, 0.28, stage1Garage.slotPos.z),
        stage1Garage.slotPos.clone().add(new THREE.Vector3(0, 0.28, 0))
      ]
    },
    {
      name: 'AIRPORT SKY-DECK (LEVEL 2)',
      pos: stage2Garage.slotPos,
      color: 0x22c55e,
      fromCargoPath: [
        new THREE.Vector3(0, 0.28, -514),
        new THREE.Vector3(0, 0.28, -460),
        new THREE.Vector3(0, 0.28, 0),
        new THREE.Vector3(432, 0.28, 0),
        new THREE.Vector3(stage2Garage.ramp1X, 0.28, 0),
        new THREE.Vector3(stage2Garage.ramp1X, 0.30, stage2Garage.ramp1ZStart),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.30, stage2Garage.slotPos.z),
        stage2Garage.slotPos.clone().add(new THREE.Vector3(0, 0.30, 0))
      ],
      fixedPath: [
        stage1Garage.slotPos.clone().add(new THREE.Vector3(0, 0.28, 0)),
        new THREE.Vector3(stage1Garage.aisleX, 0.28, stage1Garage.slotPos.z),
        new THREE.Vector3(stage1Garage.aisleX, 0.28, -54),
        new THREE.Vector3(432, 0.28, -54),
        new THREE.Vector3(432, 0.28, 0),
        new THREE.Vector3(stage2Garage.ramp1X, 0.28, 0),
        new THREE.Vector3(stage2Garage.ramp1X, 0.30, stage2Garage.ramp1ZStart),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.30, stage2Garage.slotPos.z),
        stage2Garage.slotPos.clone().add(new THREE.Vector3(0, 0.30, 0))
      ]
    },
    {
      name: 'MAGENTA VIP TOWER (LEVEL 3)',
      pos: stage3Garage.slotPos,
      color: 0x22c55e,
      fromCargoPath: [
        new THREE.Vector3(0, 0.28, -514),
        new THREE.Vector3(0, 0.28, -460),
        new THREE.Vector3(0, 0.28, 108),
        new THREE.Vector3(stage3Garage.ramp1X, 0.28, 108),
        new THREE.Vector3(stage3Garage.ramp1X, 0.30, stage3Garage.ramp1ZStart),
        new THREE.Vector3(stage3Garage.ramp1X, stage3Garage.floorH + 0.30, stage3Garage.ramp1ZEnd),
        new THREE.Vector3(stage3Garage.ramp1X, stage3Garage.floorH + 0.30, stage3Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH + 0.30, stage3Garage.ramp2ZStart + 10),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH + 0.30, stage3Garage.ramp2ZStart),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH * 2 + 0.30, stage3Garage.ramp2ZEnd),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH * 2 + 0.30, stage3Garage.ramp2ZEnd - 10),
        new THREE.Vector3(stage3Garage.aisleX, stage3Garage.floorH * 2 + 0.30, stage3Garage.ramp2ZEnd - 10),
        new THREE.Vector3(stage3Garage.aisleX, stage3Garage.floorH * 2 + 0.30, stage3Garage.slotPos.z),
        stage3Garage.slotPos.clone().add(new THREE.Vector3(0, 0.30, 0))
      ],
      fixedPath: [
        stage2Garage.slotPos.clone().add(new THREE.Vector3(0, 0.30, 0)),
        new THREE.Vector3(stage2Garage.aisleX, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage2Garage.ramp1X, stage2Garage.floorH + 0.30, stage2Garage.ramp1ZEnd),
        new THREE.Vector3(stage2Garage.ramp1X, 0.30, stage2Garage.ramp1ZStart),
        new THREE.Vector3(stage2Garage.ramp1X, 0.28, 0),
        new THREE.Vector3(0, 0.28, 0),
        new THREE.Vector3(0, 0.28, 108),
        new THREE.Vector3(stage3Garage.ramp1X, 0.28, 108),
        new THREE.Vector3(stage3Garage.ramp1X, 0.30, stage3Garage.ramp1ZStart),
        new THREE.Vector3(stage3Garage.ramp1X, stage3Garage.floorH + 0.30, stage3Garage.ramp1ZEnd),
        new THREE.Vector3(stage3Garage.ramp1X, stage3Garage.floorH + 0.30, stage3Garage.ramp1ZEnd + 10),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH + 0.30, stage3Garage.ramp2ZStart + 10),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH + 0.30, stage3Garage.ramp2ZStart),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH * 2 + 0.30, stage3Garage.ramp2ZEnd),
        new THREE.Vector3(stage3Garage.ramp2X, stage3Garage.floorH * 2 + 0.30, stage3Garage.ramp2ZEnd - 10),
        new THREE.Vector3(stage3Garage.aisleX, stage3Garage.floorH * 2 + 0.30, stage3Garage.ramp2ZEnd - 10),
        new THREE.Vector3(stage3Garage.aisleX, stage3Garage.floorH * 2 + 0.30, stage3Garage.slotPos.z),
        stage3Garage.slotPos.clone().add(new THREE.Vector3(0, 0.30, 0))
      ]
    }
  ];

  const deliveryTargetGroup = new THREE.Group();
  const deliveryRing = new THREE.Mesh(
    new THREE.RingGeometry(5.6, 7.6, 32),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, transparent: true, opacity: 0.94, fog: false })
  );
  deliveryRing.rotation.x = -Math.PI / 2;

  const deliveryInnerRing = new THREE.Mesh(
    new THREE.RingGeometry(3.2, 4.4, 24),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.85, fog: false })
  );
  deliveryInnerRing.rotation.x = -Math.PI / 2;
  deliveryInnerRing.position.y = 0.06;

  const deliveryBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(4.4, 5.8, 95, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false, fog: false })
  );
  deliveryBeacon.position.y = 47.5;

  const deliverySkyHalo = new THREE.Mesh(
    new THREE.TorusGeometry(8.5, 0.9, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.94, fog: false })
  );
  deliverySkyHalo.rotation.x = Math.PI / 2;
  deliverySkyHalo.position.y = 38;

  deliveryTargetGroup.add(deliveryRing, deliveryInnerRing, deliveryBeacon, deliverySkyHalo);
  deliveryTargetGroup.visible = false;
  scene.add(deliveryTargetGroup);

  const trailTex = createTrailChevronTex();
  const trailMat = new THREE.MeshBasicMaterial({
    map: trailTex,
    transparent: true,
    opacity: 0.96,
    side: THREE.DoubleSide,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -5
  });
  const trailMesh = new THREE.Mesh(new THREE.BufferGeometry(), trailMat);
  trailMesh.frustumCulled = false;
  trailMesh.renderOrder = 4;
  trailMesh.visible = false;
  scene.add(trailMesh);

  const deliveryTrailWallsMat = new THREE.MeshBasicMaterial({
    color: 0x4ade80,
    transparent: true,
    opacity: 0.95,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const deliveryTrailWallsMesh = new THREE.Mesh(new THREE.BufferGeometry(), deliveryTrailWallsMat);
  deliveryTrailWallsMesh.frustumCulled = false;
  deliveryTrailWallsMesh.renderOrder = 5;
  deliveryTrailWallsMesh.visible = false;
  scene.add(deliveryTrailWallsMesh);

  let activeTrailWaypoints = [];
  let activeDeliveryCurve = null;

  function buildFixedStageTrail(pts) {
    activeTrailWaypoints = pts;
    if (!pts || pts.length < 2) {
      trailMesh.visible = false;
      deliveryTrailWallsMesh.visible = false;
      activeDeliveryCurve = null;
      return;
    }

    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.25);
    activeDeliveryCurve = curve;
    const totalLen = Math.max(10, curve.getLength());
    const segs = Math.min(240, Math.max(48, Math.ceil(totalLen / 5.5)));
    const halfW = 2.7;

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

      const v = (t * totalLen) / 6.5;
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
    geo.computeBoundingSphere();
    trailMesh.geometry = geo;
    trailMesh.visible = true;
    deliveryTrailWallsMesh.visible = false;
  }

  function setDeliveryStageMarker(stageIdx, fromCargo = true) {
    if (stageIdx < 0 || stageIdx >= deliveryStages.length) {
      deliveryTargetGroup.visible = false;
      trailMesh.visible = false;
      deliveryTrailWallsMesh.visible = false;
      activeDeliveryCurve = null;
      activeTrailWaypoints = [];
      return;
    }
    const st = deliveryStages[stageIdx];
    deliveryTargetGroup.position.set(st.pos.x, st.pos.y + 0.22, st.pos.z);
    deliveryRing.material.color.setHex(0x22c55e);
    deliveryBeacon.material.color.setHex(0x22c55e);
    deliverySkyHalo.material.color.setHex(0x22c55e);
    deliveryTargetGroup.visible = true;
    buildFixedStageTrail(fromCargo && st.fromCargoPath ? st.fromCargoPath : st.fixedPath);
  }
    // --- 4. NEON VICE GRAND PRIX STADIUM (WEST) — 14-TURN WIDE CIRCUIT + SOLID ANTI-CHEAT BORDERS ---
  const trackApron = new THREE.Mesh(
    new THREE.BoxGeometry(820, 0.4, 960),
    new THREE.MeshStandardMaterial({ color: 0x090d1a, roughness: 0.85, metalness: 0.15 })
  );
  trackApron.position.set(-892, -0.19, 0);
  scene.add(freezeStatic(trackApron));

  const raceTrackCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-595, 0,  160),
    new THREE.Vector3(-595, 0, -150),
    new THREE.Vector3(-650, 0, -355),
    new THREE.Vector3(-820, 0, -395),
    new THREE.Vector3(-945, 0, -270),
    new THREE.Vector3(-1090, 0, -375),
    new THREE.Vector3(-1220, 0, -230),
    new THREE.Vector3(-1225, 0,   20),
    new THREE.Vector3(-1075, 0,  130),
    new THREE.Vector3(-1200, 0,  295),
    new THREE.Vector3(-1020, 0,  395),
    new THREE.Vector3(-835, 0,  310),
    new THREE.Vector3(-675, 0,  390),
    new THREE.Vector3(-595, 0,  290)
  ], true, 'catmullrom', 0.48);

  const TRACK_WIDTH = 44;
  const TRACK_SEGMENTS = 180;
  const raceRoadTex = createRaceTrackTex();
  raceRoadTex.anisotropy = maxAniso;

  const trackAsphalt = new THREE.Mesh(
    createCurvedRibbonGeo(raceTrackCurve, TRACK_WIDTH, TRACK_SEGMENTS, 0.085),
    new THREE.MeshStandardMaterial({ map: raceRoadTex, roughness: 0.38, metalness: 0.25 })
  );
  scene.add(freezeStatic(trackAsphalt));

  const isOuterPaddockGap = (x, z) => x > -582 && z > -24 && z < 104;

  const borderBaseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42, metalness: 0.72 });
  const innerNeonMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const outerNeonMat = new THREE.MeshBasicMaterial({ color: 0xff2a85 });
  const borderOffset = TRACK_WIDTH / 2 + 0.9;

  const innerBarrierBase = new THREE.Mesh(
    createContinuousNeonWallGeo(raceTrackCurve, -borderOffset, 1.0, 0.72, TRACK_SEGMENTS, 0.08),
    borderBaseMat
  );
  const innerBarrierNeon = new THREE.Mesh(
    createContinuousNeonWallGeo(raceTrackCurve, -borderOffset, 0.56, 0.38, TRACK_SEGMENTS, 0.80),
    innerNeonMat
  );
  const outerBarrierBase = new THREE.Mesh(
    createContinuousNeonWallGeo(raceTrackCurve, borderOffset, 1.0, 0.72, TRACK_SEGMENTS, 0.08, isOuterPaddockGap),
    borderBaseMat
  );
  const outerBarrierNeon = new THREE.Mesh(
    createContinuousNeonWallGeo(raceTrackCurve, borderOffset, 0.56, 0.38, TRACK_SEGMENTS, 0.80, isOuterPaddockGap),
    outerNeonMat
  );
  scene.add(
    freezeStatic(innerBarrierBase), freezeStatic(innerBarrierNeon),
    freezeStatic(outerBarrierBase), freezeStatic(outerBarrierNeon)
  );

  const trackWallSegments = [];
  const trackCenterSamples = [];
  const wallUp = new THREE.Vector3(0, 1, 0);
  const COLLIDER_SEGS = 150;
  const innerPts = [];
  const outerPts = [];

  for (let i = 0; i < COLLIDER_SEGS; i++) {
    const t = i / COLLIDER_SEGS;
    const pt = raceTrackCurve.getPointAt(t);
    const tan = raceTrackCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, wallUp).normalize();

    trackCenterSamples.push({ x: pt.x, z: pt.z, rx: right.x, rz: right.z });
    innerPts.push({ x: pt.x - right.x * borderOffset, z: pt.z - right.z * borderOffset });
    outerPts.push({ x: pt.x + right.x * borderOffset, z: pt.z + right.z * borderOffset });
  }

  for (let i = 0; i < COLLIDER_SEGS; i++) {
    const next = (i + 1) % COLLIDER_SEGS;
    const ia = innerPts[i], ib = innerPts[next];
    trackWallSegments.push({
      ax: ia.x, az: ia.z, bx: ib.x, bz: ib.z,
      minX: Math.min(ia.x, ib.x) - 1.0, maxX: Math.max(ia.x, ib.x) + 1.0,
      minZ: Math.min(ia.z, ib.z) - 1.0, maxZ: Math.max(ia.z, ib.z) + 1.0,
      halfThick: 0.75
    });

    const oa = outerPts[i], ob = outerPts[next];
    const midX = (oa.x + ob.x) * 0.5;
    const midZ = (oa.z + ob.z) * 0.5;
    if (!isOuterPaddockGap(midX, midZ)) {
      trackWallSegments.push({
        ax: oa.x, az: oa.z, bx: ob.x, bz: ob.z,
        minX: Math.min(oa.x, ob.x) - 1.0, maxX: Math.max(oa.x, ob.x) + 1.0,
        minZ: Math.min(oa.z, ob.z) - 1.0, maxZ: Math.max(oa.z, ob.z) + 1.0,
        halfThick: 0.75
      });
    }
  }
  colliders.trackWalls = trackWallSegments;

  function constrainToRaceTrack(pos, car) {
    let bestIdx = 0;
    let bestDistSq = Infinity;
    for (let i = 0; i < trackCenterSamples.length; i++) {
      const s = trackCenterSamples[i];
      const dx = pos.x - s.x;
      const dz = pos.z - s.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIdx = i;
      }
    }
    const s = trackCenterSamples[bestIdx];
    const dx = pos.x - s.x;
    const dz = pos.z - s.z;
    const lateral = dx * s.rx + dz * s.rz;
    const maxLat = TRACK_WIDTH / 2 - 2.3;
    if (Math.abs(lateral) > maxLat) {
      const excess = lateral - Math.sign(lateral) * maxLat;
      pos.x -= s.rx * excess;
      pos.z -= s.rz * excess;
      if (car && Math.abs(car.speed) > 12) car.speed *= 0.92;
    }
  }

  const innerEdgeGlow = new THREE.Mesh(
    createCurvedRibbonGeo(raceTrackCurve, TRACK_WIDTH + 3.6, TRACK_SEGMENTS, 0.055),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.55 })
  );
  trackDetailGroup.add(freezeStatic(innerEdgeGlow));

  const raceStartPos = raceTrackCurve.getPointAt(0);
  const raceStartTan = raceTrackCurve.getTangentAt(0).normalize();
  const raceStartYaw = Math.atan2(raceStartTan.x, raceStartTan.z);

  const startArch = new THREE.Mesh(
    new THREE.TorusGeometry(24, 1.05, 8, 32, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0xff2a85 })
  );
  startArch.position.copy(raceStartPos);
  startArch.rotation.y = raceStartYaw;
  scene.add(freezeStatic(startArch));

  const gpBanner = createDoubleSidedSign(34, 7.0, 'VICE GRAND PRIX STADIUM', 'GRAB CAR IN PADDOCK GARAGE • PRESS [E] ANYWHERE', '#090e1c', '#be185d', '#facc15');
  gpBanner.position.set(raceStartPos.x, 22, raceStartPos.z);
  gpBanner.rotation.y = raceStartYaw;
  trackDetailGroup.add(freezeStatic(gpBanner));

  const archFrostMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const archVolcanoMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
  const archCrystalMat = new THREE.MeshBasicMaterial({ color: 0xff2a85 });
  const archOasisMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const trackArchGeo = new THREE.TorusGeometry(24, 0.7, 8, 28, Math.PI);

  [
    { t: 0.14, mat: archFrostMat }, { t: 0.25, mat: archFrostMat },
    { t: 0.37, mat: archVolcanoMat }, { t: 0.49, mat: archVolcanoMat },
    { t: 0.62, mat: archCrystalMat }, { t: 0.73, mat: archCrystalMat },
    { t: 0.85, mat: archOasisMat }, { t: 0.93, mat: archOasisMat }
  ].forEach(({ t, mat }) => {
    const pt = raceTrackCurve.getPointAt(t);
    const tan = raceTrackCurve.getTangentAt(t).normalize();
    const arch = new THREE.Mesh(trackArchGeo, mat);
    arch.position.copy(pt);
    arch.rotation.y = Math.atan2(tan.x, tan.z);
    trackDetailGroup.add(freezeStatic(arch));
  });

  // --- GRAND PRIX PADDOCK CAR GARAGE ---
  const raceGaragePos = new THREE.Vector3(-516, 0.16, 78);
  const raceGarageYaw = -Math.PI / 2;
  {
    const gx = raceGaragePos.x;
    const gz = raceGaragePos.z;
    const gW = 22, gD = 26, gH = 9.5;
    const garWallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.62 });
    const garFloorMat = new THREE.MeshStandardMaterial({ map: createParkingFloorTex(), roughness: 0.5, metalness: 0.25 });
    const garRoofMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.75 });
    const garCyan = neonTrimMats[0];
    const garGold = neonTrimMats[2];

    const floor = new THREE.Mesh(new THREE.BoxGeometry(gW + 10, 0.2, gD + 4), garFloorMat);
    floor.position.set(gx - 4, 0.04, gz);
    const bayPad = createParkingSlotPad(0x00f0ff, 12.6, 8.6, false);
    bayPad.position.set(gx, 0.16, gz);
    scene.add(freezeStatic(floor), freezeStatic(bayPad));

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.4, gH, gD), garWallMat);
    backWall.position.set(gx + gW / 2, gH / 2, gz);
    const northWall = new THREE.Mesh(new THREE.BoxGeometry(gW, gH, 1.4), garWallMat);
    northWall.position.set(gx, gH / 2, gz - gD / 2);
    const southWall = new THREE.Mesh(new THREE.BoxGeometry(gW, gH, 1.4), garWallMat);
    southWall.position.set(gx, gH / 2, gz + gD / 2);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(gW + 2.4, 1.1, gD + 2.4), garRoofMat);
    roof.position.set(gx - 0.5, gH + 0.55, gz);

    const lintelGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.55, gD + 1.4), garCyan);
    lintelGlow.position.set(gx - gW / 2 - 0.8, gH + 0.3, gz);
    const roofGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, gD + 2.4), garGold);
    roofGoldTrim.position.set(gx - gW / 2 - 1.6, gH + 1.1, gz);
    const garSign = createDoubleSidedSign(22, 4.4, 'PADDOCK CAR GARAGE', 'ENTER RACE CAR [F] • PRESS [E] TO RACE', '#090e1c', '#0c4a6e', '#00f0ff');
    garSign.position.set(gx - gW / 2 - 1.4, gH + 3.4, gz);
    garSign.rotation.y = -Math.PI / 2;

    scene.add(
      freezeStatic(backWall), freezeStatic(northWall), freezeStatic(southWall),
      freezeStatic(roof), freezeStatic(lintelGlow), freezeStatic(roofGoldTrim), freezeStatic(garSign)
    );

    colliders.push({ shape: 'box', minX: gx + gW / 2 - 0.8, maxX: gx + gW / 2 + 0.8, minZ: gz - gD / 2, maxZ: gz + gD / 2, maxY: gH + 2 });
    colliders.push({ shape: 'box', minX: gx - gW / 2, maxX: gx + gW / 2, minZ: gz - gD / 2 - 0.8, maxZ: gz - gD / 2 + 0.8, maxY: gH + 2 });
    colliders.push({ shape: 'box', minX: gx - gW / 2, maxX: gx + gW / 2, minZ: gz + gD / 2 - 0.8, maxZ: gz + gD / 2 + 0.8, maxY: gH + 2 });
    mapStructures.push({ minX: gx - gW / 2, maxX: gx + gW / 2, minZ: gz - gD / 2, maxZ: gz + gD / 2, color: '#00f0ff', label: 'PIT' });
  }

  // --- FULL 360° GRAND PRIX STADIUM ---
  const stadConcreteMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.45 });
  const stadSeatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.15 });
  const stadRoofMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.75 });
  const stadCyanMat = neonTrimMats[0];

  function buildStadiumGrandstand({ x, z, length, facing, accentHex, bannerTitle, bannerSub }) {
    const grp = new THREE.Group();
    grp.position.set(x, 0, z);
    if (facing === 'east') grp.rotation.y = Math.PI / 2;
    else if (facing === 'west') grp.rotation.y = -Math.PI / 2;
    else if (facing === 'north') grp.rotation.y = Math.PI;

    const accentMat = new THREE.MeshBasicMaterial({ color: accentHex });
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(length, 3.2, 2.0), stadConcreteMat);
    frontWall.position.set(0, 1.6, 11.5);
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.5, 0.5), accentMat);
    frontRail.position.set(0, 3.4, 12.4);
    grp.add(frontWall, frontRail);

    [
      { z:  7.5, y:  3.0, h:  6.0, d: 5.5, col: 0x0ea5e9 },
      { z:  2.0, y:  5.8, h: 11.6, d: 5.5, col: 0xff2a85 },
      { z: -3.5, y:  8.8, h: 17.6, d: 5.5, col: 0xfacc15 },
      { z: -9.0, y: 12.0, h: 24.0, d: 5.5, col: accentHex }
    ].forEach((tier) => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(length - 1, tier.h, tier.d), stadSeatMat);
      step.position.set(0, tier.y, tier.z);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(length - 1, 0.42, 0.42), new THREE.MeshBasicMaterial({ color: tier.col }));
      rail.position.set(0, tier.h + 0.25, tier.z + tier.d / 2);
      grp.add(step, rail);
    });

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(length + 2, 27, 2.2), stadConcreteMat);
    backWall.position.set(0, 13.5, -12.6);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(length + 3, 1.4, 26), stadRoofMat);
    canopy.position.set(0, 29.5, -0.5);
    canopy.rotation.x = 0.08;
    const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(length + 3, 0.75, 0.8), accentMat);
    canopyTrim.position.set(0, 28.4, 12.6);
    grp.add(backWall, canopy, canopyTrim);

    if (bannerTitle) {
      const sign = createDoubleSidedSign(Math.min(54, length * 0.42), 6.2, bannerTitle, bannerSub, '#090e1c', '#1e293b', `#${accentHex.toString(16).padStart(6, '0')}`);
      sign.position.set(0, 33.4, 11.8);
      grp.add(sign);
    }

    scene.add(freezeStatic(grp));

    const halfD = 13.5;
    const halfL = length / 2;
    const box = (facing === 'north' || facing === 'south')
      ? { shape: 'box', minX: x - halfL, maxX: x + halfL, minZ: z - halfD, maxZ: z + halfD, maxY: 32 }
      : { shape: 'box', minX: x - halfD, maxX: x + halfD, minZ: z - halfL, maxZ: z + halfL, maxY: 32 };
    colliders.push(box);
    mapStructures.push({ minX: box.minX, maxX: box.maxX, minZ: box.minZ, maxZ: box.maxZ, color: `#${accentHex.toString(16).padStart(6, '0')}`, label: '' });
  }

  buildStadiumGrandstand({ x: -1282, z: 0, length: 720, facing: 'east', accentHex: 0xff2a85, bannerTitle: 'NEON VICE GRAND PRIX ARENA', bannerSub: 'WEST APEX STAND • VOLCANO & CRYSTAL SECTORS' });
  buildStadiumGrandstand({ x: -892, z: -460, length: 640, facing: 'south', accentHex: 0x38bdf8, bannerTitle: 'NORTH GLACIER STAND', bannerSub: 'CHICANE & VOLCANO OVERLOOK' });
  buildStadiumGrandstand({ x: -892, z: 460, length: 640, facing: 'north', accentHex: 0xfacc15, bannerTitle: 'SOUTH OASIS PAVILION', bannerSub: 'FINAL TURN GRANDSTAND' });
  buildStadiumGrandstand({ x: -502, z: -235, length: 340, facing: 'west', accentHex: 0x00f0ff, bannerTitle: 'EAST STRAIGHT STAND', bannerSub: 'HIGH-SPEED MAIN STRAIGHT' });
  buildStadiumGrandstand({ x: -502, z: 265, length: 290, facing: 'west', accentHex: 0xe879f9, bannerTitle: 'PIT LANE VIP STAND', bannerSub: 'START / FINISH GRANDSTAND' });

  const floodlightCoords = [
    [-1282, -320,  Math.PI / 2], [-1282,    0,  Math.PI / 2], [-1282,  320,  Math.PI / 2],
    [ -502, -340, -Math.PI / 2], [ -502, -100, -Math.PI / 2], [ -502,  210, -Math.PI / 2], [ -502,  370, -Math.PI / 2],
    [-1120, -460,  0], [-892, -460, 0], [-660, -460, 0],
    [-1080,  460, Math.PI], [-720,  460, Math.PI]
  ];
  const flPoleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.9, 1.4, 44, 6), stadConcreteMat, floodlightCoords.length);
  const flHeadInst = new THREE.InstancedMesh(new THREE.BoxGeometry(16, 5.5, 2.2), stadRoofMat, floodlightCoords.length);
  const flGlowInst = new THREE.InstancedMesh(new THREE.BoxGeometry(14.5, 4.2, 0.5), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }), floodlightCoords.length);
  floodlightCoords.forEach(([fx, fz, rotY], i) => {
    dummy.scale.set(1, 1, 1); dummy.rotation.set(0, rotY, 0); dummy.position.set(fx, 22, fz); dummy.updateMatrix();
    flPoleInst.setMatrixAt(i, dummy.matrix);
    const sin = Math.sin(rotY), cos = Math.cos(rotY);
    dummy.rotation.set(0.28, rotY, 0); dummy.position.set(fx + sin * 2.5, 44.5, fz + cos * 2.5); dummy.updateMatrix();
    flHeadInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(fx + sin * 3.7, 44.2, fz + cos * 3.7); dummy.updateMatrix();
    flGlowInst.setMatrixAt(i, dummy.matrix);
  });
  [flPoleInst, flHeadInst, flGlowInst].forEach((inst) => { inst.instanceMatrix.needsUpdate = true; trackDetailGroup.add(freezeStatic(inst)); });

  // --- TRACKSIDE DUAL-SIDED BIOMES ---
  const trackSamples = trackCenterSamples;
  const trackUp = new THREE.Vector3(0, 1, 0);
  function getTrackSidePoint(t, sideSign, dist) {
    const pt = raceTrackCurve.getPointAt(((t % 1) + 1) % 1);
    const tan = raceTrackCurve.getTangentAt(((t % 1) + 1) % 1).normalize();
    const right = new THREE.Vector3().crossVectors(tan, trackUp).normalize();
    return { x: pt.x + right.x * sideSign * dist, z: pt.z + right.z * sideSign * dist, yaw: Math.atan2(tan.x, tan.z) };
  }
  function isTracksideSpotSafe(x, z, radius) {
    if (x < -1258 + radius || x > -536 - radius || z < -436 + radius || z > 436 - radius) return false;
    if (x > -590 && z > -40 - radius && z < 110 + radius) return false;
    const minDistSq = (25.5 + radius) * (25.5 + radius);
    for (let i = 0; i < trackSamples.length; i++) {
      const dx = x - trackSamples[i].x, dz = z - trackSamples[i].z;
      if (dx * dx + dz * dz < minDistSq) return false;
    }
    return true;
  }

  const trackProps = { embers: [], orbiters: [], auroraRings: [], windmills: [], palms: [], beams: [] };
  const snowBankMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.45, metalness: 0.15 });
  const iceSpireMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.16, metalness: 0.55 });
  const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.92, metalness: 0.2 });
  const basaltMat = new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9, side: THREE.DoubleSide });
  const lavaPoolMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
  const emberGeo = new THREE.OctahedronGeometry(1.35, 0);
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const crystalBaseMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.4, metalness: 0.65 });
  const shardGeo = new THREE.OctahedronGeometry(2.6, 0);
  const shardCyanMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const shardPinkMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });
  const shardMagMat = new THREE.MeshBasicMaterial({ color: 0xff2a85 });
  const oasisSandMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 });
  const oasisWaterMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.15, metalness: 0.6 });
  const palmTrunkGeo = new THREE.CylinderGeometry(0.32, 0.55, 9.0, 6);
  const palmCrownGeo = new THREE.DodecahedronGeometry(3.0, 1);
  const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
  const palmLeafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.72 });

  [{ t: 0.10, side: -1, dist: 50, scale: 1.0, aurora: true }, { t: 0.19, side: -1, dist: 52, scale: 1.05, aurora: false }, { t: 0.24, side: 1, dist: 50, scale: 1.05, aurora: true }].forEach(({ t, side, dist, scale, aurora }) => {
    const p = getTrackSidePoint(t, side, dist); const rad = 18 * scale;
    if (!isTracksideSpotSafe(p.x, p.z, rad)) return;
    const snowBase = new THREE.Mesh(new THREE.CylinderGeometry(16 * scale, 22 * scale, 3.6, 12), snowBankMat); snowBase.position.set(p.x, 1.8, p.z);
    const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(6.5 * scale, 26 * scale, 6), iceSpireMat); mainSpire.position.set(p.x, 14.5 * scale, p.z);
    trackDetailGroup.add(freezeStatic(snowBase), freezeStatic(mainSpire));
    if (aurora) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(17 * scale, 1.0, 8, 26), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 }));
      ring.position.set(p.x, 22 * scale, p.z); ring.rotation.x = Math.PI / 2.4; trackDetailGroup.add(ring);
      trackProps.auroraRings.push({ mesh: ring, baseY: 22 * scale });
    }
    colliders.push({ shape: 'circle', cx: p.x, cz: p.z, r: rad, minX: p.x - rad, maxX: p.x + rad, minZ: p.z - rad, maxZ: p.z + rad, maxY: 28 });
  });

  [{ t: 0.34, side: 1, dist: 52, scale: 1.0 }, { t: 0.42, side: 1, dist: 54, scale: 1.05 }, { t: 0.50, side: -1, dist: 54, scale: 1.05 }].forEach(({ t, side, dist, scale }) => {
    const p = getTrackSidePoint(t, side, dist); const rad = 22 * scale;
    if (!isTracksideSpotSafe(p.x, p.z, rad)) return;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(17 * scale, 24 * scale, 6, 12), obsidianMat); base.position.set(p.x, 3, p.z);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(17 * scale, 26 * scale, 12, 1, true), basaltMat); cone.position.set(p.x, 18 * scale, p.z);
    const lavaY = 22 * scale;
    const lavaPool = new THREE.Mesh(new THREE.CylinderGeometry(7.0 * scale, 7.0 * scale, 1.0, 12), lavaPoolMat); lavaPool.position.set(p.x, lavaY, p.z);
    trackDetailGroup.add(freezeStatic(base), freezeStatic(cone), freezeStatic(lavaPool));
    for (let e = 0; e < 3; e++) {
      const ember = new THREE.Mesh(emberGeo, emberMat);
      ember.position.set(p.x + (Math.random() - 0.5) * 9 * scale, lavaY + 1 + e * 5, p.z + (Math.random() - 0.5) * 9 * scale);
      trackDetailGroup.add(ember);
      trackProps.embers.push({ mesh: ember, baseX: p.x, baseZ: p.z, startY: lavaY + 0.5, maxY: lavaY + 24 * scale, spread: 9 * scale, speed: 6.5 + e * 2.2 });
    }
    colliders.push({ shape: 'circle', cx: p.x, cz: p.z, r: rad, minX: p.x - rad, maxX: p.x + rad, minZ: p.z - rad, maxZ: p.z + rad, maxY: 32 });
  });

  [{ t: 0.58, side: -1, dist: 50, scale: 1.05 }, { t: 0.66, side: 1, dist: 52, scale: 1.05 }, { t: 0.74, side: -1, dist: 50, scale: 1.0 }].forEach(({ t, side, dist, scale }, idx) => {
    const p = getTrackSidePoint(t, side, dist); const rad = 18 * scale;
    if (!isTracksideSpotSafe(p.x, p.z, rad)) return;
    const cBase = new THREE.Mesh(new THREE.CylinderGeometry(16 * scale, 22 * scale, 3.6, 10), crystalBaseMat); cBase.position.set(p.x, 1.8, p.z);
    trackDetailGroup.add(freezeStatic(cBase));
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(6.2 * scale, 0), idx % 2 === 0 ? shardMagMat : shardCyanMat);
    core.position.set(p.x, 15.5 * scale, p.z); trackDetailGroup.add(core);
    trackProps.orbiters.push({ mesh: core, cx: p.x, cz: p.z, r: 0, baseY: 15.5 * scale, speed: 1.1, phase: idx });
    for (let k = 0; k < 2; k++) {
      const phase = k * Math.PI + idx;
      const shard = new THREE.Mesh(shardGeo, k === 0 ? shardCyanMat : shardPinkMat);
      shard.position.set(p.x + Math.cos(phase) * 17 * scale, 13 * scale, p.z + Math.sin(phase) * 17 * scale);
      trackDetailGroup.add(shard);
      trackProps.orbiters.push({ mesh: shard, cx: p.x, cz: p.z, r: 17 * scale, baseY: 13 * scale, speed: 0.85, phase });
    }
    colliders.push({ shape: 'circle', cx: p.x, cz: p.z, r: rad, minX: p.x - rad, maxX: p.x + rad, minZ: p.z - rad, maxZ: p.z + rad, maxY: 26 });
  });

  [{ t: 0.80, side: -1, dist: 50, scale: 1.0, windmill: true }, { t: 0.88, side: 1, dist: 50, scale: 1.0, windmill: false }].forEach(({ t, side, dist, scale, windmill }, idx) => {
    const p = getTrackSidePoint(t, side, dist); const rad = 18 * scale;
    if (!isTracksideSpotSafe(p.x, p.z, rad)) return;
    const sandBase = new THREE.Mesh(new THREE.CylinderGeometry(17 * scale, 21 * scale, 2.4, 14), oasisSandMat); sandBase.position.set(p.x, 1.2, p.z);
    const lagoon = new THREE.Mesh(new THREE.CircleGeometry(10 * scale, 16), oasisWaterMat); lagoon.rotation.x = -Math.PI / 2; lagoon.position.set(p.x, 2.46, p.z);
    trackDetailGroup.add(freezeStatic(sandBase), freezeStatic(lagoon));
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + idx;
      const palmGrp = new THREE.Group(); palmGrp.position.set(p.x + Math.cos(a) * 13 * scale, 2.3, p.z + Math.sin(a) * 13 * scale);
      const trunk = new THREE.Mesh(palmTrunkGeo, palmTrunkMat); trunk.position.y = 4.5;
      const crown = new THREE.Mesh(palmCrownGeo, palmLeafMat); crown.position.y = 9.2;
      palmGrp.add(trunk, crown); trackDetailGroup.add(palmGrp); trackProps.palms.push({ grp: palmGrp, phase: a });
    }
    if (windmill) {
      const millTower = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.6, 17, 8), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.55 }));
      millTower.position.set(p.x, 10.5, p.z);
      const blades = new THREE.Group(); blades.position.set(p.x, 17.5, p.z + 1.8);
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });
      blades.add(new THREE.Mesh(new THREE.BoxGeometry(15, 1.2, 0.22), bladeMat), new THREE.Mesh(new THREE.BoxGeometry(1.2, 15, 0.22), bladeMat));
      trackDetailGroup.add(freezeStatic(millTower), blades); trackProps.windmills.push(blades);
    }
    colliders.push({ shape: 'circle', cx: p.x, cz: p.z, r: rad, minX: p.x - rad, maxX: p.x + rad, minZ: p.z - rad, maxZ: p.z + rad, maxY: 26 });
  });

  {
    const lx = -845, lz = 0;
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(9, 13, 6, 12), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 })); lBase.position.set(lx, 3, lz);
    const lTower = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.2, 34, 12), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })); lTower.position.set(lx, 23, lz);
    const lStripe = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.6, 7, 12), stadCyanMat); lStripe.position.set(lx, 23, lz);
    const beamPivot = new THREE.Group(); beamPivot.position.set(lx, 41, lz);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
    const b1 = new THREE.Mesh(new THREE.ConeGeometry(7.0, 52, 10, 1, true), beamMat); b1.rotation.z = -Math.PI / 2; b1.position.x = 26;
    const b2 = new THREE.Mesh(new THREE.ConeGeometry(7.0, 52, 10, 1, true), beamMat); b2.rotation.z = Math.PI / 2; b2.position.x = -26;
    beamPivot.add(b1, b2); trackDetailGroup.add(freezeStatic(lBase), freezeStatic(lTower), freezeStatic(lStripe), beamPivot);
    trackProps.beams.push(beamPivot);
    colliders.push({ shape: 'circle', cx: lx, cz: lz, r: 13, minX: lx - 13, maxX: lx + 13, minZ: lz - 13, maxZ: lz + 13, maxY: 42 });
  }

  const raceCheckpoints = [];
  const cpCount = 14;
  for (let i = 1; i <= cpCount; i++) {
    const t = (i % cpCount) / cpCount;
    const pt = raceTrackCurve.getPointAt(t);
    const tan = raceTrackCurve.getTangentAt(t).normalize();
    raceCheckpoints.push({ pos: pt, yaw: Math.atan2(tan.x, tan.z) });
  }

  const raceGate = new THREE.Group();
  raceGate.add(new THREE.Mesh(new THREE.TorusGeometry(22, 0.9, 8, 28, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffbe0b })));
  raceGate.visible = false;
  scene.add(raceGate);

  // =========================================================================
  // 5. NEON VICE INTERNATIONAL AIRPORT (EAST: 540m x 760m)
  // =========================================================================
  const airportProps = { radar: null, windsock: null, beacons: [] };

  function createAirportMasterTex() {
    const W = 2048, H = 2048;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');

    const wx = (x) => ((x - 482) / 540) * W;
    const wz = (z) => ((z + 380) / 760) * H;
    const sw = (m) => (m / 540) * W;
    const sh = (m) => (m / 760) * H;

    g.fillStyle = '#475569';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(15, 23, 42, 0.25)';
    g.lineWidth = 2;
    for (let x = 0; x < W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y < H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }

    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.strokeStyle = '#0b101b';

    g.lineWidth = sh(26);
    g.beginPath(); g.moveTo(wx(482), wz(0)); g.lineTo(wx(706), wz(0)); g.stroke();
    g.lineWidth = sw(24);
    g.beginPath(); g.moveTo(wx(565), wz(0)); g.lineTo(wx(565), wz(58)); g.stroke();

    g.lineWidth = sw(58);
    g.beginPath();
    g.moveTo(wx(548), wz(-315));
    g.quadraticCurveTo(wx(706), wz(-315), wx(706), wz(-230));
    g.lineTo(wx(706), wz(250));
    g.quadraticCurveTo(wx(706), wz(314), wx(790), wz(314));
    g.lineTo(wx(910), wz(314));
    g.stroke();

    [-240, -165, -90].forEach((bz) => {
      g.lineWidth = sw(48);
      g.beginPath();
      g.moveTo(wx(548), wz(bz));
      g.quadraticCurveTo(wx(706), wz(bz), wx(706), wz(bz + 70));
      g.stroke();
    });

    g.lineWidth = sw(48);
    g.beginPath();
    g.moveTo(wx(910), wz(-314));
    g.lineTo(wx(790), wz(-314));
    g.quadraticCurveTo(wx(706), wz(-314), wx(706), wz(-240));
    g.stroke();

    g.fillStyle = '#090d16';
    g.fillRect(wx(883), wz(-335), sw(54), sh(670));

    g.fillStyle = '#1e293b';
    g.fillRect(wx(883), wz(-368), sw(54), sh(33));
    g.fillRect(wx(883), wz(335), sw(54), sh(33));

    g.strokeStyle = '#facc15';
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(wx(548), wz(-315));
    g.quadraticCurveTo(wx(706), wz(-315), wx(706), wz(-230));
    g.lineTo(wx(706), wz(250));
    g.quadraticCurveTo(wx(706), wz(314), wx(790), wz(314));
    g.lineTo(wx(902), wz(314));
    g.stroke();

    [-240, -165, -90].forEach((bz) => {
      g.beginPath();
      g.moveTo(wx(548), wz(bz));
      g.quadraticCurveTo(wx(706), wz(bz), wx(706), wz(bz + 70));
      g.stroke();
    });

    g.lineWidth = 4;
    g.beginPath(); g.moveTo(wx(482), wz(-1)); g.lineTo(wx(674), wz(-1)); g.stroke();
    g.beginPath(); g.moveTo(wx(482), wz(1));  g.lineTo(wx(674), wz(1));  g.stroke();

    g.strokeStyle = '#00f0ff';
    g.lineWidth = 5;
    g.strokeRect(wx(882), wz(-336), sw(56), sh(672));

    g.strokeStyle = '#f8fafc';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(wx(885), wz(-332)); g.lineTo(wx(885), wz(332));
    g.moveTo(wx(935), wz(-332)); g.lineTo(wx(935), wz(332));
    g.stroke();

    g.fillStyle = '#f8fafc';
    [-324, 306].forEach((tz) => {
      for (let sx = -18; sx <= 18; sx += 6) {
        g.fillRect(wx(910 + sx - 1.2), wz(tz), sw(2.4), sh(18));
      }
    });
    for (let rz = -245; rz <= 245; rz += 24) {
      g.fillRect(wx(909.2), wz(rz - 7), sw(1.6), sh(14));
    }

    g.fillStyle = 'rgba(248, 250, 252, 0.92)';
    g.font = '900 72px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('01', wx(910), wz(278));
    g.save();
    g.translate(wx(910), wz(-278));
    g.rotate(Math.PI);
    g.fillText('19', 0, 0);
    g.restore();

    g.fillStyle = '#0b101b';
    g.beginPath(); g.arc(wx(565), wz(245), sw(28), 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#ff2a85'; g.lineWidth = 10;
    g.beginPath(); g.arc(wx(565), wz(245), sw(16), 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#00f0ff'; g.lineWidth = 6;
    g.beginPath(); g.arc(wx(565), wz(245), sw(12), 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#f8fafc';
    g.font = '900 64px sans-serif';
    g.fillText('H', wx(565), wz(246));

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = maxAniso;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const airportApron = new THREE.Mesh(
    new THREE.BoxGeometry(540, 0.4, 760),
    new THREE.MeshStandardMaterial({ map: createAirportMasterTex(), roughness: 0.62, metalness: 0.16 })
  );
  airportApron.position.set(752, -0.19, 0);
  airportApron.receiveShadow = true;
  scene.add(freezeStatic(airportApron));

  const airportHelipadPos = { x: 565, z: 245 };
  const RUNWAY_X = 910;
  function isOnRunway(x, z) {
    return x >= RUNWAY_X - 36 && x <= RUNWAY_X + 36 && z >= -350 && z <= 350;
  }
  mapStructures.push({ minX: RUNWAY_X - 27, maxX: RUNWAY_X + 27, minZ: -335, maxZ: 335, color: '#22c55e', label: 'RWY' });

  const rwCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const rwYellow = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const papiRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  const heliSign = createDoubleSidedSign(24, 4.4, 'AIRPORT HELIPAD', 'NEON VICE CHOPPER • PRESS [F]', '#090e1c', '#831843', '#00f0ff');
  heliSign.position.set(airportHelipadPos.x, 6.2, airportHelipadPos.z + 32);
  airportDetailGroup.add(freezeStatic(heliSign));

  function createAirportRunwayTrailTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(14, 165, 233, 0.22)';
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#00f0ff';
    g.fillRect(4, 0, 12, 256);
    g.fillRect(240, 0, 12, 256);
    g.fillStyle = '#facc15';
    g.fillRect(20, 0, 6, 256);
    g.fillRect(230, 0, 6, 256);
    g.strokeStyle = '#fef08a';
    g.lineWidth = 22;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    [96, 224].forEach((cy) => {
      g.beginPath();
      g.moveTo(50, cy + 44);
      g.lineTo(128, cy - 32);
      g.lineTo(206, cy + 44);
      g.stroke();
    });
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = maxAniso;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createHangarSidingTex(accentHex) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#334155'; g.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 16) {
      g.fillStyle = 'rgba(15, 23, 42, 0.35)'; g.fillRect(x, 0, 5, 256);
      g.fillStyle = 'rgba(226, 232, 240, 0.12)'; g.fillRect(x + 5, 0, 3, 256);
    }
    g.fillStyle = '#0ea5e9'; g.fillRect(0, 36, 256, 30);
    g.fillStyle = '#1e293b';
    for (let x = 0; x < 256; x += 32) g.fillRect(x, 36, 4, 30);
    g.fillStyle = accentHex; g.fillRect(0, 74, 256, 12);
    g.fillStyle = '#1e293b'; g.fillRect(0, 224, 256, 32);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 1);
    tex.colorSpace = THREE.SRGBColorSpace; return tex;
  }

  function createTerminalGlassTex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#0284c7'); grad.addColorStop(0.55, '#0c4a6e'); grad.addColorStop(1, '#1e293b');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 256);
    for (let x = 10; x < 512; x += 32) {
      g.fillStyle = (x / 32) % 3 === 0 ? 'rgba(254, 240, 138, 0.32)' : 'rgba(186, 230, 253, 0.22)';
      g.fillRect(x, 22, 22, 92);
      g.fillRect(x, 134, 22, 96);
    }
    g.fillStyle = '#0f172a';
    for (let x = 0; x < 512; x += 32) g.fillRect(x, 0, 6, 256);
    g.fillRect(0, 0, 512, 16);
    g.fillRect(0, 118, 512, 14);
    g.fillRect(0, 238, 512, 18);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(4, 1);
    tex.colorSpace = THREE.SRGBColorSpace; return tex;
  }

  function createAirportFenceTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(203, 213, 225, 0.65)'; g.lineWidth = 3;
    for (let i = -128; i < 256; i += 22) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke();
      g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke();
    }
    g.fillStyle = '#94a3b8'; g.fillRect(0, 0, 128, 8); g.fillRect(0, 120, 128, 8);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(20, 1);
    tex.colorSpace = THREE.SRGBColorSpace; return tex;
  }

  const airportHangarBays = [
    { x: 548, z: -315, yaw: Math.PI / 2, label: 'BAY 1: STARTER PROP' },
    { x: 548, z: -240, yaw: Math.PI / 2, label: 'BAY 2: RAPTOR FIGHTER' },
    { x: 548, z: -165, yaw: Math.PI / 2, label: 'BAY 3: VALKYRIE MK-II' },
    { x: 548, z:  -90, yaw: Math.PI / 2, label: 'BAY 4: APEX STEALTH' }
  ];

  const hangarZones = [];
  const hangarRoofMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });
  const hangarRibMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.72 });
  const hangarFloorMat = new THREE.MeshStandardMaterial({ map: createParkingFloorTex(), color: 0x475569, roughness: 0.55 });
  const hangarLedMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
  const hangarTrimColors = [0x38bdf8, 0x22c55e, 0xfacc15, 0xff2a85];
  const hangarTrimHexStr = ['#38bdf8', '#22c55e', '#facc15', '#ff2a85'];
  const hangarLedPositions = [];

  airportHangarBays.forEach((bay, idx) => {
    const hW = 64, hD = 64, hH = 26;
    const trimMat = new THREE.MeshBasicMaterial({ color: hangarTrimColors[idx] });
    const sidingMat = new THREE.MeshStandardMaterial({ map: createHangarSidingTex(hangarTrimHexStr[idx]), roughness: 0.42, metalness: 0.52 });

    hangarZones.push({ minX: bay.x - hW / 2, maxX: bay.x + hW / 2 + 4, minZ: bay.z - hD / 2, maxZ: bay.z + hD / 2, height: hH });

    const pad = new THREE.Mesh(new THREE.PlaneGeometry(hW + 4, hD - 2), hangarFloorMat);
    pad.rotation.x = -Math.PI / 2; pad.position.set(bay.x + 1, 0.08, bay.z);
    const leadLine = new THREE.Mesh(new THREE.PlaneGeometry(hW - 6, 1.0), rwYellow);
    leadLine.rotation.x = -Math.PI / 2; leadLine.position.set(bay.x + 2, 0.11, bay.z);
    scene.add(freezeStatic(pad), freezeStatic(leadLine));

    const backW = new THREE.Mesh(new THREE.BoxGeometry(1.8, hH, hD), sidingMat); backW.position.set(bay.x - hW / 2, hH / 2, bay.z);
    const northW = new THREE.Mesh(new THREE.BoxGeometry(hW, hH, 1.8), sidingMat); northW.position.set(bay.x, hH / 2, bay.z - hD / 2);
    const southW = new THREE.Mesh(new THREE.BoxGeometry(hW, hH, 1.8), sidingMat); southW.position.set(bay.x, hH / 2, bay.z + hD / 2);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(hW + 3, 2.0, hD + 3), hangarRoofMat); roof.position.set(bay.x, hH + 1.0, bay.z);
    const roofCrown = new THREE.Mesh(new THREE.BoxGeometry(hW - 8, 2.4, hD - 16), hangarRibMat); roofCrown.position.set(bay.x, hH + 2.8, bay.z);
    const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, hD + 3), trimMat); frontBeam.position.set(bay.x + hW / 2 + 0.8, hH + 0.8, bay.z);
    const pillarN = new THREE.Mesh(new THREE.BoxGeometry(2.4, hH, 2.4), cargoHazardMat); pillarN.position.set(bay.x + hW / 2, hH / 2, bay.z - hD / 2 + 0.6);
    const pillarS = new THREE.Mesh(new THREE.BoxGeometry(2.4, hH, 2.4), cargoHazardMat); pillarS.position.set(bay.x + hW / 2, hH / 2, bay.z + hD / 2 - 0.6);

    const sign = createDoubleSidedSign(38, 5.6, bay.label, 'BOARD [F] • TAXI TO RUNWAY 01', '#090e1c', '#1e293b', hangarTrimHexStr[idx]);
    sign.position.set(bay.x + hW / 2 + 1.4, hH + 5.2, bay.z);
    sign.rotation.y = Math.PI / 2;

    scene.add(
      freezeStatic(backW), freezeStatic(northW), freezeStatic(southW),
      freezeStatic(roof), freezeStatic(roofCrown), freezeStatic(frontBeam),
      freezeStatic(pillarN), freezeStatic(pillarS)
    );
    airportDetailGroup.add(freezeStatic(sign));

    [-16, 16].forEach((oz) => {
      hangarLedPositions.push([bay.x - 12, hH - 0.5, bay.z + oz]);
      hangarLedPositions.push([bay.x + 12, hH - 0.5, bay.z + oz]);
    });

    colliders.push({ shape: 'box', minX: bay.x - hW / 2 - 1.0, maxX: bay.x - hW / 2 + 1.0, minZ: bay.z - hD / 2, maxZ: bay.z + hD / 2, maxY: hH + 3 });
    colliders.push({ shape: 'box', minX: bay.x - hW / 2, maxX: bay.x + hW / 2, minZ: bay.z - hD / 2 - 1.0, maxZ: bay.z - hD / 2 + 1.0, maxY: hH + 3 });
    colliders.push({ shape: 'box', minX: bay.x - hW / 2, maxX: bay.x + hW / 2, minZ: bay.z + hD / 2 - 1.0, maxZ: bay.z + hD / 2 + 1.0, maxY: hH + 3 });
  });

  const hangarLedInst = new THREE.InstancedMesh(new THREE.BoxGeometry(16, 0.35, 2.0), hangarLedMat, hangarLedPositions.length);
  hangarLedPositions.forEach(([lx, ly, lz], i) => {
    dummy.position.set(lx, ly, lz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    hangarLedInst.setMatrixAt(i, dummy.matrix);
  });
  hangarLedInst.instanceMatrix.needsUpdate = true; airportDetailGroup.add(freezeStatic(hangarLedInst));

  const rwySign = createDoubleSidedSign(34, 5.6, 'RUNWAY 01 TAKEOFF (670m)', 'TURN NORTH • [W]+[SHIFT] THEN [SPACE]', '#090e1c', '#064e3b', '#22c55e');
  rwySign.position.set(812, 7.8, 352);
  airportDetailGroup.add(freezeStatic(rwySign));

  const airportTrailTex = createAirportRunwayTrailTex();
  const airportTrailMat = new THREE.MeshBasicMaterial({
    map: airportTrailTex,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const airportTrailMesh = new THREE.Mesh(new THREE.BufferGeometry(), airportTrailMat);
  airportTrailMesh.frustumCulled = false;
  airportTrailMesh.renderOrder = 6;
  airportTrailMesh.visible = false;
  scene.add(airportTrailMesh);

  const airportTrailWallsMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const airportTrailWallsMesh = new THREE.Mesh(new THREE.BufferGeometry(), airportTrailWallsMat);
  airportTrailWallsMesh.frustumCulled = false;
  airportTrailWallsMesh.renderOrder = 7;
  airportTrailWallsMesh.visible = false;
  scene.add(airportTrailWallsMesh);

  let activeAirportTaxiWaypoints = [];

  function setAirportTaxiTrail(visible, bayIdx = 3) {
    if (!visible) {
      airportTrailMesh.visible = false;
      airportTrailWallsMesh.visible = false;
      activeAirportTaxiWaypoints = [];
      return;
    }
    const bay = airportHangarBays[bayIdx] || airportHangarBays[3];
    const pts = bayIdx === 3
      ? [
          new THREE.Vector3(556, 0.24, -90),
          new THREE.Vector3(648, 0.24, -82),
          new THREE.Vector3(706, 0.24, -35),
          new THREE.Vector3(706, 0.24, 120),
          new THREE.Vector3(706, 0.24, 255),
          new THREE.Vector3(740, 0.24, 305),
          new THREE.Vector3(820, 0.24, 316),
          new THREE.Vector3(900, 0.24, 310),
          new THREE.Vector3(910, 0.24, 275),
          new THREE.Vector3(910, 0.24, 160)
        ]
      : [
          new THREE.Vector3(556, 0.24, bay.z),
          new THREE.Vector3(644, 0.24, bay.z + 12),
          new THREE.Vector3(706, 0.24, bay.z + 68),
          new THREE.Vector3(706, 0.24, 120),
          new THREE.Vector3(706, 0.24, 255),
          new THREE.Vector3(740, 0.24, 305),
          new THREE.Vector3(820, 0.24, 316),
          new THREE.Vector3(900, 0.24, 310),
          new THREE.Vector3(910, 0.24, 275),
          new THREE.Vector3(910, 0.24, 160)
        ];

    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.42);
    const totalLen = Math.max(10, curve.getLength());
    const segs = Math.min(200, Math.max(40, Math.floor(totalLen / 4.5)));
    const halfW = 5.5;

    const positions = [];
    const uvs = [];
    const indices = [];
    const sampledPts = [];

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const pt = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tan, wallUp).normalize();

      positions.push(pt.x - right.x * halfW, 0.24, pt.z - right.z * halfW);
      positions.push(pt.x + right.x * halfW, 0.24, pt.z + right.z * halfW);

      const v = (t * totalLen) / 8.5;
      uvs.push(0, v, 1, v);
      if (i % 6 === 0 || i === segs) sampledPts.push(pt.clone());

      if (i < segs) {
        const a = i * 2, b = i * 2 + 1, c = (i + 1) * 2, d = (i + 1) * 2 + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    airportTrailMesh.geometry.dispose();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    airportTrailMesh.geometry = geo;
    airportTrailMesh.visible = true;

    airportTrailWallsMesh.geometry.dispose();
    airportTrailWallsMesh.geometry = createWideTrailBoundaryWallsGeo(curve, halfW + 0.2, 0.48, segs, 0.22);
    airportTrailWallsMesh.visible = true;

    activeAirportTaxiWaypoints = sampledPts;
  }

  const atcConcreteMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45, metalness: 0.25 });
  const atcAccentMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.35, metalness: 0.6 });
  const termGlassMat = new THREE.MeshStandardMaterial({ map: createTerminalGlassTex(), roughness: 0.15, metalness: 0.72 });

  {
    const ax = 808, az = -155;
    const atcPodium = new THREE.Mesh(new THREE.BoxGeometry(24, 9, 24), atcConcreteMat); atcPodium.position.set(ax, 4.5, az);
    const atcShaft = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 7.5, 42, 8), atcAccentMat); atcShaft.position.set(ax, 27, az);
    const atcDeck = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 9.5, 3.0, 10), atcConcreteMat); atcDeck.position.set(ax, 48.5, az);
    const atcCab = new THREE.Mesh(new THREE.CylinderGeometry(12.2, 9.8, 8.5, 10), termGlassMat); atcCab.position.set(ax, 54.0, az);
    const atcRoof = new THREE.Mesh(new THREE.CylinderGeometry(14.0, 13.0, 1.8, 10), hangarRoofMat); atcRoof.position.set(ax, 59.0, az);
    const atcRing = new THREE.Mesh(new THREE.TorusGeometry(13.6, 0.35, 8, 24), rwCyan); atcRing.rotation.x = Math.PI / 2; atcRing.position.set(ax, 58.2, az);
    scene.add(freezeStatic(atcPodium), freezeStatic(atcShaft), freezeStatic(atcDeck), freezeStatic(atcCab), freezeStatic(atcRoof), freezeStatic(atcRing));

    const radarGroup = new THREE.Group();
    radarGroup.position.set(ax, 63.0, az);
    const rPedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.4, 5.0, 8), hangarRibMat);
    const rBar = new THREE.Mesh(new THREE.BoxGeometry(11.0, 2.2, 0.8), atcConcreteMat); rBar.position.y = 3.2;
    const rTip = new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 8), papiRedMat); rTip.position.y = 5.0;
    radarGroup.add(rPedestal, rBar, rTip);
    airportDetailGroup.add(radarGroup);
    airportProps.radar = radarGroup;
    airportProps.beacons.push({ mesh: rTip, phase: 0 });
    colliders.push({ shape: 'box', minX: ax - 13, maxX: ax + 13, minZ: az - 13, maxZ: az + 13, maxY: 64 });
  }

  {
    const tx = 812, tz = 80;
    const baseHall = new THREE.Mesh(new THREE.BoxGeometry(42, 16, 140), termGlassMat); baseHall.position.set(tx, 8.0, tz);
    const upperConcourse = new THREE.Mesh(new THREE.BoxGeometry(34, 9, 112), termGlassMat); upperConcourse.position.set(tx, 20.5, tz);
    const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(56, 2.2, 152), atcConcreteMat); wingRoof.position.set(tx, 26.2, tz);
    const roofTrim = new THREE.Mesh(new THREE.BoxGeometry(56.6, 0.8, 152.6), rwCyan); roofTrim.position.set(tx, 27.6, tz);
    const skylight = new THREE.Mesh(new THREE.BoxGeometry(18, 2.0, 124), new THREE.MeshBasicMaterial({ color: 0xbae6fd })); skylight.position.set(tx, 27.8, tz);
    const termSign = createDoubleSidedSign(46, 6.4, 'NEON VICE INTERNATIONAL TERMINAL', 'GATES A1-A3 • DEPARTURES & RUNWAY 01', '#090e1c', '#0c4a6e', '#00f0ff');
    termSign.position.set(tx - 24, 31.5, tz); termSign.rotation.y = -Math.PI / 2;
    scene.add(freezeStatic(baseHall), freezeStatic(upperConcourse), freezeStatic(wingRoof), freezeStatic(roofTrim), freezeStatic(skylight));
    airportDetailGroup.add(freezeStatic(termSign));

    [32, 80, 128].forEach((gz, idx) => {
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(28, 4.2, 5.2), atcConcreteMat); bridge.position.set(tx - 34, 9.5, gz);
      const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(26, 1.8, 5.4), rwCyan); bridgeGlass.position.set(tx - 34, 9.8, gz);
      const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 11.5, 10), hangarRibMat); rotunda.position.set(tx - 48, 5.75, gz);
      const gateSign = createDoubleSidedSign(10, 2.8, `GATE A${idx + 1}`, 'BOARDING', '#090e1c', '#064e3b', '#22c55e');
      gateSign.position.set(tx - 48, 13.5, gz); gateSign.rotation.y = -Math.PI / 2;
      airportDetailGroup.add(freezeStatic(bridge), freezeStatic(bridgeGlass), freezeStatic(rotunda), freezeStatic(gateSign));
    });

    colliders.push({ shape: 'box', minX: tx - 23, maxX: tx + 23, minZ: tz - 72, maxZ: tz + 72, maxY: 28 });
  }

  {
    const wx = 858, wz = 248;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 13, 8), atcConcreteMat); pole.position.set(wx, 6.5, wz);
    const sockPivot = new THREE.Group(); sockPivot.position.set(wx, 12.6, wz);
    const sockMat1 = new THREE.MeshBasicMaterial({ color: 0xf97316, side: THREE.DoubleSide });
    const sockMat2 = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
    for (let s = 0; s < 4; s++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.75 - s * 0.12, 0.87 - s * 0.12, 1.4, 8, 1, true), s % 2 === 0 ? sockMat1 : sockMat2);
      seg.rotation.z = Math.PI / 2; seg.position.x = 0.9 + s * 1.35;
      sockPivot.add(seg);
    }
    airportDetailGroup.add(freezeStatic(pole), sockPivot);
    airportProps.windsock = sockPivot;
  }

  {
    const fuelTankMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.65 });
    const fTankGeo = new THREE.CylinderGeometry(4.5, 4.5, 22, 12); fTankGeo.rotateZ(Math.PI / 2);
    [540, 582].forEach((fx) => {
      const tank = new THREE.Mesh(fTankGeo, fuelTankMat); tank.position.set(fx, 5.8, 344);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(4.62, 4.62, 2.2, 12), cargoHazardMat);
      stripe.rotation.z = Math.PI / 2; stripe.position.set(fx, 5.8, 344);
      const legL = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.2, 7.4), hangarRibMat); legL.position.set(fx - 7, 1.6, 344);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.2, 7.4), hangarRibMat); legR.position.set(fx + 7, 1.6, 344);
      scene.add(freezeStatic(tank), freezeStatic(stripe), freezeStatic(legL), freezeStatic(legR));
      colliders.push({ shape: 'box', minX: fx - 12, maxX: fx + 12, minZ: 338, maxZ: 350, maxY: 11 });
    });
    const fuelSign = createDoubleSidedSign(20, 4.0, 'JET-A1 FUEL DEPOT', 'NO SMOKING • AVIATION GRADE', '#090e1c', '#9a3412', '#facc15');
    fuelSign.position.set(561, 8.5, 330);
    airportDetailGroup.add(freezeStatic(fuelSign));
  }

  // Airport perimeter fence (alphaTest cutout avoids alpha-blended overdraw during flight)
  const fenceSegments = [
    { x: 752,  z: -378, len: 536, rotY: 0 },
    { x: 752,  z:  378, len: 536, rotY: 0 },
    { x: 1020, z:    0, len: 756, rotY: Math.PI / 2 },
    { x: 484,  z: -201, len: 354, rotY: Math.PI / 2 },
    { x: 484,  z:  201, len: 354, rotY: Math.PI / 2 }
  ];

  const fenceMat = new THREE.MeshBasicMaterial({
    map: createAirportFenceTex(),
    alphaTest: 0.4,
    side: THREE.DoubleSide
  });

  const fencePostCoords = [];
  fenceSegments.forEach((seg) => {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(seg.len, 5.2), fenceMat);
    panel.position.set(seg.x, 4.6, seg.z); panel.rotation.y = seg.rotY;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(seg.len, 0.25, 0.25), hangarRibMat);
    topRail.position.set(seg.x, 7.25, seg.z); topRail.rotation.y = seg.rotY;
    airportDetailGroup.add(freezeStatic(panel), freezeStatic(topRail));

    const steps = Math.max(1, Math.floor(seg.len / 36));
    for (let k = 0; k <= steps; k++) {
      const off = -seg.len / 2 + (k / steps) * seg.len;
      const px = seg.rotY === 0 ? seg.x + off : seg.x;
      const pz = seg.rotY === 0 ? seg.z : seg.z + off;
      fencePostCoords.push([px, pz]);
    }
  });
  const fencePostInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.28, 7.6, 5), hangarRibMat, fencePostCoords.length);
  fencePostCoords.forEach(([px, pz], i) => {
    dummy.position.set(px, 3.8, pz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    fencePostInst.setMatrixAt(i, dummy.matrix);
  });
  fencePostInst.instanceMatrix.needsUpdate = true; airportDetailGroup.add(freezeStatic(fencePostInst));

  [-17, 17].forEach((gz) => {
    const booth = new THREE.Mesh(new THREE.BoxGeometry(7.5, 4.8, 5.0), atcConcreteMat); booth.position.set(498, 2.4, gz);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(7.7, 1.8, 5.2), termGlassMat); glass.position.set(498, 3.2, gz);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.6, 6.4), hangarRoofMat); roof.position.set(498, 5.1, gz);
    airportDetailGroup.add(freezeStatic(booth), freezeStatic(glass), freezeStatic(roof));
    colliders.push({ shape: 'box', minX: 494, maxX: 502, minZ: gz - 2.8, maxZ: gz + 2.8, maxY: 6 });
  });

  const apLightCoords = [
    [594, -348], [594, -202], [594, -52],
    [762, -210], [762, -10], [762, 180], [630, 290]
  ];
  const apPoleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.45, 0.75, 28, 6), hangarRibMat, apLightCoords.length);
  const apHeadInst = new THREE.InstancedMesh(new THREE.BoxGeometry(5.5, 2.2, 1.4), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }), apLightCoords.length);
  apLightCoords.forEach(([lx, lz], i) => {
    dummy.scale.set(1, 1, 1); dummy.rotation.set(0, 0, 0);
    dummy.position.set(lx, 14, lz); dummy.updateMatrix(); apPoleInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(lx, 28.4, lz); dummy.updateMatrix(); apHeadInst.setMatrixAt(i, dummy.matrix);
  });
  apPoleInst.instanceMatrix.needsUpdate = true; apHeadInst.instanceMatrix.needsUpdate = true;
  airportDetailGroup.add(freezeStatic(apPoleInst), freezeStatic(apHeadInst));

  // --- 6. COMPACT SOUTH WATERFRONT & PIER ---
  const southBoardwalk = new THREE.Mesh(
    new THREE.BoxGeometry(888, 0.4, 24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.68 })
  );
  southBoardwalk.position.set(0, -0.15, 452);
  scene.add(freezeStatic(southBoardwalk));

  const southPier = new THREE.Mesh(new THREE.BoxGeometry(28, 0.6, 100), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }));
  southPier.position.set(0, -0.25, 510);
  scene.add(freezeStatic(southPier));
  mapStructures.push({ minX: -14, maxX: 14, minZ: 460, maxZ: 560, color: '#38bdf8', label: 'PIER' });

  // --- 7. 10 WIDE-SPACED AERIAL SKY RINGS ---
  const ringCoords = [
    new THREE.Vector3( 910,  54, -470),
    new THREE.Vector3( 760,  88, -820),
    new THREE.Vector3( 220, 116, -920),
    new THREE.Vector3(-460, 128, -740),
    new THREE.Vector3(-1020, 124, -220),
    new THREE.Vector3(-960, 114,  380),
    new THREE.Vector3(-340, 102,  760),
    new THREE.Vector3( 340,  92,  760),
    new THREE.Vector3( 910,  72,  520),
    new THREE.Vector3( 910,  46,   20)
  ];

  const ringGeo = new THREE.TorusGeometry(32, 1.8, 8, 28);
  const planeRings = ringCoords.map((pos, idx) => {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffbe0b, transparent: true, opacity: 0.94 });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.position.copy(pos);
    mesh.lookAt(ringCoords[(idx + 1) % ringCoords.length]);
    mesh.visible = false;
    scene.add(mesh);
    return { pos, mesh, mat, passed: false };
  });

  function setPlaneRingsVisible(visible) { planeRings.forEach((r) => { r.mesh.visible = visible; }); }
  function resetPlaneRings() {
    planeRings.forEach((r) => { r.passed = false; r.mat.color.setHex(0xffbe0b); r.mat.opacity = 0.94; r.mesh.visible = true; });
  }

  // --- HQ-ONLY ANIMATED CYBERPUNK PALM TREES (4 TOTAL) & OPTIMIZED STREETLAMPS ---
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
  const hqTrees = [];
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.88 });
  const frondGreenMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide });
  const frondNeonMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.35, roughness: 0.4, side: THREE.DoubleSide });

  function placeAnimatedHqTree(tx, tz, seed) {
    const grp = new THREE.Group();
    grp.position.set(tx, 0.72, tz);

    let curY = 0;
    let curX = 0;
    for (let s = 0; s < 5; s++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.28 - s * 0.03, 0.34 - s * 0.03, 1.35, 7), barkMat);
      seg.position.set(curX, curY + 0.65, 0);
      seg.rotation.z = -0.05 * s;
      grp.add(seg);
      curY += 1.25;
      curX += 0.08 * s;
    }

    const crown = new THREE.Group();
    crown.position.set(curX, curY, 0);
    const frondMat = seed % 2 === 0 ? frondGreenMat : frondNeonMat;
    for (let f = 0; f < 7; f++) {
      const ang = (f / 7) * Math.PI * 2;
      const frondPivot = new THREE.Group();
      frondPivot.rotation.y = ang;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 3.2), frondMat);
      leaf.position.set(0, 0.15, 1.6);
      leaf.rotation.x = 0.35;
      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 1.6), frondMat);
      tip.position.set(0, -0.45, 3.6);
      tip.rotation.x = 0.78;
      frondPivot.add(leaf, tip);
      crown.add(frondPivot);
    }
    grp.add(crown);
    grp.rotation.y = ((seed * 53) % 628) / 100;
    scene.add(grp);
    hqTrees.push({ grp, crown, phase: seed * 1.3 });
  }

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

  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const unitCylGeo = new THREE.CylinderGeometry(0.86, 1, 1, 16);

  let bIdx = 0, lampIdx = 0;

  function placeLamp(x, z, armDirX) {
    dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
    dummy.position.set(x, 3.8, z); dummy.updateMatrix(); poleInst.setMatrixAt(lampIdx, dummy.matrix);
    dummy.position.set(x + armDirX * 0.8, 7.5, z); dummy.updateMatrix(); armInst.setMatrixAt(lampIdx, dummy.matrix);
    dummy.position.set(x + armDirX * 1.45, 7.36, z); dummy.updateMatrix(); bulbInst.setMatrixAt(lampIdx, dummy.matrix);
    dummy.position.set(x + armDirX * 2.4, 0.10, z); dummy.updateMatrix(); poolInst.setMatrixAt(lampIdx, dummy.matrix);
    lampIdx++;
  }

  function addStyledBuilding(cx, cz, w, depth, h, idx, isDowntown, flatHelipadName = null, elevX = 0, elevZ = 0) {
    const matIdx = idx % buildingMats.length;
    const trimIdx = idx % neonTrimMats.length;
    const mat = buildingMats[matIdx];
    const archStyle = flatHelipadName ? 4 : (idx % 5);
    const decoRefs = [];

    let tower, col;
    if (archStyle === 2 && isDowntown && w >= 18 && depth >= 18) {
      const r = Math.min(w, depth) * 0.48;
      tower = new THREE.Mesh(unitCylGeo, mat); tower.scale.set(r, h, r); tower.position.set(cx, h / 2, cz);
      decoRefs.push({ pool: 'halo', c: trimIdx, i: haloItems[trimIdx].length }); haloItems[trimIdx].push({ x: cx, y: h * 0.78, z: cz, r: r + 0.5 });
      decoRefs.push({ pool: 'spire', c: trimIdx, i: spireItems[trimIdx].length }); spireItems[trimIdx].push({ x: cx, y: h + 7, z: cz, sx: 1.0, sy: 14, sz: 1.0 });
      col = { shape: 'circle', cx, cz, r, minX: cx - r, maxX: cx + r, minZ: cz - r, maxZ: cz + r, maxY: h };
    } else {
      tower = new THREE.Mesh(unitBoxGeo, mat); tower.scale.set(w, h, depth); tower.position.set(cx, h / 2, cz);
      if (archStyle === 0 && isDowntown && w >= 16 && depth >= 16) {
        const m1 = (idx + 1) % buildingMats.length;
        decoRefs.push({ pool: 'boxDeco', c: m1, i: boxDecoItems[m1].length }); boxDecoItems[m1].push({ x: cx, y: h + 6, z: cz, sx: w * 0.72, sy: 12, sz: depth * 0.72 });
        decoRefs.push({ pool: 'spire', c: trimIdx, i: spireItems[trimIdx].length }); spireItems[trimIdx].push({ x: cx, y: h + 18, z: cz, sx: 0.6, sy: 12, sz: 0.6 });
      } else if (archStyle === 1 && w >= 14 && depth >= 14) {
        const m2 = (idx + 2) % buildingMats.length;
        const cr = Math.min(w, depth) * 0.68;
        decoRefs.push({ pool: 'coneDeco', c: m2, i: coneDecoItems[m2].length }); coneDecoItems[m2].push({ x: cx, y: h + 5.5, z: cz, r: cr, sy: 11 });
      }
      decoRefs.push({ pool: 'trim', c: trimIdx, i: trimItems[trimIdx].length });
      trimItems[trimIdx].push({ x: cx, y: h + 0.25, z: cz, sx: w + 0.35, sy: 0.55, sz: depth + 0.35 });
      col = { shape: 'box', minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - depth / 2, maxZ: cz + depth / 2, maxY: flatHelipadName ? h - 0.5 : h };
    }

    if (flatHelipadName) addRooftopHelipad(flatHelipadName, cx, h + 0.52, cz, elevX, elevZ, w, depth);

    // Real shadows across the entire city (frustum-culled automatically by player-following shadow camera)
    tower.castShadow = true;
    tower.receiveShadow = true;
    scene.add(freezeStatic(tower));

    colliders.push(col);
    buildings.push({ mesh: tower, collider: col, hp: 2, destroyed: false, collapsing: false, decoRefs, decoCleared: false });
  }

  const skippedBlocks = new Set(['0,0', '1,0', '0,1', '1,1', '2,-3', '3,-3', '2,-2', '3,-2', '-3,2', '-2,2', '-3,3', '-2,3']);
  const helipadBlocks = new Map([['1,-1', 'COBALT SKYLINE HELIPAD'], ['-3,-3', 'NORTH-WEST PLAZA HELIPAD'], ['3,2', 'SOUTH-EAST TOWER HELIPAD']]);

  for (let gx = -GRID_EXTENT; gx < GRID_EXTENT; gx++) {
    for (let gz = -GRID_EXTENT; gz < GRID_EXTENT; gz++) {
      if (skippedBlocks.has(`${gx},${gz}`)) continue;
      const cx = (gx + 0.5) * BLOCK_STEP, cz = (gz + 0.5) * BLOCK_STEP;
      const westHalfRoad = (isBoulevardIndex(gx) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;
      const eastHalfRoad = (isBoulevardIndex(gx + 1) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;
      const northHalfRoad = (isBoulevardIndex(gz) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;
      const southHalfRoad = (isBoulevardIndex(gz + 1) ? BOULEVARD_WIDTH : AVENUE_WIDTH) / 2;

      const minX = gx * BLOCK_STEP + westHalfRoad + 0.6, maxX = (gx + 1) * BLOCK_STEP - eastHalfRoad - 0.6;
      const minZ = gz * BLOCK_STEP + northHalfRoad + 0.6, maxZ = (gz + 1) * BLOCK_STEP - southHalfRoad - 0.6;
      const swW = maxX - minX, swD = maxZ - minZ, swCX = (minX + maxX) / 2, swCZ = (minZ + maxZ) / 2;

      placeLamp(minX + 1.0, minZ + 1.5, -1);
      placeLamp(maxX - 1.0, maxZ - 1.5, 1);

      const alleyAxis = alleyBlockSet.get(`${gx},${gz}`);
      const isDowntown = Math.hypot(cx, cz) < 185;
      const heliName = helipadBlocks.get(`${gx},${gz}`) || null;

      if (alleyAxis === 'z' && !heliName) {
        const subW = (swW - ALLEY_WIDTH) / 2;
        sidewalkItems.push({ x: minX + subW / 2, z: swCZ, w: subW, d: swD }, { x: maxX - subW / 2, z: swCZ, w: subW, d: swD });
        addStyledBuilding(minX + subW / 2, swCZ, Math.max(9, subW - 3.2), Math.max(14, swD - 4.5), 22 + ((bIdx * 13) % 36), bIdx, isDowntown);
        addStyledBuilding(maxX - subW / 2, swCZ, Math.max(9, subW - 3.2), Math.max(14, swD - 4.5), 26 + ((bIdx * 17) % 42), bIdx + 1, isDowntown);
      } else if (alleyAxis === 'x' && !heliName) {
        const subD = (swD - ALLEY_WIDTH) / 2;
        sidewalkItems.push({ x: swCX, z: minZ + subD / 2, w: swW, d: subD }, { x: swCX, z: maxZ - subD / 2, w: swW, d: subD });
        addStyledBuilding(swCX, minZ + subD / 2, Math.max(14, swW - 4.5), Math.max(9, subD - 3.2), 20 + ((bIdx * 11) % 34), bIdx, isDowntown);
        addStyledBuilding(swCX, maxZ - subD / 2, Math.max(14, swW - 4.5), Math.max(9, subD - 3.2), 28 + ((bIdx * 19) % 40), bIdx + 1, isDowntown);
      } else {
        sidewalkItems.push({ x: swCX, z: swCZ, w: swW, d: swD });
        const w = Math.min(swW - 4.5, 20 + ((bIdx * 7) % 8));
        const depth = Math.min(swD - 4.5, 20 + ((bIdx * 11) % 8));
        const h = heliName ? 56 : (isDowntown ? 46 + ((bIdx * 19) % 78) : 18 + ((bIdx * 13) % 42));
        addStyledBuilding(swCX, swCZ, w, depth, h, bIdx, isDowntown, heliName, swCX, maxZ - 1.5);
      }
      bIdx++;
    }
  }

  hqTreeSpots.forEach(([hx, hz], idx) => placeAnimatedHqTree(hx, hz, idx + 1));

  const swInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.16, 1), sidewalkMat, sidewalkItems.length);
  sidewalkItems.forEach((s, i) => { dummy.position.set(s.x, 0.10, s.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(s.w, 1, s.d); dummy.updateMatrix(); swInst.setMatrixAt(i, dummy.matrix); });
  swInst.instanceMatrix.needsUpdate = true; scene.add(freezeStatic(swInst));

  const decoPools = { trim: [], boxDeco: [], coneDeco: [], spire: [], halo: [] };
  const unitConeGeo = new THREE.ConeGeometry(1, 1, 4);
  const unitHaloGeo = new THREE.TorusGeometry(1, 0.032, 6, 20);
  unitHaloGeo.rotateX(Math.PI / 2);

  for (let c = 0; c < 4; c++) {
    if (trimItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitBoxGeo, neonTrimMats[c], trimItems[c].length);
      trimItems[c].forEach((t, i) => { dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.sx, t.sy, t.sz); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
      inst.instanceMatrix.needsUpdate = true; scene.add(freezeStatic(inst)); decoPools.trim[c] = inst;
    }
    if (boxDecoItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitBoxGeo, buildingMats[c], boxDecoItems[c].length);
      boxDecoItems[c].forEach((t, i) => { dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.sx, t.sy, t.sz); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
      inst.instanceMatrix.needsUpdate = true; scene.add(freezeStatic(inst)); decoPools.boxDeco[c] = inst;
    }
    if (coneDecoItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitConeGeo, buildingMats[c], coneDecoItems[c].length);
      coneDecoItems[c].forEach((t, i) => { dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, Math.PI / 4, 0); dummy.scale.set(t.r, t.sy, t.r); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
      inst.instanceMatrix.needsUpdate = true; scene.add(freezeStatic(inst)); decoPools.coneDeco[c] = inst;
    }
    if (spireItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitBoxGeo, neonTrimMats[c], spireItems[c].length);
      spireItems[c].forEach((t, i) => { dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.sx, t.sy, t.sz); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
      inst.instanceMatrix.needsUpdate = true; scene.add(freezeStatic(inst)); decoPools.spire[c] = inst;
    }
    if (haloItems[c].length > 0) {
      const inst = new THREE.InstancedMesh(unitHaloGeo, neonTrimMats[c], haloItems[c].length);
      haloItems[c].forEach((t, i) => { dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(t.r, t.r, t.r); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
      inst.instanceMatrix.needsUpdate = true; scene.add(freezeStatic(inst)); decoPools.halo[c] = inst;
    }
  }

  poleInst.count = lampIdx; armInst.count = lampIdx; bulbInst.count = lampIdx; poolInst.count = lampIdx;
  [poleInst, armInst, bulbInst, poolInst].forEach((inst) => {
    inst.instanceMatrix.needsUpdate = true; freezeStatic(inst);
  });

  // --- 100% CUSTOM-COLORED GLB CITY TRAFFIC ---
  const botPaintPalette = [0x10b981, 0xf97316, 0x3b82f6, 0xec4899, 0xeab308, 0x8b5cf6, 0x14b8a6, 0xef4444, 0x22d3ee, 0x84cc16];
  const glbTrafficSpecs = [
    { name: 'Apex Viper GT',             carType: 'car2',  url: './models/car2.glb',  rotY: 0,       size: 6.4 },
    { name: 'Cyber Volt X',              carType: 'hyper', url: './models/car3.glb',  rotY: 0,       size: 6.7 },
    { name: 'Plasma Phantom',            carType: 'car4',  url: './models/car4.glb',  rotY: Math.PI, size: 6.5 },
    { name: 'Quantum Eclipse',           carType: 'car5',  url: './models/car5.glb',  rotY: 0,       size: 6.5 },
    { name: 'Nova Hyperion',             carType: 'car6',  url: './models/car6.glb',  rotY: Math.PI, size: 6.8 },
    { name: 'Lamborghini Aventador SVJ', carType: 'lambo', url: './models/lambo.glb', rotY: 0,       size: 6.4 }
  ];

  const avenueCoords = [-378, -324, -270, -216, -54, 0, 108, 216, 270, 324, 378];
  const trafficSlotsByUrl = {};
  glbTrafficSpecs.forEach((s) => { trafficSlotsByUrl[s.url] = []; });

  const totalTrafficCount = isMobile ? 10 : 16;

  for (let i = 0; i < totalTrafficCount; i++) {
    const axis = i % 2 === 0 ? 'x' : 'z';
    const dir = i % 4 < 2 ? 1 : -1;
    const roadCoord = avenueCoords[i % avenueCoords.length];
    const laneOffset = dir * 3.8;
    const startAlong = -CITY_HALF + 45 + ((i * 67) % (CITY_HALF * 2 - 90));
    const homeRotY = axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);

    const spec = glbTrafficSpecs[i % glbTrafficSpecs.length];
    const paintHex = botPaintPalette[(i * 3 + 1) % botPaintPalette.length];
    const holder = new THREE.Group();
    if (axis === 'x') holder.position.set(startAlong, 0.11, roadCoord + laneOffset);
    else holder.position.set(roadCoord - laneOffset, 0.11, startAlong);
    holder.rotation.y = homeRotY;
    scene.add(holder);

    trafficSlotsByUrl[spec.url].push({ holder, rotY: spec.rotY, paintHex });

    const maxSpd = 15 + (i % 6) * 3.2;
    trafficCars.push({
      mesh: holder, name: spec.name, carType: spec.carType, paintHex,
      axis, dir, roadCoord, laneOffset, homeRotY,
      maxSpeed: maxSpd, currentSpeed: maxSpd, limit: CITY_HALF - 12,
      isStolen: false, isDestroyed: false, returningToPath: false
    });
  }

  function returnTrafficCarToRoad(tc, pos, yaw) {
    let bestAxis = 'x', bestCoord = 0, bestDist = Infinity;
    for (const coord of avenueCoords) {
      const dz = Math.abs(pos.z - coord);
      if (dz < bestDist) { bestDist = dz; bestAxis = 'x'; bestCoord = coord; }
      const dx = Math.abs(pos.x - coord);
      if (dx < bestDist) { bestDist = dx; bestAxis = 'z'; bestCoord = coord; }
    }
    const dir = bestAxis === 'x' ? (Math.sin(yaw) >= 0 ? 1 : -1) : (Math.cos(yaw) >= 0 ? 1 : -1);
    tc.axis = bestAxis; tc.dir = dir; tc.roadCoord = bestCoord; tc.laneOffset = dir * 3.8;
    tc.homeRotY = bestAxis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
    tc.mesh.position.set(pos.x, 0.11, pos.z);
    tc.mesh.rotation.y = yaw;
    tc.currentSpeed = 4;
    tc.returningToPath = true;
    tc.isStolen = false;
  }

  glbTrafficSpecs.forEach(({ url, size }) => {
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
          child.visible = false; return;
        }
        child.castShadow = false; child.receiveShadow = true;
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

      trafficSlotsByUrl[url].forEach(({ holder, rotY, paintHex }) => {
        const clone = base.clone(true);
        clone.traverse((child) => {
          if (!child.isMesh || !child.material) return;
          const meshName = (child.name || '').toLowerCase();
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          const painted = mats.map((m) => {
            const mName = (m.name || '').toLowerCase();
            const isSkipPart =
              m.transparent ||
              mName.includes('glass') || mName.includes('window') || mName.includes('windshield') ||
              mName.includes('tire') || mName.includes('tyre') || mName.includes('rubber') ||
              mName.includes('wheel') || mName.includes('rim') || mName.includes('brake') ||
              mName.includes('light') || mName.includes('lamp') || mName.includes('exhaust') ||
              mName.includes('interior') || mName.includes('seat') ||
              meshName.includes('wheel') || meshName.includes('tire') || meshName.includes('glass') || meshName.includes('light');
            if (isSkipPart || !m.color) return m;
            const lum = m.color.r * 0.299 + m.color.g * 0.587 + m.color.b * 0.114;
            if (lum > 0.14 || m.map) {
              const cm = m.clone();
              cm.color.setHex(paintHex);
              if (cm.metalness !== undefined) cm.metalness = 0.72;
              if (cm.roughness !== undefined) cm.roughness = 0.22;
              return cm;
            }
            return m;
          });
          child.material = Array.isArray(child.material) ? painted : painted[0];
        });
        const pivot = new THREE.Group(); pivot.rotation.y = rotY; pivot.add(clone); holder.add(pivot);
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
  const fog = new THREE.FogExp2(0xcbe5ff, 0.00038);
  scene.fog = fog;
  let themeIndex = 0;

  function applyTheme(idx) {
    themeIndex = ((idx % themes.length) + themes.length) % themes.length;
    const name = themes[themeIndex];
    saturnGroup.visible = false; blackHoleGroup.visible = false;

    if (name === 'FROST DAYLIGHT') {
      sky.visible = true; stars.visible = false;
      const sunPos = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(62), THREE.MathUtils.degToRad(135));
      sky.material.uniforms['turbidity'].value = 2.0; sky.material.uniforms['rayleigh'].value = 1.6;
      sky.material.uniforms['mieCoefficient'].value = 0.002; sky.material.uniforms['mieDirectionalG'].value = 0.75;
      sky.material.uniforms['sunPosition'].value.copy(sunPos);
      celestialMat.color.setHex(0xffffff); celestialOrb.visible = true; celestialOrb.position.copy(sunPos).multiplyScalar(1400);
      scene.background = new THREE.Color(0x7cc4fa); fog.color.setHex(0xcbe5ff); fog.density = 0.00038;
      hemi.color.setHex(0xe0f2fe); hemi.groundColor.setHex(0x94a3b8); hemi.intensity = 1.35;
      sun.color.setHex(0xf0f9ff); sun.intensity = 2.2; sunDirOffset.copy(sunPos).multiplyScalar(260); sun.position.copy(sunDirOffset);
      rimLight.color.setHex(0xbae6fd); rimLight.intensity = 0.55;
      blvdMat.map = dayBlvdTex; aveMat.map = dayAveTex; smallStreetMat.map = daySmallTex;
      buildingMats.forEach((m, i) => { m.map = cityTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0xcbd5e1); sidewalkMat.color.setHex(0xe2e8f0);
      lampBulbMat.color.setHex(0xe0f2fe); lightPoolMat.opacity = 0.15;
    } else if (name === 'NIGHT NEON') {
      sky.visible = false; stars.visible = true;
      celestialMat.color.setHex(0xe879f9); celestialOrb.visible = true; celestialOrb.position.set(700, 620, -900);
      scene.background = new THREE.Color(0x050816); fog.color.setHex(0x090e24); fog.density = 0.00056;
      hemi.color.setHex(0x38bdf8); hemi.groundColor.setHex(0x3b0764); hemi.intensity = 1.85;
      sun.color.setHex(0xbae6fd); sun.intensity = 2.3; sunDirOffset.set(160, 220, 140); sun.position.copy(sunDirOffset);
      rimLight.color.setHex(0xe879f9); rimLight.intensity = 1.5;
      blvdMat.map = neonBlvdTex; aveMat.map = neonAveTex; smallStreetMat.map = neonSmallTex;
      buildingMats.forEach((m, i) => { m.map = neonTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0x090d1a); sidewalkMat.color.setHex(0x1e293b);
      lampBulbMat.color.setHex(0x00f0ff); lightPoolMat.color.setHex(0x38bdf8); lightPoolMat.opacity = 0.8;
    } else if (name === 'SATURN HORIZON') {
      sky.visible = true; stars.visible = true; saturnGroup.visible = true; celestialOrb.visible = false;
      const sunPos = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(58), THREE.MathUtils.degToRad(45));
      sky.material.uniforms['turbidity'].value = 5.5; sky.material.uniforms['rayleigh'].value = 2.3;
      sky.material.uniforms['mieCoefficient'].value = 0.004; sky.material.uniforms['mieDirectionalG'].value = 0.8;
      sky.material.uniforms['sunPosition'].value.copy(sunPos);
      scene.background = new THREE.Color(0x38bdf8); fog.color.setHex(0xfef3c7); fog.density = 0.00036;
      hemi.color.setHex(0xfef9c3); hemi.groundColor.setHex(0xd97706); hemi.intensity = 1.45;
      sun.color.setHex(0xfef08a); sun.intensity = 2.35; sunDirOffset.copy(sunPos).multiplyScalar(260); sun.position.copy(sunDirOffset);
      rimLight.color.setHex(0x38bdf8); rimLight.intensity = 0.75;
      blvdMat.map = dayBlvdTex; aveMat.map = dayAveTex; smallStreetMat.map = daySmallTex;
      buildingMats.forEach((m, i) => { m.map = cityTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0xfde68a); sidewalkMat.color.setHex(0xfef3c7);
      lampBulbMat.color.setHex(0xfef08a); lightPoolMat.opacity = 0.15;
    } else {
      sky.visible = false; stars.visible = true; blackHoleGroup.visible = true; celestialOrb.visible = false;
      scene.background = new THREE.Color(0x1e293b); fog.color.setHex(0x334155); fog.density = 0.00040;
      hemi.color.setHex(0xfef3c7); hemi.groundColor.setHex(0x64748b); hemi.intensity = 1.75;
      sun.color.setHex(0xfde68a); sun.intensity = 2.45; sunDirOffset.set(220, 210, -240); sun.position.copy(sunDirOffset);
      rimLight.color.setHex(0xfb923c); rimLight.intensity = 1.1;
      blvdMat.map = dayBlvdTex; aveMat.map = dayAveTex; smallStreetMat.map = daySmallTex;
      buildingMats.forEach((m, i) => { m.map = cityTexes[i]; m.needsUpdate = true; });
      cityLandmassMat.color.setHex(0x94a3b8); sidewalkMat.color.setHex(0xcbd5e1);
      lampBulbMat.color.setHex(0xfef08a); lightPoolMat.color.setHex(0xfb923c); lightPoolMat.opacity = 0.35;
    }

    if (envCache[name]) scene.environment = envCache[name];
    blvdMat.needsUpdate = true; aveMat.needsUpdate = true; smallStreetMat.needsUpdate = true;
    if (renderer && renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    return name;
  }

  applyTheme(1);

  cargoDetailGroup.visible = false;
  trackDetailGroup.visible = false;
  airportDetailGroup.visible = false;

  function updateZoneLOD(_focusPos, { nearOrInCargo = false, nearOrInTrack = false, nearOrInAirport = false } = {}) {
    cargoDetailGroup.visible = !!nearOrInCargo;
    trackDetailGroup.visible = !!nearOrInTrack;
    airportDetailGroup.visible = !!nearOrInAirport;
  }

  function getSurfaceInfo(x, z, currentY = 0) {
    if (worldObj.getIslandSurfaceHeight) {
      const islY = worldObj.getIslandSurfaceHeight(x, z);
      if (islY !== null) return { y: islY, slopeZ: 0 };
    }
    if (worldObj.isWaterAt && worldObj.isWaterAt(x, z)) return { y: -2.0, slopeZ: 0 };

    for (const sz of surfaceZones) {
      if (sz.type === 'ramp_z' && x >= sz.minX && x <= sz.maxX) {
        const minZ = Math.min(sz.zStart, sz.zEnd), maxZ = Math.max(sz.zStart, sz.zEnd);
        if (z >= minZ && z <= maxZ) {
          const t = THREE.MathUtils.clamp((z - sz.zStart) / (sz.zEnd - sz.zStart), 0, 1);
          const rampY = THREE.MathUtils.lerp(sz.yStart, sz.yEnd, t);
          if (Math.abs(currentY - rampY) < 4.8) {
            return { y: rampY + 0.16, slopeZ: (sz.yEnd - sz.yStart) / (sz.zEnd - sz.zStart) };
          }
        }
      }
    }

    let bestDeckY = 0.09;
    for (const sz of surfaceZones) {
      if (sz.type === 'deck' && x >= sz.minX && x <= sz.maxX && z >= sz.minZ && z <= sz.maxZ) {
        if (currentY >= sz.y - 3.4 && sz.y + 0.09 > bestDeckY) bestDeckY = sz.y + 0.09;
      }
    }
    return { y: bestDeckY, slopeZ: 0 };
  }

  const worldObj = {
    isMobile, decoPools, hqTrees,
    sun, sunDirOffset, shadowRange: SHADOW_RANGE,
    updateZoneLOD,
    hqZone, hqStartPos, garagePos, garageSpawnPos, northCargoZone, parkingZones,
    parkedCars: garageBatcher.parkedCars,
    stealParkedCar: garageBatcher.stealParkedCar,
    colliders, mapStructures, rooftopHelipads, garageGates, roadNetwork, smallStreets, buildings, trafficCars, boostPads, trackProps, cargoProps, airportProps,
    skyRig, snowWeather, rainWeather, saturnGroup, blackHoleGroup,
    trailTex, trailMesh, deliveryTrailWallsMesh,
    airportTrailTex, airportTrailMesh, airportTrailWallsMesh,
    deliveryTargetGroup, deliveryRing, deliverySkyHalo,
    planeRings, setPlaneRingsVisible, resetPlaneRings,
    airportHangarBays, airportHelipadPos, isOnRunway,
    setAirportTaxiTrail,
    getAirportTaxiWaypoints: () => activeAirportTaxiWaypoints,
    getHangarZoneAt: (x, z) => {
      for (const hz of hangarZones) {
        if (x >= hz.minX && x <= hz.maxX && z >= hz.minZ && z <= hz.maxZ) return hz;
      }
      return null;
    },
    raceTrackCurve, raceStartPos, raceStartYaw, raceGaragePos, raceGarageYaw, raceCheckpoints, raceGate,
    constrainToRaceTrack,
    returnTrafficCarToRoad,
    northStartPos, deliveryStages, setDeliveryStageMarker,
    getSurfaceInfo,
    getSurfaceHeight: (x, z, currentY = 0) => getSurfaceInfo(x, z, currentY).y,
    getParkingZoneAt: (x, z) => {
      for (const pz of parkingZones) {
        if (x >= pz.minX && x <= pz.maxX && z >= pz.minZ && z <= pz.maxZ) return pz;
      }
      return null;
    },
    getDeliveryWaypoints: () => activeTrailWaypoints,
    cityHalf: 1550,
    blockStep: BLOCK_STEP,
    landmarks: [
      { label: 'HQ',  x: 56,   z: 52,   color: '#00f0ff' },
      { label: 'AIR', x: 750,  z: 0,    color: '#22c55e' },
      { label: 'TRK', x: raceGaragePos.x, z: raceGaragePos.z, color: '#ff2a85' },
      { label: 'CRG', x: northStartPos.x, z: northStartPos.z, color: '#10b981' },
      { label: 'BAY', x: 0,    z: 510,  color: '#38bdf8' }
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
let trackAnimTime = 0;
let cargoAnimTime = 0;
let airportAnimTime = 0;
let worldBeaconTime = 0;

function isPointBlockedForTraffic(x, z, world) {
  const pad = 2.6;
  const hq = world.hqZone;
  if (hq && x >= hq.minX - pad && x <= hq.maxX + pad && z >= hq.minZ - pad && z <= hq.maxZ + pad) return true;
  const pZones = world.parkingZones || [];
  for (let i = 0; i < pZones.length; i++) {
    const pz = pZones[i];
    if (x >= pz.minX - pad && x <= pz.maxX + pad && z >= pz.minZ - pad && z <= pz.maxZ + pad) return true;
  }
  return false;
}

export function updateWorldProps(dt, world, focusPos = null, frameCount = 0) {
  if (!world) return;
  worldBeaconTime += dt;

  if (focusPos && world.skyRig) world.skyRig.position.set(focusPos.x, 0, focusPos.z);

  // Player-following shadow camera snapped to shadow texels (sharp live shadows, zero shimmer)
  if (focusPos && world.sun && world.sunDirOffset) {
    const texel = (world.shadowRange * 2) / 2048;
    const sx = Math.round(focusPos.x / texel) * texel;
    const sz = Math.round(focusPos.z / texel) * texel;
    world.sun.target.position.set(sx, 0, sz);
    world.sun.position.set(
      sx + world.sunDirOffset.x,
      world.sunDirOffset.y,
      sz + world.sunDirOffset.z
    );
  }

  if (world.saturnGroup && world.saturnGroup.visible) world.saturnGroup.children[0].rotation.y += dt * 0.04;
  if (world.blackHoleGroup && world.blackHoleGroup.visible) world.blackHoleGroup.children[3].rotation.z += dt * 0.18;
  if (world.trailTex) world.trailTex.offset.y -= dt * 2.4;
  if (world.airportTrailTex) world.airportTrailTex.offset.y -= dt * 2.6;

  if (world.hqTrees) {
    for (let i = 0; i < world.hqTrees.length; i++) {
      const t = world.hqTrees[i];
      t.crown.rotation.z = Math.sin(worldBeaconTime * 1.9 + t.phase) * 0.07;
      t.crown.rotation.x = Math.cos(worldBeaconTime * 1.4 + t.phase) * 0.05;
    }
  }

  if (world.deliveryTrailWallsMesh && world.deliveryTrailWallsMesh.visible) {
    world.deliveryTrailWallsMesh.scale.y = 1.0;
    world.deliveryTrailWallsMesh.material.opacity = 0.72 + Math.sin(worldBeaconTime * 3.5) * 0.18;
  }
  if (world.airportTrailWallsMesh && world.airportTrailWallsMesh.visible) {
    world.airportTrailWallsMesh.scale.y = 1.0;
    world.airportTrailWallsMesh.material.opacity = 0.72 + Math.sin(worldBeaconTime * 3.5) * 0.18;
  }

  if (world.deliveryTargetGroup && world.deliveryTargetGroup.visible) {
    const p = 1.0 + Math.sin(worldBeaconTime * 4.0) * 0.12;
    if (world.deliveryRing) world.deliveryRing.scale.set(p, p, 1);
    if (world.deliverySkyHalo) {
      world.deliverySkyHalo.rotation.z += dt * 2.0;
      world.deliverySkyHalo.position.y = 38 + Math.sin(worldBeaconTime * 2.5) * 3.5;
    }
  }

  if (focusPos && focusPos.x > 462 && world.airportProps) {
    airportAnimTime += dt;
    const ap = world.airportProps;
    if (ap.radar) ap.radar.rotation.y += dt * 1.1;
    if (ap.windsock) {
      ap.windsock.rotation.y = Math.sin(airportAnimTime * 1.6) * 0.25;
      ap.windsock.rotation.z = -0.18 + Math.sin(airportAnimTime * 4.2) * 0.08;
    }
    for (const bc of ap.beacons) {
      bc.mesh.scale.setScalar(0.75 + Math.sin(airportAnimTime * 5.0 + bc.phase) * 0.35);
    }
  }

  if (focusPos && focusPos.z < -450 && world.cargoProps) {
    cargoAnimTime += dt;
    const cp = world.cargoProps;
    for (const tr of cp.gantryTrolleys) tr.mesh.position.x = tr.baseX + Math.sin(cargoAnimTime * tr.speed + tr.phase) * tr.range;
    for (const h of cp.hoists) h.mesh.position.y = THREE.MathUtils.lerp(h.minY, h.maxY, 0.5 + 0.5 * Math.sin(cargoAnimTime * h.speed + h.phase));
    for (const ws of cp.weldSparks) {
      const wave = Math.sin(cargoAnimTime * 26 + ws.phase) * Math.sin(cargoAnimTime * 7.3 + ws.phase);
      ws.mesh.visible = wave > 0.28;
      if (ws.mesh.visible) { ws.mesh.scale.setScalar(0.65 + wave * 1.35); ws.mesh.rotation.y += dt * 12; }
    }
    for (const bc of cp.beacons) bc.mesh.scale.setScalar(0.75 + Math.sin(cargoAnimTime * 5.0 + bc.phase) * 0.35);
  }

  if (focusPos && focusPos.x < -462 && world.trackProps) {
    trackAnimTime += dt;
    const tp = world.trackProps;
    for (const e of tp.embers) {
      e.mesh.position.y += e.speed * dt;
      if (e.mesh.position.y > e.maxY) e.mesh.position.set(e.baseX + (Math.random() - 0.5) * e.spread, e.startY, e.baseZ + (Math.random() - 0.5) * e.spread);
      e.mesh.rotation.y += dt * 3;
    }
    for (const o of tp.orbiters) {
      const a = trackAnimTime * o.speed + o.phase;
      if (o.r > 0) o.mesh.position.set(o.cx + Math.cos(a) * o.r, o.baseY + Math.sin(trackAnimTime * 2.3 + o.phase) * 2.0, o.cz + Math.sin(a) * o.r);
      else o.mesh.position.y = o.baseY + Math.sin(trackAnimTime * 2.0) * 1.4;
      o.mesh.rotation.y += dt * 1.8;
    }
    for (const ar of tp.auroraRings) { ar.mesh.rotation.z += dt * 0.85; ar.mesh.position.y = ar.baseY + Math.sin(trackAnimTime * 1.4) * 1.6; }
    for (const w of tp.windmills) w.rotation.z -= dt * 1.7;
    for (const p of tp.palms) p.grp.rotation.z = Math.sin(trackAnimTime * 1.8 + p.phase) * 0.06;
    for (const b of tp.beams) b.rotation.y += dt * 0.95;
  }

  if (world.decoPools && frameCount % 8 === 0) {
    const bList = world.buildings;
    for (let i = 0; i < bList.length; i++) {
      const b = bList[i];
      if (b.destroyed && !b.decoCleared) {
        b.decoCleared = true;
        if (b.decoRefs) {
          for (const ref of b.decoRefs) {
            const inst = world.decoPools[ref.pool]?.[ref.c];
            if (inst) { inst.setMatrixAt(ref.i, zeroMatrix); inst.instanceMatrix.needsUpdate = true; }
          }
        }
      }
    }
  }

  if (focusPos && world.garageGates) {
    for (const gate of world.garageGates) {
      const near = focusPos.distanceTo(gate.triggerPos) < 26 && focusPos.y < 5;
      gate.angle = THREE.MathUtils.lerp(gate.angle, near ? Math.PI * 0.46 * (gate.openDir || 1) : 0, Math.min(1, dt * 6));
      gate.armPivot.rotation.z = gate.angle;
      gate.statusMat.color.setHex(near ? 0x22c55e : 0xef4444);
    }
  }

  if (focusPos && world.snowWeather && world.snowWeather.pts.visible) {
    const sw = world.snowWeather; sw.pts.position.set(focusPos.x, 0, focusPos.z);
    const pos = sw.pts.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) { let y = pos.getY(i) - 8.5 * dt; if (y < 0) y = sw.height; pos.setY(i, y); }
    pos.needsUpdate = true;
  }

  if (focusPos && world.rainWeather && world.rainWeather.pts.visible) {
    const rw = world.rainWeather; rw.pts.position.set(focusPos.x, 0, focusPos.z);
    const pos = rw.pts.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) { let y = pos.getY(i) - 48 * dt; if (y < 0) y = rw.height; pos.setY(i, y); }
    pos.needsUpdate = true;
  }

  const cars = world.trafficCars || [];
  const cullDistSq = 280 * 280;

  for (let i = 0; i < cars.length; i++) {
    const tc = cars[i];
    if (tc.isStolen || tc.isDestroyed) continue;

    if (focusPos) {
      const dpx = focusPos.x - tc.mesh.position.x, dpz = focusPos.z - tc.mesh.position.z;
      tc.mesh.visible = (dpx * dpx + dpz * dpz) < cullDistSq;
    }

    if (tc.returningToPath) {
      const targetLane = tc.axis === 'x' ? tc.roadCoord + tc.laneOffset : tc.roadCoord - tc.laneOffset;
      const laneErr = tc.axis === 'x' ? (targetLane - tc.mesh.position.z) : (targetLane - tc.mesh.position.x);
      const moveSpd = 14 * dt;
      if (Math.abs(laneErr) > 0.6) {
        const stepX = tc.axis === 'x' ? tc.dir * moveSpd * 0.5 : Math.sign(laneErr) * Math.min(Math.abs(laneErr), moveSpd);
        const stepZ = tc.axis === 'x' ? Math.sign(laneErr) * Math.min(Math.abs(laneErr), moveSpd) : tc.dir * moveSpd * 0.5;
        tc.mesh.position.x += stepX; tc.mesh.position.z += stepZ;
        const steerYaw = Math.atan2(stepX, stepZ);
        const diff = ((steerYaw - tc.mesh.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        tc.mesh.rotation.y += diff * Math.min(1, dt * 6);
        continue;
      } else {
        if (tc.axis === 'x') tc.mesh.position.z = targetLane;
        else tc.mesh.position.x = targetLane;
        const diff = ((tc.homeRotY - tc.mesh.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        tc.mesh.rotation.y += diff * Math.min(1, dt * 8);
        if (Math.abs(diff) < 0.08) { tc.mesh.rotation.y = tc.homeRotY; tc.returningToPath = false; }
        continue;
      }
    }

    let blocked = false;
    if (tc.mesh.visible) {
      const fx = tc.axis === 'x' ? tc.dir : 0, fz = tc.axis === 'z' ? tc.dir : 0;
      for (let j = 0; j < cars.length; j++) {
        if (i === j || cars[j].isStolen || cars[j].isDestroyed || !cars[j].mesh.visible) continue;
        const other = cars[j];
        const dx = other.mesh.position.x - tc.mesh.position.x, dz = other.mesh.position.z - tc.mesh.position.z;
        const forwardDist = dx * fx + dz * fz, sideDist = Math.abs(dx * -fz + dz * fx);
        const sameAxis = other.axis === tc.axis;
        if (sameAxis && forwardDist > 0.5 && forwardDist < 14.0 && sideDist < 4.2) { blocked = true; break; }
        if (!sameAxis && forwardDist > 1.5 && forwardDist < 13.5 && sideDist < 7.5 && i > j) { blocked = true; break; }
      }
      if (!blocked && focusPos) {
        const dx = focusPos.x - tc.mesh.position.x, dz = focusPos.z - tc.mesh.position.z;
        const forwardDist = dx * fx + dz * fz, sideDist = Math.abs(dx * -fz + dz * fx);
        if (forwardDist > 0.5 && forwardDist < 13.0 && sideDist < 4.2) blocked = true;
      }
    }

    tc.currentSpeed = THREE.MathUtils.lerp(tc.currentSpeed, blocked ? 0 : tc.maxSpeed, Math.min(1, dt * (blocked ? 10 : 4.5)));
    let nextX = tc.mesh.position.x, nextZ = tc.mesh.position.z;
    if (tc.axis === 'x') {
      nextX += tc.dir * tc.currentSpeed * dt;
      if (nextX > tc.limit) nextX = -tc.limit;
      if (nextX < -tc.limit) nextX = tc.limit;
    } else {
      nextZ += tc.dir * tc.currentSpeed * dt;
      if (nextZ > tc.limit) nextZ = -tc.limit;
      if (nextZ < -tc.limit) nextZ = tc.limit;
    }

    if (isPointBlockedForTraffic(nextX, nextZ, world)) {
      if (tc.axis === 'x') tc.mesh.position.x = -tc.dir * tc.limit;
      else tc.mesh.position.z = -tc.dir * tc.limit;
    } else {
      tc.mesh.position.x = nextX; tc.mesh.position.z = nextZ;
    }
  }
}

const COLLIDER_CELL = 64;

function getColliderGrid(colliders) {
  if (colliders._grid && colliders._gridCount === colliders.length) {
    return colliders._grid;
  }
  const grid = new Map();
  for (let i = 0; i < colliders.length; i++) {
    const b = colliders[i];
    if (!b || b.minX > 90000) continue;
    const minCX = Math.floor(b.minX / COLLIDER_CELL);
    const maxCX = Math.floor(b.maxX / COLLIDER_CELL);
    const minCZ = Math.floor(b.minZ / COLLIDER_CELL);
    const maxCZ = Math.floor(b.maxZ / COLLIDER_CELL);
    for (let cx = minCX; cx <= maxCX; cx++) {
      for (let cz = minCZ; cz <= maxCZ; cz++) {
        const key = `${cx},${cz}`;
        let list = grid.get(key);
        if (!list) { list = []; grid.set(key, list); }
        list.push(b);
      }
    }
  }
  colliders._grid = grid;
  colliders._gridCount = colliders.length;
  return grid;
}

const _seenColliders = new Set();

export function resolveBuildingCollision(pos, radius, colliders) {
  let hit = false;
  const py = pos.y || 0;
  const rSq = radius * radius;

  if (colliders.trackWalls && pos.x < -470 && py < 3.0) {
    const walls = colliders.trackWalls;
    for (let i = 0; i < walls.length; i++) {
      const w = walls[i];
      if (pos.x + radius < w.minX || pos.x - radius > w.maxX || pos.z + radius < w.minZ || pos.z - radius > w.maxZ) continue;
      const abx = w.bx - w.ax, abz = w.bz - w.az;
      const abLenSq = abx * abx + abz * abz || 1;
      let t = ((pos.x - w.ax) * abx + (pos.z - w.az) * abz) / abLenSq;
      if (t < 0) t = 0; else if (t > 1) t = 1;
      const cx = w.ax + abx * t, cz = w.az + abz * t;
      const dx = pos.x - cx, dz = pos.z - cz;
      const minDist = radius + w.halfThick;
      const distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq) || 0.001;
        pos.x += (dx / dist) * (minDist - dist);
        pos.z += (dz / dist) * (minDist - dist);
        hit = true;
      }
    }
  }

  const grid = getColliderGrid(colliders);
  const minCX = Math.floor((pos.x - radius) / COLLIDER_CELL);
  const maxCX = Math.floor((pos.x + radius) / COLLIDER_CELL);
  const minCZ = Math.floor((pos.z - radius) / COLLIDER_CELL);
  const maxCZ = Math.floor((pos.z + radius) / COLLIDER_CELL);
  _seenColliders.clear();

  for (let cx = minCX; cx <= maxCX; cx++) {
    for (let cz = minCZ; cz <= maxCZ; cz++) {
      const list = grid.get(`${cx},${cz}`);
      if (!list) continue;
      for (let i = 0; i < list.length; i++) {
        const box = list[i];
        if (_seenColliders.has(box)) continue;
        _seenColliders.add(box);

        if (pos.x + radius < box.minX || pos.x - radius > box.maxX || pos.z + radius < box.minZ || pos.z - radius > box.maxZ) continue;
        if (box.minY !== undefined && py + 1.5 < box.minY) continue;
        if (box.maxY !== undefined && py > box.maxY) continue;

        if (box.shape === 'circle') {
          const dx = pos.x - box.cx, dz = pos.z - box.cz;
          const minDist = box.r + radius, distSq = dx * dx + dz * dz;
          if (distSq < minDist * minDist) {
            const dist = Math.sqrt(distSq) || 0.001;
            pos.x += (dx / dist) * (minDist - dist);
            pos.z += (dz / dist) * (minDist - dist);
            hit = true;
          }
        } else {
          const closestX = Math.max(box.minX, Math.min(pos.x, box.maxX));
          const closestZ = Math.max(box.minZ, Math.min(pos.z, box.maxZ));
          const dx = pos.x - closestX, dz = pos.z - closestZ;
          const distSq = dx * dx + dz * dz;

          if (distSq === 0) {
            const penLeft = pos.x - box.minX;
            const penRight = box.maxX - pos.x;
            const penTop = pos.z - box.minZ;
            const penBottom = box.maxZ - pos.z;
            const minPen = Math.min(penLeft, penRight, penTop, penBottom);
            if (minPen === penLeft) pos.x = box.minX - radius;
            else if (minPen === penRight) pos.x = box.maxX + radius;
            else if (minPen === penTop) pos.z = box.minZ - radius;
            else pos.z = box.maxZ + radius;
            hit = true;
          } else if (distSq < rSq) {
            const dist = Math.sqrt(distSq);
            pos.x += (dx / dist) * (radius - dist);
            pos.z += (dz / dist) * (radius - dist);
            hit = true;
          }
        }
      }
    }
  }
  return hit;
}
