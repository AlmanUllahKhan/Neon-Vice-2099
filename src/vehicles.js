import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { resolveBuildingCollision } from './world.js';

const gltfLoader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
gltfLoader.setDRACOLoader(dracoLoader);

const glbCache = new Map();
function loadCachedGLB(url, onLoad, onError) {
  if (!glbCache.has(url)) {
    glbCache.set(
      url,
      new Promise((resolve, reject) => {
        gltfLoader.load(
          url,
          (gltf) => {
            gltf.scene.updateMatrixWorld(true);
            resolve(gltf.scene);
          },
          undefined,
          reject
        );
      })
    );
  }
  glbCache
    .get(url)
    .then((template) => {
      const cloned = SkeletonUtils.clone(template);
      cloned.updateMatrixWorld(true);
      onLoad(cloned);
    })
    .catch((err) => {
      if (onError) onError(err);
    });
}

function mergeStaticPlaneMeshes(root) {
  try {
    root.updateMatrixWorld(true);
    const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const buckets = new Map();
    let sourceMeshCount = 0;

    root.traverse((child) => {
      if (!child.isMesh || !child.visible || child.isSkinnedMesh) return;
      if (!child.geometry || !child.material) return;
      if (child.morphTargetInfluences && child.morphTargetInfluences.length > 0) return;

      const srcGeo = child.geometry;
      if (!srcGeo.attributes.position) return;
      sourceMeshCount++;

      const relMat = new THREE.Matrix4().multiplyMatrices(invRoot, child.matrixWorld);
      const hasUv = !!srcGeo.attributes.uv;

      if (!Array.isArray(child.material)) {
        const mat = child.material;
        const key = `${mat.uuid}_${hasUv ? 'uv' : 'nouv'}`;
        if (!buckets.has(key)) buckets.set(key, { mat, geos: [] });

        const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
        g.applyMatrix4(relMat);
        if (!g.attributes.normal) g.computeVertexNormals();
        for (const attrName of Object.keys(g.attributes)) {
          if (attrName !== 'position' && attrName !== 'normal' && !(hasUv && attrName === 'uv')) {
            g.deleteAttribute(attrName);
          }
        }
        buckets.get(key).geos.push(g);
      } else if (srcGeo.groups && srcGeo.groups.length > 0) {
        const nonIndexed = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
        nonIndexed.applyMatrix4(relMat);
        if (!nonIndexed.attributes.normal) nonIndexed.computeVertexNormals();
        for (const attrName of Object.keys(nonIndexed.attributes)) {
          if (attrName !== 'position' && attrName !== 'normal' && !(hasUv && attrName === 'uv')) {
            nonIndexed.deleteAttribute(attrName);
          }
        }
        const posArr = nonIndexed.attributes.position.array;
        const normArr = nonIndexed.attributes.normal.array;
        const uvArr = hasUv ? nonIndexed.attributes.uv.array : null;

        for (const grp of srcGeo.groups) {
          const mat = child.material[grp.materialIndex];
          if (!mat) continue;
          const key = `${mat.uuid}_${hasUv ? 'uv' : 'nouv'}`;
          if (!buckets.has(key)) buckets.set(key, { mat, geos: [] });

          const start = grp.start;
          const count = Math.min(grp.count, (posArr.length / 3) - start);
          if (count <= 0) continue;

          const sub = new THREE.BufferGeometry();
          sub.setAttribute('position', new THREE.BufferAttribute(posArr.slice(start * 3, (start + count) * 3), 3));
          sub.setAttribute('normal', new THREE.BufferAttribute(normArr.slice(start * 3, (start + count) * 3), 3));
          if (uvArr) {
            sub.setAttribute('uv', new THREE.BufferAttribute(uvArr.slice(start * 2, (start + count) * 2), 2));
          }
          buckets.get(key).geos.push(sub);
        }
        nonIndexed.dispose();
      }
    });

    if (sourceMeshCount <= 8) {
      for (const b of buckets.values()) b.geos.forEach((g) => g.dispose());
      return null;
    }

    const mergedGroup = new THREE.Group();
    for (const { mat, geos } of buckets.values()) {
      if (geos.length === 0) continue;
      const mergedGeo = BufferGeometryUtils.mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      if (!mergedGeo) continue;
      mergedGeo.computeBoundingSphere();
      const mesh = new THREE.Mesh(mergedGeo, mat);
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.frustumCulled = true;
      mergedGroup.add(mesh);
    }

    return mergedGroup.children.length > 0 ? mergedGroup : null;
  } catch (_) {
    return null;
  }
}

export class CyberCar {
  constructor(scene, {
    x, z, yaw = 0,
    bodyColor = 0xffd000, accentColor = 0x00e5ff, name = 'Lamborghini',
    modelUrl = null, modelRotationY = 0, modelYOffset = 0, modelSize = 6.4,
    wheelSpinAxis = 'x', wheelSpinSign = 1, wheelSteerAxis = 'y', wheelSteerSign = 1,
    maxSpeed = 73, boostSpeed = 92, accelPower = 42, boostPower = 70,
    soundProfile = 'v12', boostAudioUrl = null, sourceTraffic = null,
    isRaceStarter = false, isDeliveryStarter = false, animateWheels = true,
    exhaustOffsets = [-0.48, 0.48], exhaustYRatio = 0.24, exhaustZOffset = 0.05,
    boostScale = 1.0, useCustomBrakeBoxes = false
  }) {
    this.name = name;
    this.soundProfile = soundProfile;
    this.boostAudioUrl = boostAudioUrl;
    this.maxSpeed = maxSpeed;
    this.boostSpeed = boostSpeed;
    this.accelPower = accelPower;
    this.boostPower = boostPower;
    this.modelSize = modelSize;
    this.wheelSpinAxis = wheelSpinAxis;
    this.wheelSpinSign = wheelSpinSign;
    this.wheelSteerAxis = wheelSteerAxis;
    this.wheelSteerSign = wheelSteerSign;
    this.sourceTraffic = sourceTraffic;
    this.isRaceStarter = isRaceStarter;
    this.isDeliveryStarter = isDeliveryStarter;
    this.animateWheels = animateWheels;
    this.exhaustOffsets = exhaustOffsets;
    this.exhaustYRatio = exhaustYRatio;
    this.exhaustZOffset = exhaustZOffset;
    this.boostScale = boostScale;
    this.useCustomBrakeBoxes = useCustomBrakeBoxes;
    this.abandonedTimer = 0;
    this.needsGroundSnap = true;

    this.root = new THREE.Group();
    this.root.position.set(x, 0.09, z);
    this.root.rotation.y = yaw;
    scene.add(this.root);

    this.yaw = yaw;
    this.speed = 0;
    this.steerAngle = 0;
    this.nitro = 100;
    this.isBoosting = false;
    this.driftIntensity = 0;

    this.wheels = [];
    this.frontWheelPivots = [];
    this.glbSpinWheels = [];
    this.glbSteerWheels = [];
    this.boostFlames = [];
    this.brakeLights = [];
    this.glbBrakeMats = [];
    this.brakeMat = null;
    this.boostTime = 0;

    this._addBoostFlames();

    if (modelUrl) {
      this._loadGLBModel(modelUrl, modelRotationY, Number(modelYOffset) || 0, bodyColor, accentColor);
    } else {
      this._buildFallbackSupercar(bodyColor, accentColor);
    }
  }

