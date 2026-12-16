import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const southLoader = new GLTFLoader();
const southDraco = new DRACOLoader();
southDraco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
southLoader.setDRACOLoader(southDraco);

function createDeepWaterTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');

  const grad = g.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#024d78');
  grad.addColorStop(0.5, '#0369a1');
  grad.addColorStop(1, '#02598a');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 220; i++) {
    const x = (i * 53) % 256;
    const y = (i * 97) % 256;
    const w = 16 + (i % 30);
    g.fillStyle = i % 2 === 0 ? 'rgba(14, 165, 233, 0.25)' : 'rgba(7, 89, 133, 0.35)';
    g.fillRect(x, y, w, 4);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(38, 38);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShimmerTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);

  for (let i = 0; i < 140; i++) {
    const x = (i * 71) % 256;
    const y = (i * 113) % 256;
    const w = 14 + (i % 24);
    g.fillStyle = i % 3 === 0 ? 'rgba(224, 242, 254, 0.22)' : 'rgba(56, 189, 248, 0.16)';
    g.fillRect(x, y, w, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(46, 46);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodPlankTex() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#78350f';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = (y / 32) % 2 === 0 ? '#92400e' : '#854d0e';
    g.fillRect(0, y + 2, 256, 28);
    g.fillStyle = '#451a03';
    g.fillRect(0, y, 256, 3);
    for (let x = 24; x < 256; x += 64) {
      g.fillStyle = '#29150a';
      g.fillRect(x, y + 10, 4, 4);
      g.fillRect(x, y + 20, 4, 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createArrivalRoadTex(accentHex = '#00f0ff', repeatY = 6) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');

  g.fillStyle = '#141923';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1800; i++) {
    const v = 24 + (i % 16);
    g.fillStyle = `rgb(${v},${v + 3},${v + 7})`;
    g.fillRect((i * 73) % 512, (i * 137) % 512, 2, 2);
  }

  g.fillStyle = accentHex;
  g.fillRect(4, 0, 6, 512);
  g.fillRect(502, 0, 6, 512);
  g.fillStyle = '#f8fafc';
  g.fillRect(14, 0, 9, 512);
  g.fillRect(489, 0, 9, 512);

  g.fillStyle = '#fbbf24';
  g.fillRect(245, 0, 8, 512);
  g.fillRect(259, 0, 8, 512);

  g.fillStyle = 'rgba(248, 250, 252, 0.85)';
  for (let y = 16; y < 512; y += 64) {
    g.fillRect(130, y, 7, 36);
    g.fillRect(375, y, 7, 36);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGantrySignTex(title, sub, accent) {
  const c = document.createElement('canvas');
  c.width = 768; c.height = 192;
  const g = c.getContext('2d');
  g.fillStyle = '#090e1c';
  g.fillRect(0, 0, 768, 192);
  g.strokeStyle = accent;
  g.lineWidth = 10;
  g.strokeRect(8, 8, 752, 176);

  g.textAlign = 'center';
  g.fillStyle = '#ffffff';
  g.font = 'bold 44px sans-serif';
  g.fillText(title, 384, 86);
  g.fillStyle = accent;
  g.font = 'bold 26px monospace';
  g.fillText(sub, 384, 144);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTerrainTex(baseHex, speckA, speckB) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = baseHex;
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 600; i++) {
    g.fillStyle = i % 2 === 0 ? speckA : speckB;
    g.fillRect((i * 41) % 128, (i * 79) % 128, 3, 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createIslandSignTex(title, sub, accent) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 192;
  const g = c.getContext('2d');
  g.fillStyle = '#090e1c';
  g.fillRect(0, 0, 512, 192);
  g.strokeStyle = accent;
  g.lineWidth = 10;
  g.strokeRect(8, 8, 496, 176);
  g.fillStyle = '#ffffff';
  g.font = 'bold 36px sans-serif';
  g.textAlign = 'center';
  g.fillText(title, 256, 84);
  g.fillStyle = accent;
  g.font = 'bold 23px monospace';
  g.fillText(sub, 256, 140);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Watercraft {
  constructor(scene, { x, z, yaw = 0, type = 'steamer' }) {
    this.type = type;
    this.isWatercraft = true;
    this.isAircraft = false;
    this.isTank = false;
    this.name = type === 'ship' ? 'Neon Vice Mega Ship' : "Alman's Streamer";
    this.soundProfile = type === 'ship' ? 'tank' : 'quantum';
    this.boostAudioUrl = null;
    this.scene = scene;

    this.root = new THREE.Group();
    this.root.position.set(x, 0.15, z);
    this.root.rotation.y = yaw;
    scene.add(this.root);

    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    this.yaw = yaw;
    this.speed = 0;
    this.maxSpeed = type === 'ship' ? 210 : 68;
    this.boostSpeed = type === 'ship' ? 278 : 98;
    this.nitro = 100;
    this.isBoosting = false;
    this.driftIntensity = 0;
    this.bobPhase = Math.random() * Math.PI * 2;
    this.wakeMesh = null;

    this.splashTimer = 0;
    this.splashCursor = 0;
    const splashGeo = new THREE.SphereGeometry(type === 'ship' ? 0.9 : 0.42, 6, 6);
    const splashMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.84 });
    this.splashPool = [];
    for (let i = 0; i < 24; i++) {
      const mesh = new THREE.Mesh(splashGeo, splashMat);
      mesh.visible = false;
      scene.add(mesh);
      this.splashPool.push({ mesh, vx: 0, vy: 0, vz: 0, age: 1, maxAge: 0.4, active: false });
    }

    if (type === 'steamer') {
      this._loadSteamerGLB();
    } else {
      this._buildMesh();
    }
  }

  _addSteamerMarineDetails() {
    const redLight = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    redLight.position.set(-1.75, 1.55, 1.8);
    const greenLight = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    greenLight.position.set(1.75, 1.55, 1.8);
    const mastLight = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
    mastLight.position.set(0, 3.65, -0.4);
    this.wakeMesh = null;
    this.bodyGroup.add(redLight, greenLight, mastLight);
  }

  _loadSteamerGLB() {
    southLoader.load(
      './models/streamer.glb',
      (gltf) => {
        const model = gltf.scene;
        model.updateMatrixWorld(true);
        const validMeshes = [];
        model.traverse((c) => {
          if (!c.isMesh) return;
          const n = (c.name || '').toLowerCase();
          const b = new THREE.Box3().setFromObject(c);
          const s = b.getSize(new THREE.Vector3());
          const isFlat = s.y < Math.max(s.x, s.z) * 0.04 && (s.x > 0.8 || s.z > 0.8);
          if (
            isFlat ||
            n.includes('floor') || n.includes('ground') || n.includes('shadow') ||
            n.includes('plane') || n.includes('base') || n.includes('water') || n.includes('line')
          ) {
            c.visible = false;
            return;
          }
          c.castShadow = false;
          c.receiveShadow = true;
          validMeshes.push(c);
        });

        const box = new THREE.Box3();
        validMeshes.forEach((m) => box.expandByObject(m));
        const size = box.getSize(new THREE.Vector3());
        model.scale.setScalar(11.2 / (Math.max(size.x, size.y, size.z) || 1));
        model.updateMatrixWorld(true);

        const finalBox = new THREE.Box3();
        validMeshes.forEach((m) => finalBox.expandByObject(m));
        const center = finalBox.getCenter(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= finalBox.min.y;
        this.bodyGroup.add(model);
        this._addSteamerMarineDetails();
      },
      undefined,
      () => this._buildMesh()
    );
  }

  _buildMesh() {
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.35 });
    const hullNavyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 });
    const teakMat = new THREE.MeshStandardMaterial({ map: createWoodPlankTex(), roughness: 0.72 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.15, metalness: 0.92 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.08, metalness: 0.92 });
    const neonCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const neonPink = new THREE.MeshBasicMaterial({ color: 0xff2a85 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, metalness: 0.3 });

    if (this.type === 'ship') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(14, 5.5, 48), hullNavyMat);
      hull.position.y = 2.2;
      this.bodyGroup.add(hull);

      const bow = new THREE.Mesh(new THREE.ConeGeometry(9.8, 14, 4), hullNavyMat);
      bow.rotation.x = Math.PI / 2;
      bow.rotation.y = Math.PI / 4;
      bow.position.set(0, 2.2, 31);
      this.bodyGroup.add(bow);

      const deck1 = new THREE.Mesh(new THREE.BoxGeometry(12.6, 3.8, 36), whiteMat);
      deck1.position.set(0, 6.8, -2);
      const deck2 = new THREE.Mesh(new THREE.BoxGeometry(10.4, 3.4, 24), whiteMat);
      deck2.position.set(0, 10.4, -4);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(11.6, 2.8, 6.5), glassMat);
      bridge.position.set(0, 13.4, 5);
      this.bodyGroup.add(deck1, deck2, bridge);

      [-6, -14].forEach((sz) => {
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 7.5, 12), hullNavyMat);
        stack.position.set(0, 15.2, sz);
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.9, 12), neonPink);
        ring.position.set(0, 17.5, sz);
        this.bodyGroup.add(stack, ring);
      });

      [-7.1, 7.1].forEach((sx) => {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 46), neonCyan);
        stripe.position.set(sx, 4.4, 0);
        this.bodyGroup.add(stripe);
      });
    } else {
      const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 8.2), hullNavyMat);
      lowerHull.position.set(0, 0.48, -0.4);
      const upperHull = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.52, 8.4), whiteMat);
      upperHull.position.set(0, 1.05, -0.35);
      const bow = new THREE.Mesh(new THREE.ConeGeometry(2.45, 3.6, 4), whiteMat);
      bow.rotation.x = Math.PI / 2;
      bow.rotation.y = Math.PI / 4;
      bow.scale.set(1.0, 1.0, 0.46);
      bow.position.set(0, 0.88, 5.45);
      const teakDeck = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.14, 7.6), teakMat);
      teakDeck.position.set(0, 1.35, -0.3);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.05, 3.1), whiteMat);
      cabin.position.set(0, 1.85, 0.6);
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.82, 1.25), glassMat);
      windshield.position.set(0, 1.92, 2.25);
      windshield.rotation.x = -0.38;
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.52, 2.4), glassMat);
      sideGlass.position.set(0, 1.96, 0.55);

      const radarArch = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.11, 8, 18, Math.PI), chromeMat);
      radarArch.position.set(0, 2.38, -0.6);
      const radarDome = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.22, 12), whiteMat);
      radarDome.position.set(0, 3.72, -0.6);

      [-0.72, 0.72].forEach((ox) => {
        const motor = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 0.65), hullNavyMat);
        motor.position.set(ox, 0.92, -4.65);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 6.4), chromeMat);
        rail.position.set(ox > 0 ? 1.56 : -1.56, 1.55, 0.2);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 8.2), neonCyan);
        trim.position.set(ox > 0 ? 1.79 : -1.79, 0.92, -0.35);
        this.bodyGroup.add(motor, rail, trim);
      });

      const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.82, 1.45), goldMat);
      cargo.position.set(0, 1.78, -2.55);

      this.bodyGroup.add(lowerHull, upperHull, bow, teakDeck, cabin, windshield, sideGlass, radarArch, radarDome, cargo);
      this._addSteamerMarineDetails();
    }
  }

  _spawnSplash(isBoost) {
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    const backDist = this.type === 'ship' ? 24 : 5.2;
    const sideSpread = this.type === 'ship' ? 5.5 : 1.7;
    const count = isBoost ? 3 : 1;

    for (let i = 0; i < count; i++) {
      const s = this.splashPool[this.splashCursor];
      this.splashCursor = (this.splashCursor + 1) % this.splashPool.length;
      const side = (Math.random() - 0.5) * 2 * sideSpread;
      s.mesh.position.set(
        this.root.position.x - sin * backDist + cos * side,
        0.25,
        this.root.position.z - cos * backDist - sin * side
      );
      s.mesh.scale.setScalar(1);
      s.mesh.visible = true;
      s.vx = -sin * (isBoost ? 10 : 2) + cos * side * (isBoost ? 2.4 : 0.6);
      s.vy = isBoost ? (3.5 + Math.random() * 4.5) : 0.4;
      s.vz = -cos * (isBoost ? 10 : 2) - sin * side * (isBoost ? 2.4 : 0.6);
      s.age = 0;
      s.maxAge = isBoost ? 0.52 : 0.32;
      s.active = true;
    }
  }

  update(dt, keys, isControlled, world) {
    let accel = 0;
    let steer = 0;

    if (isControlled) {
      if (keys['KeyW'] || keys['ArrowUp']) accel += 1;
      if (keys['KeyS'] || keys['ArrowDown']) accel -= 1;
      if (keys['KeyA'] || keys['ArrowLeft']) steer += 1;
      if (keys['KeyD'] || keys['ArrowRight']) steer -= 1;
      this.isBoosting = !!(keys['ShiftLeft'] || keys['ShiftRight']) && accel > 0;
    } else {
      this.isBoosting = false;
    }

    const top = this.isBoosting ? this.boostSpeed : this.maxSpeed;
    const power = this.type === 'ship' ? (this.isBoosting ? 120 : 65) : (this.isBoosting ? 58 : 38);

    if (accel > 0) this.speed = Math.min(top, this.speed + power * dt);
    else if (accel < 0) this.speed = Math.max(-18, this.speed - 28 * dt);
    else this.speed *= Math.pow(0.32, dt);

    const turnRate = this.type === 'ship' ? 0.65 : 1.75;
    if (Math.abs(this.speed) > 1.2) {
      this.yaw += steer * turnRate * (this.speed >= 0 ? 1 : -1) * dt;
    }

    const nextX = this.root.position.x + Math.sin(this.yaw) * this.speed * dt;
    const nextZ = this.root.position.z + Math.cos(this.yaw) * this.speed * dt;

    const currentlyInWater = !world?.isWaterAt || world.isWaterAt(this.root.position.x, this.root.position.z);
    const nextInWater = !world?.isWaterAt || world.isWaterAt(nextX, nextZ);

    if (nextInWater || !currentlyInWater) {
      this.root.position.x = THREE.MathUtils.clamp(nextX, -1500, 1500);
      this.root.position.z = THREE.MathUtils.clamp(nextZ, -900, 900);
    } else {
      this.speed *= -0.3;
    }

    this.bobPhase += dt * (this.type === 'ship' ? 1.4 : 2.6);
    this.root.position.y = 0.15 + Math.sin(this.bobPhase) * (this.type === 'ship' ? 0.18 : 0.12);
    this.root.rotation.y = this.yaw;
    this.bodyGroup.rotation.z = THREE.MathUtils.lerp(this.bodyGroup.rotation.z, -steer * (this.type === 'ship' ? 0.04 : 0.18), dt * 5);
    this.bodyGroup.rotation.x = THREE.MathUtils.lerp(this.bodyGroup.rotation.x, -(this.speed / this.maxSpeed) * 0.08, dt * 5);

    if (Math.abs(this.speed) > 8) {
      this.splashTimer -= dt;
      if (this.splashTimer <= 0) {
        this._spawnSplash(this.isBoosting);
        this.splashTimer = this.isBoosting ? 0.04 : 0.16;
      }
    }

    for (let i = 0; i < this.splashPool.length; i++) {
      const s = this.splashPool[i];
      if (!s.active) continue;
      s.age += dt;
      const t = s.age / s.maxAge;
      if (t >= 1) {
        s.active = false;
        s.mesh.visible = false;
        continue;
      }
      s.vy -= 14 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y = Math.max(0.05, s.mesh.position.y + s.vy * dt);
      s.mesh.position.z += s.vz * dt;
      s.mesh.scale.setScalar(1 - t * 0.65);
    }
  }

  getSpeedKMH() {
    const kmh = Math.round(Math.abs(this.speed) * 3.6);
    return this.type === 'ship' ? Math.min(1000, kmh) : kmh;
  }
}