  _wrapInRootPivot(targetObj) {
    this.root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(targetObj);
    if (box.isEmpty()) return null;

    const worldCenter = box.getCenter(new THREE.Vector3());
    const localCenter = this.root.worldToLocal(worldCenter.clone());

    const pivot = new THREE.Group();
    pivot.position.copy(localCenter);
    this.root.add(pivot);
    pivot.updateMatrixWorld(true);

    pivot.attach(targetObj);
    pivot.updateMatrixWorld(true);
    return pivot;
  }

  _loadGLBModel(url, rotationY, yOffset, bodyColor, accentColor) {
    const bannedWheelNames = [
      'bumper', 'body', 'chassis', 'frame', 'hood', 'bonnet', 'trunk',
      'spoiler', 'wing', 'diffuser', 'splitter', 'skirt', 'fender',
      'door', 'roof', 'glass', 'window', 'light', 'lamp', 'grill', 'grille',
      'exhaust', 'seat', 'interior', 'mirror', 'plate', 'badge', 'logo', 'caliper',
      'rear', 'tail', 'vent', 'canard', 'lip', 'headlight', 'taillight', 'intak'
    ];

    const isBannedNodeOrAncestor = (node) => {
      let cur = node;
      while (cur) {
        const cn = (cur.name || '').toLowerCase();
        if (cn && bannedWheelNames.some((b) => cn.includes(b))) return true;
        cur = cur.parent;
      }
      return false;
    };

    const isNamedWheel = (name) => {
      const n = (name || '').toLowerCase();
      return (
        n.includes('wheel') || n.includes('tire') || n.includes('tyre') ||
        n.includes('rim') || n.includes('roda') || n.includes('pneu') || n.includes('llanta')
      );
    };

    loadCachedGLB(
      url,
      (model) => {
        model.updateMatrixWorld(true);

        let largestMesh = null;
        let largestVol = 0;
        const allMeshes = [];
        const namedWheelCandidates = [];

        model.traverse((child) => {
          if (child.name && isNamedWheel(child.name) && !isBannedNodeOrAncestor(child)) {
            namedWheelCandidates.push(child);
          }
          if (!child.isMesh) return;
          const n = child.name.toLowerCase();
          const b = new THREE.Box3().setFromObject(child);
          const s = b.getSize(new THREE.Vector3());

          const isFlatPlane = s.y < Math.max(s.x, s.z) * 0.035 && (s.x > 1.2 || s.z > 1.2);
          if (
            isFlatPlane ||
            n.includes('floor') || n.includes('ground') || n.includes('shadow') ||
            n.includes('backdrop') || n.includes('plane') || n.includes('base') ||
            n.includes('stand') || n.includes('stage') || n.includes('podium')
          ) {
            child.visible = false;
            return;
          }

          const vol = s.x * s.y * s.z;
          allMeshes.push({ mesh: child, box: b, size: s });
          if (vol > largestVol) {
            largestVol = vol;
            largestMesh = { mesh: child, box: b, size: s };
          }
        });

        if (largestMesh) {
          const coreBox = largestMesh.box.clone().expandByScalar(largestMesh.size.length() * 0.25);
          for (const item of allMeshes) {
            if (!coreBox.containsPoint(item.box.getCenter(new THREE.Vector3()))) item.mesh.visible = false;
          }
        }

        const cleanBox = new THREE.Box3();
        allMeshes.forEach(({ mesh }) => { if (mesh.visible) cleanBox.expandByObject(mesh); });
        const size = cleanBox.getSize(new THREE.Vector3());
        model.scale.setScalar(this.modelSize / (Math.max(size.x, size.y, size.z) || 1));
        model.updateMatrixWorld(true);

        const finalBox = new THREE.Box3();
        allMeshes.forEach(({ mesh }) => { if (mesh.visible) finalBox.expandByObject(mesh); });
        const center = finalBox.getCenter(new THREE.Vector3());

        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= finalBox.min.y;
        model.position.y += yOffset + 0.04;

        const pivot = new THREE.Group();
        pivot.rotation.y = rotationY;
        pivot.add(model);

        model.traverse((child) => {
          if (child.isMesh && child.visible) {
            child.castShadow = false;
            child.receiveShadow = true;
          }
        });

        pivot.updateMatrixWorld(true);
        const localCarBox = new THREE.Box3().setFromObject(pivot);
        const localCarCenter = localCarBox.getCenter(new THREE.Vector3());
        const localCarSize = localCarBox.getSize(new THREE.Vector3());

        const isTrueRoundWheel = (node) => {
          if (isBannedNodeOrAncestor(node)) return false;
          const b = new THREE.Box3().setFromObject(node);
          if (b.isEmpty()) return false;
          const s = b.getSize(new THREE.Vector3());
          const c = b.getCenter(new THREE.Vector3());

          const nearBottom = c.y < localCarBox.min.y + localCarSize.y * 0.44;
          const maxYZ = Math.max(s.y, s.z);
          const circularSide = maxYZ > 0.26 && maxYZ < 1.65 && Math.abs(s.y - s.z) < maxYZ * 0.25;
          // Reject thin front/rear lips, splitters, or plates
          const hasDepth = s.z > 0.22;
          const onOuterSide = Math.abs(c.x - localCarCenter.x) > localCarSize.x * 0.34 && s.x < 0.95;
          const isWideAxle = s.x > localCarSize.x * 0.55 && Math.abs(c.z - localCarCenter.z) > localCarSize.z * 0.16;
          return nearBottom && circularSide && hasDepth && (onOuterSide || isWideAxle);
        };

        let uniqueWheels = [];
        if (this.animateWheels) {
          uniqueWheels = namedWheelCandidates.filter((node) => {
            if (!node.visible) return false;
            let p = node.parent;
            while (p) {
              if (namedWheelCandidates.includes(p)) return false;
              p = p.parent;
            }
            return isTrueRoundWheel(node);
          });

          const strictCornerMeshes = [];
          model.traverse((child) => {
            if (!child.isMesh || !child.visible) return;
            if (isTrueRoundWheel(child)) {
              let alreadyCovered = false;
              let p = child;
              while (p) {
                if (uniqueWheels.includes(p)) { alreadyCovered = true; break; }
                p = p.parent;
              }
              if (!alreadyCovered) strictCornerMeshes.push(child);
            }
          });
          if (strictCornerMeshes.length > 0 && uniqueWheels.length + strictCornerMeshes.length <= 16) {
            uniqueWheels = uniqueWheels.concat(strictCornerMeshes);
          }
        }

        this.root.add(pivot);
        this.root.updateMatrixWorld(true);

        const rearZ = localCarBox.min.z + this.exhaustZOffset;
        const exhaustY = localCarBox.min.y + localCarSize.y * this.exhaustYRatio;
        const brakeY = localCarBox.min.y + localCarSize.y * 0.52;
        this._addBoostFlames(rearZ, exhaustY);

        if (this.useCustomBrakeBoxes) {
          this._addBrakeLights(rearZ, localCarSize.x * 0.45, brakeY);
        } else {
          this.glbBrakeMats = [];
          pivot.traverse((child) => {
            if (!child.isMesh || !child.visible || !child.material) return;
            const b = new THREE.Box3().setFromObject(child);
            const c = b.getCenter(new THREE.Vector3());
            const isAtRear = c.z < localCarBox.min.z + localCarSize.z * 0.24;
            if (!isAtRear) return;

            const mName = (child.name || '').toLowerCase();
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            let matched = false;
            const updated = mats.map((m) => {
              const matName = (m.name || '').toLowerCase();
              const isNamedTail =
                matName.includes('tail') || matName.includes('brake') || matName.includes('rear') ||
                matName.includes('light') || matName.includes('lamp') || matName.includes('led') ||
                mName.includes('tail') || mName.includes('brake') || mName.includes('light');
              const isReddish = m.color && m.color.r > 0.45 && m.color.g < 0.25 && m.color.b < 0.25;
              if (isNamedTail || isReddish) {
                const cm = m.clone();
                cm.userData.baseEmissive = cm.emissive ? cm.emissive.getHex() : 0x000000;
                cm.userData.baseIntensity = cm.emissiveIntensity !== undefined ? cm.emissiveIntensity : 0;
                this.glbBrakeMats.push(cm);
                matched = true;
                return cm;
              }
              return m;
            });
            if (matched) child.material = Array.isArray(child.material) ? updated : updated[0];
          });

          if (this.glbBrakeMats.length === 0) {
            this._addBrakeLights(localCarBox.min.z + 0.02, localCarSize.x * 0.44, brakeY);
          }
        }

        if (!this.animateWheels || uniqueWheels.length === 0) return;

        uniqueWheels.forEach((node) => {
          const b = new THREE.Box3().setFromObject(node);
          const worldCenter = b.getCenter(new THREE.Vector3());
          const localInRoot = this.root.worldToLocal(worldCenter.clone());

          const spinPivot = this._wrapInRootPivot(node);
          if (!spinPivot) return;
          this.glbSpinWheels.push(spinPivot);

          const nl = (node.name || '').toLowerCase();
          const hasWheelWord = isNamedWheel(node.name);
          const isFront =
            (hasWheelWord && (nl.includes('front') || nl.includes('fl') || nl.includes('fr'))) ||
            (localInRoot.z > localCarCenter.z + 0.65 && Math.abs(localInRoot.x - localCarCenter.x) > localCarSize.x * 0.34);
          if (isFront) {
            const steerPivot = this._wrapInRootPivot(spinPivot);
            if (steerPivot) this.glbSteerWheels.push(steerPivot);
          }
        });
      },
      () => this._buildFallbackSupercar(bodyColor, accentColor)
    );
  }

  _addBoostFlames(rearZ = -(this.modelSize * 0.50), exhaustY = 0.46) {
    this.boostFlames.forEach((f) => this.root.remove(f));
    this.boostFlames = [];

    const sc = this.boostScale || 1.0;
    const outerGeo = new THREE.ConeGeometry(0.24 * sc, 2.3 * sc, 10);
    outerGeo.rotateX(-Math.PI / 2);
    outerGeo.translate(0, 0, -1.15 * sc);

    const innerGeo = new THREE.ConeGeometry(0.11 * sc, 1.35 * sc, 8);
    innerGeo.rotateX(-Math.PI / 2);
    innerGeo.translate(0, 0, -0.68 * sc);

    const ringGeo = new THREE.TorusGeometry(0.20 * sc, 0.035 * sc, 6, 14);

    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a, transparent: true, opacity: 0.96,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe879f9, transparent: true, opacity: 0.8,
      blending: THREE.AdditiveBlending, depthWrite: false
    });

    const offsets = Array.isArray(this.exhaustOffsets) && this.exhaustOffsets.length > 0
      ? this.exhaustOffsets
      : [-0.48, 0.48];

    offsets.forEach((ex) => {
      const grp = new THREE.Group();
      grp.position.set(ex, exhaustY, rearZ);
      const outer = new THREE.Mesh(outerGeo, outerMat);
      const inner = new THREE.Mesh(innerGeo, innerMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.z = -0.55 * sc;
      grp.add(outer, inner, ring);
      grp.userData.ring = ring;
      grp.userData.ringSpan = 1.6 * sc;
      grp.visible = false;
      this.root.add(grp);
      this.boostFlames.push(grp);
    });
  }

  _addBrakeLights(rearZ, halfW, lightY) {
    this.brakeLights.forEach((b) => this.root.remove(b));
    this.brakeLights = [];

    this.brakeMat = new THREE.MeshBasicMaterial({
      color: 0xff1133, transparent: true, opacity: 0.96,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const barW = Math.max(0.38, halfW * 0.42);
    const barGeo = new THREE.BoxGeometry(barW, 0.09, 0.06);
    const glowGeo = new THREE.PlaneGeometry(barW * 1.45, 0.28);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xff0022, transparent: true, opacity: 0.45,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });

    [-halfW * 0.64, halfW * 0.64].forEach((lx) => {
      const grp = new THREE.Group();
      grp.position.set(lx, lightY, rearZ - 0.02);
      grp.add(new THREE.Mesh(barGeo, this.brakeMat), new THREE.Mesh(glowGeo, glowMat));
      grp.visible = false;
      this.root.add(grp);
      this.brakeLights.push(grp);
    });
  }

  _buildFallbackSupercar(bodyColor, accentColor) {
    const paintMat = new THREE.MeshPhysicalMaterial({ color: bodyColor, metalness: 0.65, roughness: 0.16, clearcoat: 1.0 });
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.5, roughness: 0.35 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.06, clearcoat: 1.0 });
    const ledAccent = new THREE.MeshBasicMaterial({ color: accentColor });

    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 5.8), paintMat);
    body.position.y = 0.72;
    this.root.add(body);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 2.4), glassMat);
    canopy.position.set(0, 1.25, 0);
    this.root.add(canopy);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.1, 0.48), carbonMat);
    wing.position.set(0, 1.45, -2.65);
    this.root.add(wing);

    this._addBrakeLights(-2.9, 1.15, 0.82);

    const wheelGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.42, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.75 });
    const ringGeo = new THREE.TorusGeometry(0.32, 0.035, 8, 14);
    ringGeo.rotateY(Math.PI / 2);

    [[-1.32, 0.5, 1.85, true], [1.32, 0.5, 1.85, true], [-1.34, 0.5, -1.8, false], [1.34, 0.5, -1.8, false]]
      .forEach(([wx, wy, wz, isFront]) => {
        const pivot = new THREE.Group();
        pivot.position.set(wx, wy, wz);
        const wheel = new THREE.Mesh(wheelGeo, tireMat);
        const ring = new THREE.Mesh(ringGeo, ledAccent);
        ring.position.x = wx > 0 ? 0.22 : -0.22;
        wheel.add(ring);
        pivot.add(wheel);
        this.root.add(pivot);
        this.wheels.push(wheel);
        if (isFront) this.frontWheelPivots.push(pivot);
      });
  }

  update(dt, keys, isControlled, world, allFleet = []) {
    this.needsGroundSnap = false;
    let accel = 0;
    let steerInput = 0;
    let forceBrake = false;

    if (isControlled) {
      if (keys['KeyW'] || keys['ArrowUp']) accel += 1;
      if (keys['KeyS'] || keys['ArrowDown']) accel -= 1;
      if (keys['KeyA'] || keys['ArrowLeft']) steerInput += 1;
      if (keys['KeyD'] || keys['ArrowRight']) steerInput -= 1;
      forceBrake = !!keys['Space'];
      this.isBoosting = !forceBrake && !!(keys['ShiftLeft'] || keys['ShiftRight']) && accel > 0;
      this.nitro = 100;
    } else {
      this.isBoosting = false;
      this.nitro = 100;
    }

    const targetMaxSpeed = this.isBoosting ? this.boostSpeed : this.maxSpeed;
    const power = this.isBoosting ? this.boostPower : this.accelPower;

    if (forceBrake) {
      const brakeDecel = 145 * dt;
      if (Math.abs(this.speed) <= brakeDecel) this.speed = 0;
      else this.speed -= Math.sign(this.speed) * brakeDecel;
      this.speed *= Math.pow(0.04, dt);
    } else if (accel > 0) {
      this.speed = this.speed < targetMaxSpeed
        ? Math.min(targetMaxSpeed, this.speed + accel * power * dt)
        : THREE.MathUtils.lerp(this.speed, targetMaxSpeed, dt * 3);
    } else if (accel < 0) {
      this.speed = Math.max(-22, this.speed + accel * 55 * dt);
    } else {
      this.speed *= Math.pow(0.35, dt);
    }

    const targetSteer = steerInput * 0.5;
    this.steerAngle += (targetSteer - this.steerAngle) * Math.min(1, dt * 10);

    const speedFactor = Math.min(1, Math.abs(this.speed) / 10);
    const dirSign = this.speed >= 0 ? 1 : -1;
    this.yaw += this.steerAngle * 2.0 * speedFactor * dirSign * dt;

    this.driftIntensity = 0;

    this.root.position.x += Math.sin(this.yaw) * this.speed * dt;
    this.root.position.z += Math.cos(this.yaw) * this.speed * dt;

    this.root.position.x = THREE.MathUtils.clamp(this.root.position.x, -world.cityHalf, world.cityHalf);
    this.root.position.z = THREE.MathUtils.clamp(this.root.position.z, -world.cityHalf, world.cityHalf);

    if (resolveBuildingCollision(this.root.position, 1.85, world.colliders)) {
      this.speed *= -0.45;
    }

    for (const other of allFleet) {
      if (other === this || other.isAircraft || other.isWatercraft) continue;
      if (Math.abs(this.root.position.y - other.root.position.y) > 3.5) continue;
      const dx = this.root.position.x - other.root.position.x;
      const dz = this.root.position.z - other.root.position.z;
      const distSq = dx * dx + dz * dz;
      const minDist = 4.2;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = minDist - dist;
        const nx = dx / dist;
        const nz = dz / dist;
        this.root.position.x += nx * overlap * 0.6;
        this.root.position.z += nz * overlap * 0.6;
        other.root.position.x -= nx * overlap * 0.4;
        other.root.position.z -= nz * overlap * 0.4;
        this.speed *= -0.35;
      }
    }

    if (world.trafficCars) {
      for (const tc of world.trafficCars) {
        if (tc.isStolen || tc.isDestroyed) continue;
        if (Math.abs(this.root.position.y - tc.mesh.position.y) > 3.5) continue;
        const dx = this.root.position.x - tc.mesh.position.x;
        const dz = this.root.position.z - tc.mesh.position.z;
        const distSq = dx * dx + dz * dz;
        const minDist = 4.1;
        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq) || 0.001;
          const overlap = minDist - dist;
          const nx = dx / dist;
          const nz = dz / dist;
          this.root.position.x += nx * overlap * 0.75;
          this.root.position.z += nz * overlap * 0.75;
          tc.mesh.position.x -= nx * overlap * 0.25;
          tc.mesh.position.z -= nz * overlap * 0.25;
          tc.currentSpeed = 0;
          this.speed *= -0.4;
        }
      }
    }

    this.root.rotation.y = this.yaw;
    this.root.rotation.z = THREE.MathUtils.lerp(this.root.rotation.z, -this.steerAngle * speedFactor * 0.05, dt * 8);

    this.wheels.forEach((w) => { w.rotation.x += this.speed * dt * 1.4; });
    this.frontWheelPivots.forEach((p) => { p.rotation.y = this.steerAngle; });

    if (this.animateWheels) {
      const spinDelta = this.speed * dt * 1.4 * this.wheelSpinSign;
      this.glbSpinWheels.forEach((w) => { w.rotation[this.wheelSpinAxis] += spinDelta; });
      const steerVal = this.steerAngle * this.wheelSteerSign;
      this.glbSteerWheels.forEach((w) => { w.rotation[this.wheelSteerAxis] = steerVal; });
    }

    this.boostTime += dt * 28;
    this.boostFlames.forEach((f, idx) => {
      f.visible = this.isBoosting;
      if (this.isBoosting) {
        const pulse = 0.85 + Math.sin(this.boostTime + idx * 1.7) * 0.25 + Math.random() * 0.3;
        const rad = 0.92 + Math.sin(this.boostTime * 1.4) * 0.14;
        f.scale.set(rad, rad, pulse * 1.15);
        if (f.userData.ring) {
          const rPhase = (this.boostTime * 0.18 + idx * 0.5) % 1;
          f.userData.ring.position.z = -0.25 - rPhase * (f.userData.ringSpan || 1.6);
          f.userData.ring.scale.setScalar(1.0 - rPhase * 0.55);
        }
      }
    });

    const braking = isControlled && (accel < 0 || forceBrake);
    this.brakeLights.forEach((b) => { b.visible = braking; });
    if (this.brakeMat) this.brakeMat.color.setHex(braking ? 0xff1e42 : 0x7f1d1d);
    for (let i = 0; i < this.glbBrakeMats.length; i++) {
      const m = this.glbBrakeMats[i];
      if (m.emissive) {
        m.emissive.setHex(braking ? 0xff0022 : m.userData.baseEmissive);
        m.emissiveIntensity = braking ? 4.0 : m.userData.baseIntensity;
      }
    }
  }

  getSpeedKMH() {
    return Math.min(800, Math.round(Math.abs(this.speed) * 4.8));
  }
}