export function buildSouthZone(scene, world) {
  const deepWaterTex = createDeepWaterTex();
  const shimmerTex = createShimmerTex();
  const woodPlankTex = createWoodPlankTex();

  const oceanBase = new THREE.Mesh(
    new THREE.PlaneGeometry(4200, 3000),
    new THREE.MeshStandardMaterial({
      map: deepWaterTex,
      color: 0x0ea5e9,
      roughness: 0.12,
      metalness: 0.72
    })
  );
  oceanBase.rotation.x = -Math.PI / 2;
  oceanBase.position.set(0, -0.18, 0);
  scene.add(oceanBase);

  const oceanShimmer = new THREE.Mesh(
    new THREE.PlaneGeometry(4200, 3000),
    new THREE.MeshBasicMaterial({
      map: shimmerTex,
      transparent: true,
      opacity: 0.5,
      depthWrite: false
    })
  );
  oceanShimmer.rotation.x = -Math.PI / 2;
  oceanShimmer.position.set(0, -0.14, 0);
  scene.add(oceanShimmer);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.58, metalness: 0.38 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75, metalness: 0.2 });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.35 });
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.7 });
  const neonPink = new THREE.MeshBasicMaterial({ color: 0xff2a85 });
  const neonCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const neonGreen = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const neonOrange = new THREE.MeshBasicMaterial({ color: 0xf97316 });
  const neonYellow = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

  function addSeawall(x, z, w, d, trimMat, height = 2.0) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, height, d), wallMat);
    wall.position.set(x, height / 2 - 0.1, z);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.28, d + 0.14), trimMat);
    strip.position.set(x, height - 0.05, z);
    scene.add(wall, strip);
    if (world.colliders) {
      world.colliders.push({
        shape: 'box',
        minX: x - w / 2, maxX: x + w / 2,
        minZ: z - d / 2, maxZ: z + d / 2,
        maxY: height + 0.9
      });
    }
  }

  // --- COMPLETE 360° CITY PERIMETER BOUNDARIES (COMPACT SOUTH EDGE AT z = 462) ---
  addSeawall(-230, -446, 432, 2.4, neonCyan);
  addSeawall( 230, -446, 432, 2.4, neonCyan);
  addSeawall(-230,  462, 432, 2.4, neonCyan);
  addSeawall( 230,  462, 432, 2.4, neonCyan);
  addSeawall( 446, -230, 2.4, 432, neonCyan);
  addSeawall( 446,  238, 2.4, 448, neonCyan);
  addSeawall(-446, -230, 2.4, 432, neonCyan);
  addSeawall(-446,  238, 2.4, 448, neonCyan);

  // --- OUTER ZONE PERIMETER BOUNDARIES ---
  addSeawall(-482, -247, 2.4, 466, neonPink);
  addSeawall(-482,  247, 2.4, 466, neonPink);
  addSeawall(-892, -480, 822, 2.6, neonPink);
  addSeawall(-892,  480, 822, 2.6, neonPink);
  addSeawall(-1302,   0, 2.6, 962, neonCyan);

  addSeawall( 482, -197.5, 2.6, 365, neonGreen);
  addSeawall( 482,  197.5, 2.6, 365, neonGreen);
  addSeawall( 752, -380,   542, 2.6, neonGreen);
  addSeawall( 752,  380,   542, 2.6, neonGreen);
  addSeawall(1022,    0,   2.6, 762, neonCyan);

  // Tightened North Auto-Logistics & Parking Depot (370m x 248m)
  addSeawall(-100, -470, 170, 2.6, neonYellow);
  addSeawall( 100, -470, 170, 2.6, neonYellow);
  addSeawall(-185, -594, 2.6, 250, neonOrange);
  addSeawall( 185, -594, 2.6, 250, neonOrange);
  addSeawall(   0, -718, 372, 2.6, neonYellow);

  function buildArrivalCauseway({ axis, start, end, gantryPos, title, sub, accentHex, trimMat, guardEnd }) {
    const len = Math.abs(end - start);
    const mid = (start + end) / 2;
    const roadTex = createArrivalRoadTex(accentHex, Math.max(2, Math.round(len / 22)));
    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex, roughness: 0.58, metalness: 0.14,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    const signTex = createGantrySignTex(title, sub, accentHex);
    const signFrontMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.FrontSide });

    if (axis === 'x') {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(len, 0.45, 29.5), deckMat);
      deck.position.set(mid, -0.185, 0);
      scene.add(deck);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(24, len), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.rotation.z = Math.PI / 2;
      road.position.set(mid, 0.08, 0);
      road.receiveShadow = true;
      scene.add(road);

      const gLen = Math.abs(guardEnd - start);
      const gMid = (start + guardEnd) / 2;
      [-14, 14].forEach((gz) => {
        addSeawall(gMid, gz, gLen, 1.8, trimMat, 1.5);
        const curb = new THREE.Mesh(new THREE.BoxGeometry(len, 0.28, 1.4), curbMat);
        curb.position.set(mid, 0.14, gz > 0 ? 12.6 : -12.6);
        scene.add(curb);
      });

      [-13.5, 13.5].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(1.8, 13.5, 1.8), pillarMat);
        post.position.set(gantryPos, 6.75, pz);
        scene.add(post);
      });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 29), pillarMat);
      beam.position.set(gantryPos, 13.2, 0);
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 5.4, 24.4), pillarMat);
      signBox.position.set(gantryPos, 11.4, 0);

      const faceEast = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.2), signFrontMat);
      faceEast.position.set(gantryPos + 0.3, 11.4, 0);
      faceEast.rotation.y = Math.PI / 2;
      const faceWest = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.2), signFrontMat);
      faceWest.position.set(gantryPos - 0.3, 11.4, 0);
      faceWest.rotation.y = -Math.PI / 2;
      scene.add(beam, signBox, faceEast, faceWest);
    } else {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(29.5, 0.45, len), deckMat);
      deck.position.set(0, -0.185, mid);
      scene.add(deck);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(24, len), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(0, 0.08, mid);
      road.receiveShadow = true;
      scene.add(road);

      const gLen = Math.abs(guardEnd - start);
      const gMid = (start + guardEnd) / 2;
      [-14, 14].forEach((gx) => {
        addSeawall(gx, gMid, 1.8, gLen, trimMat, 1.5);
        const curb = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, len), curbMat);
        curb.position.set(gx > 0 ? 12.6 : -12.6, 0.14, mid);
        scene.add(curb);
      });

      [-13.5, 13.5].forEach((px) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(1.8, 13.5, 1.8), pillarMat);
        post.position.set(px, 6.75, gantryPos);
        scene.add(post);
      });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(29, 1.2, 1.6), pillarMat);
      beam.position.set(0, 13.2, gantryPos);
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(24.4, 5.4, 0.5), pillarMat);
      signBox.position.set(0, 11.4, gantryPos);

      const faceSouth = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.2), signFrontMat);
      faceSouth.position.set(0, 11.4, gantryPos + 0.3);
      const faceNorth = new THREE.Mesh(new THREE.PlaneGeometry(24, 5.2), signFrontMat);
      faceNorth.position.set(0, 11.4, gantryPos - 0.3);
      faceNorth.rotation.y = Math.PI;
      scene.add(beam, signBox, faceSouth, faceNorth);
    }
  }

  buildArrivalCauseway({
    axis: 'x', start: -444, end: -564, guardEnd: -492, gantryPos: -464,
    title: 'VICE GRAND PRIX', sub: 'WEST RACETRACK ARRIVAL LANE',
    accentHex: '#ff2a85', trimMat: neonPink
  });

  buildArrivalCauseway({
    axis: 'x', start: 444, end: 492, guardEnd: 484, gantryPos: 464,
    title: 'NEON VICE AIRPORT', sub: 'HANGARS • RUNWAY • SKY-DECK PARKING',
    accentHex: '#22c55e', trimMat: neonGreen
  });

  buildArrivalCauseway({
    axis: 'z', start: -444, end: -512, guardEnd: -470, gantryPos: -454,
    title: 'NORTH AUTO DEPOT', sub: '3-CAR CARGO DELIVERY [E]',
    accentHex: '#10b981', trimMat: neonGreen
  });

  // Compact South Bay Pier (z: 444..560)
  buildArrivalCauseway({
    axis: 'z', start: 444, end: 560, guardEnd: 464, gantryPos: 464,
    title: 'NEON BAY HARBOR', sub: "ALMAN'S STREAMER • 5 ISLANDS",
    accentHex: '#00f0ff', trimMat: neonCyan
  });

  addSeawall(-14, 512, 1.4, 96, neonCyan, 1.1);
  addSeawall( 14, 492, 1.4, 58, neonCyan, 1.1);
  addSeawall( 14, 550, 1.4, 22, neonCyan, 1.1);
  addSeawall(  0, 562, 29.4, 1.4, neonCyan, 1.1);

  // Compact Wooden Marina Dock (x: 24, z: 530)
  const woodMat = new THREE.MeshStandardMaterial({ map: woodPlankTex, roughness: 0.78 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });
  const pierDock = new THREE.Mesh(new THREE.BoxGeometry(22, 0.55, 16), woodMat);
  pierDock.position.set(24, -0.08, 530);
  scene.add(pierDock);

  const pilingGeo = new THREE.CylinderGeometry(0.32, 0.38, 2.8, 8);
  const lanternGeo = new THREE.SphereGeometry(0.24, 8, 8);
  const lanternMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  [[15, 523], [24, 523], [34, 523], [15, 537], [24, 537], [34, 537]].forEach(([px, pz], idx) => {
    const piling = new THREE.Mesh(pilingGeo, darkWoodMat);
    piling.position.set(px, 0.25, pz);
    scene.add(piling);
    if (idx === 2 || idx === 5) {
      const lamp = new THREE.Mesh(lanternGeo, lanternMat);
      lamp.position.set(px, 1.78, pz);
      scene.add(lamp);
    }
  });

  // Illuminated "ALMAN'S STREAMER" Bay Sign at the Wooden Marina Dock
  {
    const baySignTex = createGantrySignTex("ALMAN'S STREAMER", 'MARINA BAY DOCK • PRESS [F] TO BOARD', '#00f0ff');
    const baySignMat = new THREE.MeshBasicMaterial({ map: baySignTex, side: THREE.FrontSide });

    const signPostL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.6, 0.55), pillarMat);
    signPostL.position.set(17.5, 4.3, 522.4);
    const signPostR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.6, 0.55), pillarMat);
    signPostR.position.set(31.5, 4.3, 522.4);

    const signBacking = new THREE.Mesh(new THREE.BoxGeometry(15.6, 4.4, 0.4), pillarMat);
    signBacking.position.set(24.5, 6.8, 522.4);

    const signTopTrim = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.26, 0.52), neonPink);
    signTopTrim.position.set(24.5, 9.1, 522.4);
    const signBotTrim = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.26, 0.52), neonCyan);
    signBotTrim.position.set(24.5, 4.5, 522.4);

    const signFaceFront = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 4.1), baySignMat);
    signFaceFront.position.set(24.5, 6.8, 522.65);

    const signFaceBack = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 4.1), baySignMat);
    signFaceBack.position.set(24.5, 6.8, 522.15);
    signFaceBack.rotation.y = Math.PI;

    scene.add(signPostL, signPostR, signBacking, signTopTrim, signBotTrim, signFaceFront, signFaceBack);
  }

  const buoy = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.14, 8, 16), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
  buoy.rotation.x = Math.PI / 2;
  buoy.position.set(17, 0.34, 535);
  scene.add(buoy);

  const sandTex = createTerrainTex('#f6d58e', 'rgba(217,119,6,0.18)', 'rgba(255,251,235,0.35)');
  const whiteSandTex = createTerrainTex('#fef3c7', 'rgba(253,230,138,0.4)', 'rgba(255,255,255,0.5)');
  const grassTex = createTerrainTex('#15803d', '#16a34a', '#14532d');
  const obsidianTex = createTerrainTex('#1e293b', '#0f172a', '#334155');
  const cyberSlateTex = createTerrainTex('#1e1b4b', '#312e81', '#0f172a');
  const snowTex = createTerrainTex('#e0f2fe', '#ffffff', '#bae6fd');

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
  const palmMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.72 });
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });

  const sharedTrunkGeo = new THREE.CylinderGeometry(0.32, 0.55, 8.5, 6);
  const sharedCrownGeo = new THREE.DodecahedronGeometry(3.0, 1);
  const sharedDockGeo = new THREE.BoxGeometry(14, 1.0, 22);
  const sharedSignGeo = new THREE.PlaneGeometry(16, 6);

  const islandConfigs = [
    {
      name: 'AIRPORT ATOLL', theme: 'lighthouse', x: 1190, z: -120, r: 52, accent: '#00f0ff', hex: 0x00f0ff,
      beachMat: new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.9 }),
      hillMat: new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.85 })
    },
    {
      name: 'VOLCANO REEF', theme: 'volcano', x: 380, z: 650, r: 54, accent: '#f97316', hex: 0xf97316,
      beachMat: new THREE.MeshStandardMaterial({ map: obsidianTex, roughness: 0.85, metalness: 0.25 }),
      hillMat: new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9 })
    },
    {
      name: 'PALM COVE BAY', theme: 'tropical', x: -360, z: 650, r: 54, accent: '#facc15', hex: 0xfacc15,
      beachMat: new THREE.MeshStandardMaterial({ map: whiteSandTex, roughness: 0.88 }),
      hillMat: new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.82 })
    },
    {
      name: 'CYBER CRYSTAL ATOLL', theme: 'crystal', x: -980, z: 580, r: 54, accent: '#ff2a85', hex: 0xff2a85,
      beachMat: new THREE.MeshStandardMaterial({ map: cyberSlateTex, roughness: 0.45, metalness: 0.55 }),
      hillMat: new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.35, metalness: 0.65 })
    },
    {
      name: 'FROST GLACIER LAGOON', theme: 'frost', x: 540, z: -560, r: 52, accent: '#38bdf8', hex: 0x38bdf8,
      beachMat: new THREE.MeshStandardMaterial({ map: snowTex, roughness: 0.55, metalness: 0.15 }),
      hillMat: new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.25, metalness: 0.4 })
    }
  ];

  const islands = [];
  const animatedPalms = [];
  const foamRings = [];
  const lighthouseBeams = [];
  const volcanoEmbers = [];
  const windmills = [];
  const crystalOrbiters = [];
  const auroraRings = [];

  islandConfigs.forEach((cfg) => {
    const beach = new THREE.Mesh(new THREE.CylinderGeometry(cfg.r * 0.86, cfg.r, 3.2, 20), cfg.beachMat);
    beach.position.set(cfg.x, 1.3, cfg.z);
    const hill = new THREE.Mesh(new THREE.CylinderGeometry(cfg.r * 0.42, cfg.r * 0.7, 4.4, 16), cfg.hillMat);
    hill.position.set(cfg.x, 4.0, cfg.z);
    scene.add(beach, hill);

    const foam = new THREE.Mesh(new THREE.RingGeometry(cfg.r * 0.96, cfg.r * 1.12, 24), foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(cfg.x, 0.04, cfg.z);
    scene.add(foam);
    foamRings.push({ mesh: foam, phase: Math.random() * Math.PI * 2 });

    if (cfg.theme === 'lighthouse') {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 3.2, 18, 10), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 }));
      tower.position.set(cfg.x, 13, cfg.z);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.75, 4.5, 10), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
      stripe.position.set(cfg.x, 13, cfg.z);
      const beamPivot = new THREE.Group();
      beamPivot.position.set(cfg.x, 22.5, cfg.z);
      const beamMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false });
      const beam1 = new THREE.Mesh(new THREE.ConeGeometry(4.5, 28, 10, 1, true), beamMat);
      beam1.rotation.z = -Math.PI / 2; beam1.position.x = 14;
      const beam2 = new THREE.Mesh(new THREE.ConeGeometry(4.5, 28, 10, 1, true), beamMat);
      beam2.rotation.z = Math.PI / 2; beam2.position.x = -14;
      beamPivot.add(beam1, beam2);
      scene.add(tower, stripe, beamPivot);
      lighthouseBeams.push(beamPivot);

      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        const palmGrp = new THREE.Group();
        palmGrp.position.set(cfg.x + Math.cos(a) * (cfg.r * 0.6), 2.8, cfg.z + Math.sin(a) * (cfg.r * 0.6));
        const trunk = new THREE.Mesh(sharedTrunkGeo, trunkMat); trunk.position.y = 4.25;
        const crown = new THREE.Mesh(sharedCrownGeo, palmMat); crown.position.y = 8.8;
        palmGrp.add(trunk, crown);
        scene.add(palmGrp);
        animatedPalms.push({ grp: palmGrp, phase: a });
      }
    } else if (cfg.theme === 'volcano') {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(cfg.r * 0.44, 16, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.92, side: THREE.DoubleSide }));
      cone.position.set(cfg.x, 13, cfg.z);
      const lavaPool = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 0.8, 14), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      lavaPool.position.set(cfg.x, 15.2, cfg.z);
      scene.add(cone, lavaPool);

      const emberGeo = new THREE.OctahedronGeometry(0.95, 0);
      const emberMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      for (let e = 0; e < 8; e++) {
        const ember = new THREE.Mesh(emberGeo, emberMat);
        ember.position.set(cfg.x + (Math.random() - 0.5) * 9, 16 + e * 2.2, cfg.z + (Math.random() - 0.5) * 9);
        scene.add(ember);
        volcanoEmbers.push({ mesh: ember, baseX: cfg.x, baseZ: cfg.z, speed: 5 + (e % 4) * 2.2, phase: e * 1.1 });
      }
    } else if (cfg.theme === 'tropical') {
      const millTower = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.5, 16, 8), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 }));
      millTower.position.set(cfg.x, 13, cfg.z);
      const blades = new THREE.Group();
      blades.position.set(cfg.x, 19.5, cfg.z + 1.8);
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });
      blades.add(new THREE.Mesh(new THREE.BoxGeometry(14, 1.1, 0.2), bladeMat), new THREE.Mesh(new THREE.BoxGeometry(1.1, 14, 0.2), bladeMat));
      scene.add(millTower, blades);
      windmills.push(blades);

      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        const palmGrp = new THREE.Group();
        palmGrp.position.set(cfg.x + Math.cos(a) * (cfg.r * 0.62), 2.8, cfg.z + Math.sin(a) * (cfg.r * 0.62));
        const trunk = new THREE.Mesh(sharedTrunkGeo, trunkMat); trunk.position.y = 4.25;
        const crown = new THREE.Mesh(sharedCrownGeo, palmMat); crown.position.y = 8.8;
        palmGrp.add(trunk, crown);
        scene.add(palmGrp);
        animatedPalms.push({ grp: palmGrp, phase: a });
      }
    } else if (cfg.theme === 'crystal') {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(5.5, 0), new THREE.MeshBasicMaterial({ color: 0xff2a85 }));
      core.position.set(cfg.x, 14, cfg.z);
      scene.add(core);
      crystalOrbiters.push({ mesh: core, cx: cfg.x, cz: cfg.z, r: 0, baseY: 14, speed: 1.2, phase: 0 });

      const shardGeo = new THREE.OctahedronGeometry(2.4, 0);
      const shardMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
      for (let k = 0; k < 6; k++) {
        const phase = (k / 6) * Math.PI * 2;
        const shard = new THREE.Mesh(shardGeo, k % 2 === 0 ? shardMat : neonPink);
        shard.position.set(cfg.x + Math.cos(phase) * 22, 12, cfg.z + Math.sin(phase) * 22);
        scene.add(shard);
        crystalOrbiters.push({ mesh: shard, cx: cfg.x, cz: cfg.z, r: 22, baseY: 12, speed: 0.75, phase });
      }
    } else if (cfg.theme === 'frost') {
      const iceMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.15, metalness: 0.5 });
      for (let s = 0; s < 5; s++) {
        const a = (s / 5) * Math.PI * 2;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(2.6, 12 + (s % 2) * 5, 5), iceMat);
        spire.position.set(cfg.x + Math.cos(a) * 18, 9, cfg.z + Math.sin(a) * 18);
        scene.add(spire);
      }
      const aurora = new THREE.Mesh(new THREE.TorusGeometry(20, 1.1, 8, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 }));
      aurora.position.set(cfg.x, 18, cfg.z);
      aurora.rotation.x = Math.PI / 2.4;
      scene.add(aurora);
      auroraRings.push(aurora);
    }

    const toCenterAngle = Math.atan2(-cfg.x, -cfg.z);
    const dockDist = cfg.r + 8;
    const dockX = cfg.x + Math.sin(toCenterAngle) * dockDist;
    const dockZ = cfg.z + Math.cos(toCenterAngle) * dockDist;

    const dock = new THREE.Mesh(sharedDockGeo, woodMat);
    dock.position.set(dockX, 0.6, dockZ);
    dock.rotation.y = toCenterAngle;
    scene.add(dock);

    const islSignTex = createIslandSignTex(cfg.name, 'STOP HERE TO DROP PACKAGE (5s)', cfg.accent);
    const islSignFront = new THREE.Mesh(sharedSignGeo, new THREE.MeshBasicMaterial({ map: islSignTex, side: THREE.FrontSide }));
    const signX = cfg.x + Math.sin(toCenterAngle) * (cfg.r - 4);
    const signZ = cfg.z + Math.cos(toCenterAngle) * (cfg.r - 4);
    islSignFront.position.set(signX, 8.8, signZ);
    islSignFront.rotation.y = toCenterAngle;
    const islSignBack = new THREE.Mesh(sharedSignGeo, new THREE.MeshBasicMaterial({ map: islSignTex, side: THREE.FrontSide }));
    islSignBack.position.set(signX, 8.8, signZ);
    islSignBack.rotation.y = toCenterAngle + Math.PI;
    scene.add(islSignFront, islSignBack);

    islands.push({
      name: cfg.name,
      center: new THREE.Vector3(cfg.x, 0, cfg.z),
      radius: cfg.r,
      dockCenter: new THREE.Vector3(dockX, 1.15, dockZ),
      dockAngle: toCenterAngle,
      dockPos: new THREE.Vector3(dockX + Math.sin(toCenterAngle) * 10, 0.2, dockZ + Math.cos(toCenterAngle) * 10),
      color: cfg.hex
    });
  });

  const dropGroup = new THREE.Group();
  const dropOuterRing = new THREE.Mesh(
    new THREE.RingGeometry(18, 23, 36),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.9, fog: false })
  );
  dropOuterRing.rotation.x = -Math.PI / 2;

  const dropInnerRing = new THREE.Mesh(
    new THREE.RingGeometry(9, 13, 32),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.75, fog: false })
  );
  dropInnerRing.rotation.x = -Math.PI / 2;
  dropInnerRing.position.y = 0.08;

  const dropBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(8.5, 11.5, 160, 18, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false, fog: false })
  );
  dropBeam.position.y = 80;

  const dropSkyHalo = new THREE.Mesh(
    new THREE.TorusGeometry(17, 1.6, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.92, fog: false })
  );
  dropSkyHalo.rotation.x = Math.PI / 2;
  dropSkyHalo.position.y = 54;

  dropGroup.add(dropOuterRing, dropInnerRing, dropBeam, dropSkyHalo);
  dropGroup.visible = false;
  scene.add(dropGroup);

  function setIslandTarget(idx) {
    if (idx < 0 || idx >= islands.length) {
      dropGroup.visible = false;
      return;
    }
    const isl = islands[idx];
    dropGroup.position.set(isl.dockPos.x, 0.25, isl.dockPos.z);
    dropOuterRing.material.color.setHex(isl.color);
    dropBeam.material.color.setHex(isl.color);
    dropSkyHalo.material.color.setHex(isl.color);
    dropGroup.visible = true;
  }

  function isOnIslandDock(x, z, isl) {
    const dx = x - isl.dockCenter.x;
    const dz = z - isl.dockCenter.z;
    const cos = Math.cos(-isl.dockAngle);
    const sin = Math.sin(-isl.dockAngle);
    const lx = dx * cos - dz * sin;
    const lz = dx * sin + dz * cos;
    return Math.abs(lx) <= 7.5 && Math.abs(lz) <= 12.0;
  }

  function getIslandSurfaceHeight(x, z) {
    if (x >= 13 && x <= 35 && z >= 522 && z <= 538) return 0.22;
    for (const isl of islands) {
      const dist = Math.hypot(x - isl.center.x, z - isl.center.z);
      const r = isl.radius;
      if (dist <= r * 1.04) {
        if (dist <= r * 0.42) return 6.22;
        if (dist <= r * 0.70) return THREE.MathUtils.lerp(6.22, 2.92, (dist - r * 0.42) / (r * 0.28));
        if (dist <= r * 0.88) return 2.92;
        return THREE.MathUtils.lerp(2.92, 1.15, (dist - r * 0.88) / (r * 0.16));
      }
      if (isOnIslandDock(x, z, isl)) return 1.15;
    }
    return null;
  }
  world.getIslandSurfaceHeight = getIslandSurfaceHeight;

  function isWaterAt(x, z) {
    if (x >= -446 && x <= 446 && z >= -446 && z <= 462) return false;
    if (x >= -15 && x <= 15 && z >= 460 && z <= 562) return false;
    if (x >= 13 && x <= 35 && z >= 522 && z <= 538) return false;
    if (x >= 444 && x <= 500 && z >= -15 && z <= 15) return false;
    if (x >= 482 && x <= 1022 && z >= -380 && z <= 380) return false;
    if (x >= -564 && x <= -444 && z >= -15 && z <= 15) return false;
    if (x >= -1302 && x <= -482 && z >= -480 && z <= 480) return false;
    if (x >= -15 && x <= 15 && z >= -512 && z <= -444) return false;
    if (x >= -185 && x <= 185 && z >= -718 && z <= -470) return false;
    for (const isl of islands) {
      if (Math.hypot(x - isl.center.x, z - isl.center.z) <= isl.radius * 1.04) return false;
      if (isOnIslandDock(x, z, isl)) return false;
    }
    return true;
  }
  world.isWaterAt = isWaterAt;

  let animTime = 0;
  function updateSouth(dt) {
    animTime += dt;
    deepWaterTex.offset.x += dt * 0.03;
    deepWaterTex.offset.y += dt * 0.02;
    shimmerTex.offset.x -= dt * 0.05;
    shimmerTex.offset.y += dt * 0.04;

    if (dropGroup.visible) {
      const pulse = 1.0 + Math.sin(animTime * 3.5) * 0.14;
      dropOuterRing.scale.set(pulse, pulse, 1);
      dropSkyHalo.rotation.z += dt * 1.8;
      dropSkyHalo.position.y = 54 + Math.sin(animTime * 2.4) * 5.0;
    }

    for (const p of animatedPalms) p.grp.rotation.z = Math.sin(animTime * 1.8 + p.phase) * 0.06;
    for (const f of foamRings) {
      const s = 1.0 + Math.sin(animTime * 2.2 + f.phase) * 0.035;
      f.mesh.scale.set(s, s, 1);
    }
    for (const b of lighthouseBeams) b.rotation.y += dt * 1.1;
    for (const e of volcanoEmbers) {
      e.mesh.position.y += e.speed * dt;
      if (e.mesh.position.y > 32) {
        e.mesh.position.set(e.baseX + (Math.random() - 0.5) * 9, 15.5, e.baseZ + (Math.random() - 0.5) * 9);
      }
      e.mesh.rotation.y += dt * 3;
    }
    for (const w of windmills) w.rotation.z -= dt * 1.6;
    for (const c of crystalOrbiters) {
      const a = animTime * c.speed + c.phase;
      if (c.r > 0) {
        c.mesh.position.set(c.cx + Math.cos(a) * c.r, c.baseY + Math.sin(animTime * 2.5 + c.phase) * 2.2, c.cz + Math.sin(a) * c.r);
      } else {
        c.mesh.position.y = c.baseY + Math.sin(animTime * 2.0) * 1.4;
      }
      c.mesh.rotation.y += dt * 1.8;
    }
    for (const ar of auroraRings) {
      ar.rotation.z += dt * 0.9;
      ar.position.y = 18 + Math.sin(animTime * 1.5) * 1.5;
    }
  }

  return { islands, setIslandTarget, isWaterAt, getIslandSurfaceHeight, updateSouth };
}