export class Aircraft {
  constructor(scene, {
    x, z, yaw = 0, type = 'plane',
    name = null, modelUrl = null, modelSize = 28.0, modelRotationY = 0,
    exhaustSpread = null, exhaustHeightRatio = 0.34,
    soundProfile = null, boostProfile = null,
    useBasicModel = false, bodyColor = 0xe11d48, accentColor = 0xfacc15,
    maxSpeed = null, boostSpeed = null
  }) {
    this.type = type;
    this.isAircraft = true;
    this.name = name || (type === 'heli' ? 'Neon Vice Chopper' : 'Neon Vice Jet');
    this.soundProfile = soundProfile || (type === 'heli' ? 'heli' : 'jet');
    this.boostProfile = boostProfile || (type === 'heli' ? 'heli_boost' : 'jet_boost');
    this.boostAudioUrl = null;
    this.modelSize = modelSize;
    this.exhaustSpread = exhaustSpread;
    this.exhaustHeightRatio = exhaustHeightRatio;

    this.root = new THREE.Group();
    this.root.position.set(x, 0.09, z);
    this.root.rotation.y = yaw;
    scene.add(this.root);

    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    this.yaw = yaw;
    this.pitch = 0;
    this.roll = 0;
    this.speed = 0;
    this.vy = 0;
    this.maxSpeed = maxSpeed || (type === 'heli' ? 68 : 315);
    this.boostSpeed = boostSpeed || (type === 'heli' ? 92 : 380);
    this.nitro = 100;
    this.isBoosting = false;
    this.driftIntensity = 0;

    this.rotor = null;
    this.tailRotor = null;
    this.rotorSpeed = 0;
    this.afterburners = [];

    if (useBasicModel) {
      this._buildMesh(bodyColor, accentColor);
    } else if (type === 'heli') {
      this._loadHeliGLB();
    } else if (modelUrl) {
      this._loadPlaneGLB(modelUrl, modelSize, modelRotationY);
    } else {
      this._buildMesh(bodyColor, accentColor);
    }
  }

  _addPlaneAfterburners(rearZ, exhaustY, spreadX) {
    const outerGeo = new THREE.ConeGeometry(0.85, 20.0, 10);
    outerGeo.rotateX(-Math.PI / 2);
    outerGeo.translate(0, 0, -10.0);

    const innerGeo = new THREE.ConeGeometry(0.42, 11.5, 8);
    innerGeo.rotateX(-Math.PI / 2);
    innerGeo.translate(0, 0, -5.75);

    const outerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, depthWrite: false });
    const innerMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.96, depthWrite: false });

    const offsets = spreadX > 0.05 ? [-spreadX, spreadX] : [0];
    offsets.forEach((ex) => {
      const grp = new THREE.Group();
      grp.position.set(ex, exhaustY, rearZ);
      grp.add(new THREE.Mesh(outerGeo, outerMat), new THREE.Mesh(innerGeo, innerMat));
      grp.visible = false;
      this.bodyGroup.add(grp);
      this.afterburners.push(grp);
    });
  }

  _loadPlaneGLB(url, targetSize, rotationY) {
    loadCachedGLB(
      url,
      (rawModel) => {
        rawModel.updateMatrixWorld(true);
        const validMeshes = [];
        rawModel.traverse((child) => {
          if (!child.isMesh) return;
          const n = child.name.toLowerCase();
          const b = new THREE.Box3().setFromObject(child);
          const s = b.getSize(new THREE.Vector3());
          const isFlat = s.y < Math.max(s.x, s.z) * 0.02 && (s.x > 3.0 || s.z > 3.0);
          if (isFlat || n.includes('floor') || n.includes('ground') || n.includes('shadow') || n.includes('base') || n.includes('backdrop')) {
            child.visible = false;
            return;
          }
          child.castShadow = false;
          child.receiveShadow = true;
          child.frustumCulled = true;
          validMeshes.push(child);
        });

        if (validMeshes.length === 0) {
          this._buildMesh();
          return;
        }

        const merged = mergeStaticPlaneMeshes(rawModel);
        const model = merged || rawModel;

        const pivot = new THREE.Group();
        pivot.add(model);
        pivot.rotation.y = rotationY;
        pivot.updateMatrixWorld(true);

        const preBox = new THREE.Box3().setFromObject(pivot);
        const preSize = preBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(preSize.x, preSize.y, preSize.z);
        if (!Number.isFinite(maxDim) || maxDim <= 0.0001) {
          this._buildMesh();
          return;
        }

        const scaleFactor = targetSize / maxDim;
        model.scale.setScalar(scaleFactor);
        pivot.updateMatrixWorld(true);

        const localBox = new THREE.Box3().setFromObject(pivot);
        const localCenter = localBox.getCenter(new THREE.Vector3());
        const localSize = localBox.getSize(new THREE.Vector3());

        pivot.position.set(-localCenter.x, -localBox.min.y + 0.05, -localCenter.z);
        this.bodyGroup.add(pivot);

        const rearZ = -(localSize.z * 0.47);
        const exhaustY = Math.max(1.2, localSize.y * this.exhaustHeightRatio);
        const spreadX = this.exhaustSpread !== null
          ? this.exhaustSpread
          : Math.max(0.7, Math.min(1.5, localSize.x * 0.055));

        this._addPlaneAfterburners(rearZ, exhaustY, spreadX);
      },
      () => this._buildMesh()
    );
  }

  _loadHeliGLB() {
    loadCachedGLB(
      './models/helicopter.glb',
      (model) => {
        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        if (!Number.isFinite(maxDim) || maxDim <= 0.0001) {
          this._buildMesh();
          return;
        }
        model.scale.setScalar(11.5 / maxDim);
        model.updateMatrixWorld(true);

        const finalBox = new THREE.Box3().setFromObject(model);
        const center = finalBox.getCenter(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= finalBox.min.y;

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = false;
            child.receiveShadow = true;
            child.frustumCulled = true;
          }
        });
        this.bodyGroup.add(model);

        const topY = finalBox.max.y - finalBox.min.y;
        this.rotor = new THREE.Group();
        this.rotor.position.set(0, topY + 0.35, 0);

        const hubMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.2 });
        const bladeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.25 });
        const tipMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.75, 10), hubMat);
        mast.position.y = -0.25;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.28, 12), hubMat);
        const blade1 = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.08, 0.48), bladeMat);
        const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 13.0), bladeMat);
        const tip1 = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.09, 0.16), tipMat);
        const tip2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 13.2), tipMat);

        this.rotor.add(mast, hub, blade1, blade2, tip1, tip2);
        this.bodyGroup.add(this.rotor);
      },
      () => this._buildMesh()
    );
  }

  _buildMesh(bodyColor = 0xe11d48, accentColor = 0xfacc15) {
    const primaryMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.72, roughness: 0.22 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.82, roughness: 0.25 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.95, roughness: 0.08 });
    const accentMat = new THREE.MeshBasicMaterial({ color: accentColor });

    if (this.type === 'heli') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.55, 5.2), primaryMat);
      hull.position.y = 1.65;
      this.bodyGroup.add(hull);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.24, 5.25), accentMat);
      stripe.position.y = 1.42;
      this.bodyGroup.add(stripe);

      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.1, 2.0), glassMat);
      cockpit.position.set(0, 1.75, 2.15);
      cockpit.rotation.x = 0.18;
      this.bodyGroup.add(cockpit);

      [-1.05, 1.05].forEach((sx) => {
        const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 5.6, 8), darkMat);
        skid.rotation.x = Math.PI / 2;
        skid.position.set(sx, 0.14, 0.2);
        const strutF = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 0.14), darkMat);
        strutF.position.set(sx, 0.55, 1.3);
        const strutR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 0.14), darkMat);
        strutR.position.set(sx, 0.55, -1.1);
        this.bodyGroup.add(skid, strutF, strutR);
      });

      const tailBoom = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 5.2), primaryMat);
      tailBoom.position.set(0, 1.85, -4.6);
      const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.6, 0.9), accentMat);
      tailFin.position.set(0, 2.25, -7.0);
      this.bodyGroup.add(tailBoom, tailFin);

      this.tailRotor = new THREE.Group();
      this.tailRotor.position.set(0.28, 2.1, -7.0);
      this.tailRotor.add(
        new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.9, 0.18), accentMat),
        new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 1.9), accentMat)
      );
      this.bodyGroup.add(this.tailRotor);

      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.65, 8), darkMat);
      mast.position.set(0, 2.6, 0);
      this.bodyGroup.add(mast);

      this.rotor = new THREE.Group();
      this.rotor.position.set(0, 2.95, 0);
      this.rotor.add(
        new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.08, 0.36), darkMat),
        new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 10.8), darkMat),
        new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.09, 0.14), accentMat),
        new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 11.0), accentMat)
      );
      this.bodyGroup.add(this.rotor);
    } else {
      const fuselage = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.6, 16.0), darkMat);
      fuselage.position.y = 2.0;
      this.bodyGroup.add(fuselage);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(1.5, 5.5, 4), primaryMat);
      nose.rotation.x = Math.PI / 2; nose.rotation.y = Math.PI / 4; nose.position.set(0, 2.0, 10.6);
      this.bodyGroup.add(nose);
      const wings = new THREE.Mesh(new THREE.BoxGeometry(21.0, 0.25, 4.6), primaryMat);
      wings.position.set(0, 1.9, -0.6);
      this.bodyGroup.add(wings);
      const wingEdge = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.28, 0.22), accentMat);
      wingEdge.position.set(0, 1.9, 1.7);
      this.bodyGroup.add(wingEdge);
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 4.2), glassMat);
      canopy.position.set(0, 3.0, 2.6);
      this.bodyGroup.add(canopy);
      this._addPlaneAfterburners(-8.0, 1.9, 0.9);
    }
  }

  update(dt, keys, isControlled, world) {
    let accel = 0;
    let steer = 0;
    let climbInput = 0;

    if (isControlled) {
      if (keys['KeyW'] || keys['ArrowUp']) accel += 1;
      if (keys['KeyS'] || keys['ArrowDown']) accel -= 1;
      if (keys['KeyA'] || keys['ArrowLeft']) steer += 1;
      if (keys['KeyD'] || keys['ArrowRight']) steer -= 1;
      if (keys['Space']) climbInput += 1;
      if (keys['KeyC']) climbInput -= 1;
      this.isBoosting = !!(keys['ShiftLeft'] || keys['ShiftRight']) && accel > 0;
    } else {
      this.isBoosting = false;
    }

    if (this.type === 'heli') {
      const targetRotor = isControlled ? 26 : (this.root.position.y > 0.3 ? 12 : 2.5);
      this.rotorSpeed = THREE.MathUtils.lerp(this.rotorSpeed, targetRotor, dt * 3);
      if (this.rotor) this.rotor.rotation.y += dt * this.rotorSpeed;
      if (this.tailRotor) this.tailRotor.rotation.x += dt * this.rotorSpeed * 1.4;

      const top = this.isBoosting ? this.boostSpeed : this.maxSpeed;
      if (accel > 0) this.speed = Math.min(top, this.speed + 42 * dt);
      else if (accel < 0) this.speed = Math.max(-25, this.speed - 38 * dt);
      else this.speed *= Math.pow(0.25, dt);

      this.yaw += steer * 2.0 * dt;

      if (isControlled) {
        if (climbInput > 0) this.vy = Math.min(26, this.vy + 38 * dt);
        else if (climbInput < 0) this.vy = Math.max(-22, this.vy - 38 * dt);
        else this.vy *= Math.pow(0.08, dt);
      } else if (this.root.position.y > 0) {
        this.vy = Math.max(-14, this.vy - 18 * dt);
      }

      this.pitch = THREE.MathUtils.lerp(this.pitch, (this.speed / this.maxSpeed) * 0.26, dt * 5);
      this.roll = THREE.MathUtils.lerp(this.roll, -steer * 0.34, dt * 5);
    } else {
      const airborne = this.root.position.y > 0.45;

      const top = !airborne
        ? (this.isBoosting ? 187.5 : 145)
        : (this.isBoosting ? this.boostSpeed : this.maxSpeed);

      const accelRate = !airborne
        ? (this.isBoosting ? 125 : 78)
        : (this.isBoosting ? 185 : 122);

      if (accel > 0) {
        this.speed = this.speed < top
          ? Math.min(top, this.speed + accelRate * dt)
          : THREE.MathUtils.lerp(this.speed, top, dt * 3);
      } else if (accel < 0) {
        this.speed = airborne
          ? Math.max(45, this.speed - 110 * dt)
          : Math.max(-22, this.speed - 75 * dt);
      } else {
        this.speed *= Math.pow(airborne ? 0.72 : 0.32, dt);
      }

      const stallSpeed = 36;
      if (Math.abs(this.speed) > 0.6) {
        const dirSign = this.speed >= 0 ? 1 : -1;
        this.yaw += steer * (airborne ? 1.45 : 1.35) * dirSign * dt;
      }

      const canLift = airborne || this.speed >= stallSpeed;

      if (isControlled && accel > 0 && canLift) {
        if (climbInput > 0) this.vy = Math.min(46, this.vy + 58 * dt);
        else if (climbInput < 0 && airborne) this.vy = Math.max(-44, this.vy - 58 * dt);
        else this.vy = THREE.MathUtils.lerp(this.vy, 0, dt * 4);
      } else if (airborne) {
        const gravityPull = this.speed < stallSpeed ? 36 : 18;
        this.vy = Math.max(-46, this.vy - gravityPull * dt);
      } else {
        this.vy = 0;
      }

      const targetPitch = airborne
        ? THREE.MathUtils.clamp(-this.vy * 0.018, -0.5, 0.55)
        : (accel > 0 && canLift && climbInput > 0 ? -0.2 : 0);
      this.pitch = THREE.MathUtils.lerp(this.pitch, targetPitch, dt * 6);
      this.roll = THREE.MathUtils.lerp(this.roll, airborne ? -steer * 0.62 : -steer * 0.05, dt * 6);

      this.afterburners.forEach((f) => {
        f.visible = isControlled && this.isBoosting;
        if (f.visible) {
          const pulseLen = 1.35 + Math.random() * 0.65;
          const pulseRad = 0.95 + Math.random() * 0.2;
          f.scale.set(pulseRad, pulseRad, pulseLen);
        }
      });
    }

    this.root.position.x += Math.sin(this.yaw) * this.speed * dt;
    this.root.position.z += Math.cos(this.yaw) * this.speed * dt;
    this.root.position.y = Math.max(0.09, Math.min(320, this.root.position.y + this.vy * dt));
    if (this.root.position.y <= 0.09 && this.vy < 0) this.vy = 0;

    if (this.root.position.y < 14 && this.type === 'plane' && world?.colliders) {
      if (resolveBuildingCollision(this.root.position, 3.2, world.colliders)) {
        this.speed *= -0.25;
      }
    }

    this.root.position.x = THREE.MathUtils.clamp(this.root.position.x, -world.cityHalf, world.cityHalf);
    this.root.position.z = THREE.MathUtils.clamp(this.root.position.z, -world.cityHalf, world.cityHalf);

    this.root.rotation.y = this.yaw;
    this.bodyGroup.rotation.x = this.pitch;
    this.bodyGroup.rotation.z = this.roll;
  }

  getSpeedKMH() {
    return Math.round(Math.abs(this.speed) * 4.8);
  }
}

export function createExoticRivalMesh(brand = 'ferrari') {
  const g = new THREE.Group();
  const configs = {
    ferrari: { main: 0xdc2626, secondary: 0x111827, accent: 0xfacc15, wingH: 1.05 },
    bugatti: { main: 0x1d4ed8, secondary: 0x0f172a, accent: 0x38bdf8, wingH: 1.12 },
    mclaren: { main: 0xf97316, secondary: 0x18181b, accent: 0x00f0ff, wingH: 1.18 }
  };
  const cfg = configs[brand] || configs.ferrari;

  const paintMat = new THREE.MeshPhysicalMaterial({ color: cfg.main, metalness: 0.7, roughness: 0.15, clearcoat: 1.0 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: cfg.secondary, metalness: 0.5, roughness: 0.35 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.95, roughness: 0.05 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0b0f19, roughness: 0.75 });
  const rimMat = new THREE.MeshBasicMaterial({ color: cfg.accent });
  const headMat = new THREE.MeshBasicMaterial({ color: 0xf0f9ff });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff1e42 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.5, 4.9), paintMat);
  body.position.y = 0.54;
  g.add(body);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.32, 1.4), paintMat);
  nose.position.set(0, 0.45, 2.2);
  nose.rotation.x = 0.15;
  g.add(nose);

  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.44, 2.1), glassMat);
  canopy.position.set(0, 0.96, 0.1);
  g.add(canopy);

  const wing = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 0.48), carbonMat);
  wing.position.set(0, cfg.wingH, -2.25);
  g.add(wing);

  const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.34, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.36, 10);
  rimGeo.rotateZ(Math.PI / 2);
  [[-1.12, 0.4, 1.55], [1.12, 0.4, 1.55], [-1.14, 0.4, -1.5], [1.14, 0.4, -1.5]].forEach(([wx, wy, wz]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(wx, wy, wz);
    w.add(new THREE.Mesh(rimGeo, rimMat));
    g.add(w);
  });

  [-0.75, 0.75].forEach((lx) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.11, 0.08), headMat);
    hl.position.set(lx, 0.52, 2.86);
    g.add(hl);
  });

  const tl = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.13, 0.08), tailMat);
  tl.position.set(0, 0.65, -2.46);
  g.add(tl);

  return g;
}

export class Tank {
  constructor(scene, { x, z, yaw = 0 }) {
    this.isTank = true;
    this.name = 'Beast Tank';
    this.soundProfile = 'tank';
    this.boostAudioUrl = null;
    this.scene = scene;
    this.needsGroundSnap = true;

    this.root = new THREE.Group();
    this.root.position.set(x, 0.09, z);
    this.root.rotation.y = yaw;
    scene.add(this.root);

    this.hullGroup = new THREE.Group();
    this.root.add(this.hullGroup);

    this.barrelGroup = new THREE.Group();
    this.barrelGroup.position.set(0, 2.05, 0.8);
    this.hullGroup.add(this.barrelGroup);

    this.muzzleFlash = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 })
    );
    this.muzzleFlash.position.set(0, 0, 4.4);
    this.muzzleFlash.visible = false;
    this.barrelGroup.add(this.muzzleFlash);

    this.yaw = yaw;
    this.turretYaw = 0;
    this.speed = 0;
    this.maxSpeed = 28;
    this.boostSpeed = 28;
    this.nitro = 100;
    this.isBoosting = false;
    this.driftIntensity = 0;

    this.fireCooldown = 0;
    this.recoilAmount = 0;
    this.hullKick = 0;
    this.muzzleFlashTimer = 0;

    this.projectiles = [];
    this.explosions = [];
    this.fires = [];

    this._loadTankGLB();
  }

  _loadTankGLB() {
    loadCachedGLB(
      './models/tank.glb',
      (model) => {
        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        if (!Number.isFinite(maxDim) || maxDim <= 0.0001) {
          this._buildFallbackTank();
          return;
        }
        model.scale.setScalar(8.5 / maxDim);
        model.updateMatrixWorld(true);

        const finalBox = new THREE.Box3().setFromObject(model);
        const center = finalBox.getCenter(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= finalBox.min.y;

        model.traverse((c) => {
          if (c.isMesh) {
            c.castShadow = false;
            c.receiveShadow = true;
            c.frustumCulled = true;
          }
        });
        this.hullGroup.add(model);
      },
      () => this._buildFallbackTank()
    );
  }

  _buildFallbackTank() {
    const armorMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.35 });
    const treadMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
    const neonRed = new THREE.MeshBasicMaterial({ color: 0xff2a85 });
    const neonCyan = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.15, 5.8), armorMat);
    hull.position.y = 1.05;
    this.hullGroup.add(hull);

    [-1.75, 1.75].forEach((tx) => {
      const tread = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.95, 6.2), treadMat);
      tread.position.set(tx, 0.52, 0);
      this.hullGroup.add(tread);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 5.6), neonRed);
      trim.position.set(tx + (tx > 0 ? 0.38 : -0.38), 0.75, 0);
      this.hullGroup.add(trim);
    });

    const turret = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 2.8), armorMat);
    turret.position.set(0, 2.0, -0.2);
    this.hullGroup.add(turret);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 4.4, 10), armorMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0, 2.0);
    this.barrelGroup.add(barrel);

    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.4, 10), neonCyan);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, 0, 4.2);
    this.barrelGroup.add(muzzle);
  }

  _spawnExplosion(pos, isBig) {
    const scale = isBig ? 1.8 : 1.0;
    const fireball = new THREE.Mesh(
      new THREE.SphereGeometry(2.2 * scale, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.95 })
    );
    fireball.position.copy(pos);
    this.scene.add(fireball);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.0, 2.4 * scale, 20),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, Math.max(0.25, pos.y), pos.z);
    this.scene.add(ring);

    const debris = [];
    const chunkCount = isBig ? 14 : 8;
    const chunkMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    for (let i = 0; i < chunkCount; i++) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.55 * scale, 0.55 * scale, 0.55 * scale), chunkMat);
      c.position.copy(pos);
      this.scene.add(c);
      debris.push({
        mesh: c,
        vx: (Math.random() - 0.5) * 32 * scale,
        vy: (8 + Math.random() * 20) * scale,
        vz: (Math.random() - 0.5) * 32 * scale
      });
    }

    this.explosions.push({ fireball, ring, debris, age: 0, maxAge: isBig ? 1.1 : 0.75, scale });
  }

  _spawnFire(pos, duration = 9, scale = 1.0, linkedMesh = null) {
    const group = new THREE.Group();
    group.position.copy(pos);
    const flameMat1 = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 });
    const flameMat2 = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 });
    const cones = [];
    for (let i = 0; i < 4; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1 * scale, 3.2 * scale, 7), i % 2 === 0 ? flameMat1 : flameMat2);
      cone.position.set((Math.random() - 0.5) * 2.2 * scale, 1.4 * scale, (Math.random() - 0.5) * 2.2 * scale);
      group.add(cone);
      cones.push(cone);
    }
    this.scene.add(group);
    this.fires.push({ group, cones, life: duration, linkedMesh });
  }

  fire(isBig, audio) {
    if (this.fireCooldown > 0) return;
    this.fireCooldown = isBig ? 1.4 : 0.55;

    this.recoilAmount = isBig ? 1.35 : 0.75;
    this.hullKick = isBig ? -0.14 : -0.07;
    this.speed -= isBig ? 7.5 : 3.0;
    this.muzzleFlashTimer = isBig ? 0.14 : 0.08;
    this.muzzleFlash.visible = true;
    this.muzzleFlash.scale.setScalar(isBig ? 1.7 : 1.0);

    const shellGroup = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.CapsuleGeometry(isBig ? 0.55 : 0.22, isBig ? 1.8 : 0.9, 6, 10),
      new THREE.MeshBasicMaterial({ color: isBig ? 0xff2a85 : 0xfef08a })
    );
    core.rotation.x = Math.PI / 2;
    shellGroup.add(core);

    const trail = new THREE.Mesh(
      new THREE.ConeGeometry(isBig ? 0.5 : 0.2, isBig ? 3.5 : 1.8, 8),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 })
    );
    trail.rotation.x = -Math.PI / 2;
    trail.position.z = isBig ? -2.2 : -1.2;
    shellGroup.add(trail);

    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    shellGroup.position.set(this.root.position.x + sin * 5.8, this.root.position.y + 2.3, this.root.position.z + cos * 5.8);
    shellGroup.rotation.y = this.yaw;
    this.scene.add(shellGroup);

    const speed = isBig ? 115 : 150;
    this.projectiles.push({ mesh: shellGroup, vx: sin * speed, vy: 1.5, vz: cos * speed, isBig, life: 2.8 });
    if (audio) audio.playCannonFire(isBig);
  }

  update(dt, keys, isControlled, world, allFleet = [], audio = null) {
    this.needsGroundSnap = false;
    if (this.fireCooldown > 0) this.fireCooldown -= dt;

    this.recoilAmount = THREE.MathUtils.lerp(this.recoilAmount, 0, Math.min(1, dt * 8));
    this.hullKick = THREE.MathUtils.lerp(this.hullKick, 0, Math.min(1, dt * 7));
    this.barrelGroup.position.z = 0.8 - this.recoilAmount;
    this.hullGroup.rotation.x = this.hullKick;

    if (this.muzzleFlashTimer > 0) {
      this.muzzleFlashTimer -= dt;
      if (this.muzzleFlashTimer <= 0) this.muzzleFlash.visible = false;
    }

    let accel = 0;
    let steer = 0;
    if (isControlled) {
      if (keys['KeyW'] || keys['ArrowUp']) accel += 1;
      if (keys['KeyS'] || keys['ArrowDown']) accel -= 1;
      if (keys['KeyA'] || keys['ArrowLeft']) steer += 1;
      if (keys['KeyD'] || keys['ArrowRight']) steer -= 1;
      if (keys['Space']) this.fire(!!(keys['ShiftLeft'] || keys['ShiftRight']), audio);
    }

    if (accel > 0) this.speed = Math.min(this.maxSpeed, this.speed + 24 * dt);
    else if (accel < 0) this.speed = Math.max(-14, this.speed - 24 * dt);
    else this.speed *= Math.pow(0.15, dt);

    this.yaw += steer * 1.4 * dt;
    this.turretYaw = 0;

    this.root.position.x += Math.sin(this.yaw) * this.speed * dt;
    this.root.position.z += Math.cos(this.yaw) * this.speed * dt;
    this.root.position.x = THREE.MathUtils.clamp(this.root.position.x, -world.cityHalf, world.cityHalf);
    this.root.position.z = THREE.MathUtils.clamp(this.root.position.z, -world.cityHalf, world.cityHalf);

    if (resolveBuildingCollision(this.root.position, 3.2, world.colliders)) this.speed *= -0.4;
    this.root.rotation.y = this.yaw;

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.vy -= 9.8 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;

      let hit = p.life <= 0 || p.mesh.position.y <= 0.3;

      if (!hit && world.buildings) {
        for (const b of world.buildings) {
          if (b.destroyed) continue;
          const col = b.collider;
          if (
            p.mesh.position.x >= col.minX - 1 && p.mesh.position.x <= col.maxX + 1 &&
            p.mesh.position.z >= col.minZ - 1 && p.mesh.position.z <= col.maxZ + 1
          ) {
            hit = true;
            b.hp -= p.isBig ? 2 : 1;
            this._spawnFire(new THREE.Vector3(p.mesh.position.x, 1.5, p.mesh.position.z), 12, p.isBig ? 2.4 : 1.5);
            if (b.hp <= 0) {
              b.destroyed = true;
              b.collapsing = true;
              col.minX = col.maxX = col.minZ = col.maxZ = 99999;
              this._spawnFire(new THREE.Vector3(b.mesh.position.x, 0.5, b.mesh.position.z), 16, 3.2);
            }
            break;
          }
        }
      }

      if (!hit && world.trafficCars) {
        const blastR = p.isBig ? 12 : 6.0;
        for (const tc of world.trafficCars) {
          if (tc.isStolen || tc.isDestroyed) continue;
          if (tc.mesh.position.distanceTo(p.mesh.position) < blastR) {
            hit = true;
            tc.isDestroyed = true;
            tc.currentSpeed = 0;
            tc.mesh.position.x += (p.vx > 0 ? 1 : -1) * (p.isBig ? 10 : 4);
            tc.mesh.rotation.z = (Math.random() - 0.5) * 1.4;
            tc.mesh.traverse((ch) => {
              if (ch.isMesh && ch.material) {
                ch.material = Array.isArray(ch.material)
                  ? ch.material.map((m) => { const cm = m.clone(); if (cm.color) cm.color.setHex(0x111111); return cm; })
                  : (() => { const cm = ch.material.clone(); if (cm.color) cm.color.setHex(0x111111); return cm; })();
              }
            });
            this._spawnFire(tc.mesh.position.clone(), 10, 1.35, tc.mesh);
          }
        }
      }

      if (hit) {
        this._spawnExplosion(p.mesh.position.clone(), p.isBig);
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    if (world.buildings) {
      for (const b of world.buildings) {
        if (b.collapsing) {
          b.mesh.matrixAutoUpdate = true;
          b.mesh.position.y -= 28 * dt;
          b.mesh.rotation.z += 0.35 * dt;
          b.mesh.updateMatrix();
          if (b.mesh.position.y < -60) {
            b.mesh.visible = false;
            b.collapsing = false;
          }
        }
      }
    }

    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const ex = this.explosions[i];
      ex.age += dt;
      const t = ex.age / ex.maxAge;
      if (t >= 1) {
        this.scene.remove(ex.fireball, ex.ring);
        ex.debris.forEach((d) => this.scene.remove(d.mesh));
        this.explosions.splice(i, 1);
        continue;
      }
      ex.fireball.scale.setScalar(1 + t * 4.5);
      ex.fireball.material.opacity = 1 - t;
      ex.ring.scale.setScalar(1 + t * 8.0);
      ex.ring.material.opacity = 1 - t;

      for (const d of ex.debris) {
        d.vy -= 30 * dt;
        d.mesh.position.x += d.vx * dt;
        d.mesh.position.y = Math.max(0.2, d.mesh.position.y + d.vy * dt);
        d.mesh.position.z += d.vz * dt;
        d.mesh.rotation.x += 5 * dt;
        d.mesh.rotation.y += 4 * dt;
      }
    }

    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i];
      f.life -= dt;
      if (f.life <= 0) {
        this.scene.remove(f.group);
        if (f.linkedMesh) this.scene.remove(f.linkedMesh);
        this.fires.splice(i, 1);
        continue;
      }
      f.cones.forEach((c) => {
        c.scale.y = 0.7 + Math.random() * 0.75;
        c.rotation.y += dt * 4;
      });
    }
  }

  getSpeedKMH() {
    return Math.round(Math.abs(this.speed) * 4.8);
  }
}
