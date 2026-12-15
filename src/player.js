import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { resolveBuildingCollision } from './world.js';

const gltfLoader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
gltfLoader.setDRACOLoader(dracoLoader);

const SOLDIER_URL = 'https://threejs.org/examples/models/gltf/Soldier.glb';
const JETPACK_URL = './models/jetpack.glb';

export class PlayerController {
  constructor(scene) {
    this.root = new THREE.Group();
    scene.add(this.root);

    this.visualGroup = new THREE.Group();
    this.root.add(this.visualGroup);

    this.yaw = 0;
    this.isMoving = false;
    this.isSprinting = false;
    this.isJetpackAirborne = false;
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.gravity = 22;
    this.hoverTime = 0;

    this.hasJetpack = false;
    this.jetpackGroup = null;
    this.jetFlames = [];

    this.mixer = null;
    this.actions = {};
    this.currentAction = null;

    this._buildJetpack();
    this._loadSoldier();
  }

  _buildJetpack() {
    this.jetpackGroup = new THREE.Group();
    this.jetpackGroup.visible = false;

    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.92 });
    const coreFlameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const flameGeo = new THREE.ConeGeometry(0.13, 0.78, 8);
    flameGeo.rotateX(Math.PI);
    const coreGeo = new THREE.ConeGeometry(0.065, 0.44, 6);
    coreGeo.rotateX(Math.PI);

    // Dual thruster flames aligned under the larger jetpack nozzles
    [-0.22, 0.22].forEach((tx) => {
      const flameGroup = new THREE.Group();
      flameGroup.position.set(tx, 0.78, -0.32);
      const outer = new THREE.Mesh(flameGeo, flameMat);
      outer.position.y = -0.36;
      const core = new THREE.Mesh(coreGeo, coreFlameMat);
      core.position.y = -0.20;
      flameGroup.add(outer, core);
      flameGroup.visible = false;

      this.jetpackGroup.add(flameGroup);
      this.jetFlames.push(flameGroup);
    });

    // Load custom public/models/jetpack.glb at a realistic full-back size
    gltfLoader.load(
      JETPACK_URL,
      (gltf) => {
        const model = gltf.scene;
        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        model.scale.setScalar(1.18 / maxDim);
        model.updateMatrixWorld(true);

        const finalBox = new THREE.Box3().setFromObject(model);
        const center = finalBox.getCenter(new THREE.Vector3());
        model.position.set(-center.x, 1.24 - center.y, -0.32 - center.z);

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = false;
            child.receiveShadow = true;
          }
        });
        this.jetpackGroup.add(model);
      },
      undefined,
      () => {
        const tankMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 });
        [-0.20, 0.20].forEach((tx) => {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.72, 8), tankMat);
          tank.position.set(tx, 1.24, -0.32);
          this.jetpackGroup.add(tank);
        });
      }
    );

    this.visualGroup.add(this.jetpackGroup);
  }

  _loadSoldier() {
    gltfLoader.load(
      SOLDIER_URL,
      (gltf) => {
        const model = gltf.scene;
        model.rotation.y = Math.PI; // Face forward (+Z)
        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = false;
            child.receiveShadow = true;
          }
        });
        this.visualGroup.add(model);

        this.mixer = new THREE.AnimationMixer(model);
        gltf.animations.forEach((clip) => {
          this.actions[clip.name] = this.mixer.clipAction(clip);
        });

        this._fadeToAction('Idle', 0.01);
      },
      undefined,
      (err) => {
        console.warn('Failed to load Soldier.glb:', err);
      }
    );
  }

  _fadeToAction(name, duration = 0.2) {
    const next = this.actions[name];
    if (!next || this.currentAction === next) return;
    next.reset().fadeIn(duration).play();
    if (this.currentAction) {
      this.currentAction.fadeOut(duration);
    }
    this.currentAction = next;
  }

  toggleJetpack() {
    this.hasJetpack = !this.hasJetpack;
    this.jetpackGroup.visible = this.hasJetpack;
    if (!this.hasJetpack) {
      this.jetFlames.forEach((f) => { f.visible = false; });
      this.isJetpackAirborne = false;
      this.vx = 0;
      this.vz = 0;
    }
    return this.hasJetpack;
  }

  setVisible(visible) {
    this.root.visible = visible;
  }

  update(dt, keys, camYaw, world, groundY = 0) {
    let moveF = 0;
    let moveR = 0;
    if (keys['KeyW'] || keys['ArrowUp']) moveF += 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveF -= 1;
    if (keys['KeyA'] || keys['ArrowLeft']) moveR -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveR += 1;

    this.isMoving = moveF !== 0 || moveR !== 0;
    this.isSprinting = this.isMoving && !!(keys['ShiftLeft'] || keys['ShiftRight']);

    const thrusting = this.hasJetpack && !!keys['Space'];
    const altitude = this.root.position.y - groundY;

    if (thrusting) {
      // Smooth realistic jetpack thrust climb
      this.vy = THREE.MathUtils.lerp(this.vy, 17.5, Math.min(1, dt * 6.5));
    } else if (this.hasJetpack && altitude > 0.04) {
      // Realistic natural gravity fall (smooth arc down with terminal velocity -20)
      this.vy = Math.max(-20, this.vy - this.gravity * 0.95 * dt);
    } else {
      if (keys['Space'] && altitude <= 0.08) {
        this.vy = 10.2;
      }
      if (altitude > 0.01 || this.vy > 0) {
        this.vy -= this.gravity * dt;
      }
    }

    this.root.position.y += this.vy * dt;
    if (this.root.position.y <= groundY) {
      this.root.position.y = groundY;
      this.vy = 0;
    } else if (this.root.position.y > 180) {
      this.root.position.y = 180;
      if (this.vy > 0) this.vy = 0;
    }

    const newAlt = this.root.position.y - groundY;
    this.isJetpackAirborne = this.hasJetpack && (thrusting || newAlt > 0.4);

    this.jetFlames.forEach((f) => {
      f.visible = thrusting;
      if (thrusting) {
        const len = 1.0 + Math.random() * 0.5;
        f.scale.set(1.1, len, 1.1);
      }
    });

    let targetPitch = 0;
    let targetRoll = 0;

    if (this.isJetpackAirborne) {
      const yawDiff = ((camYaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.yaw += yawDiff * Math.min(1, dt * 10.0);

      const fwdX = Math.sin(camYaw);
      const fwdZ = Math.cos(camYaw);
      const rightX = -Math.cos(camYaw);
      const rightZ = Math.sin(camYaw);

      let wishF = moveF;
      let wishR = moveR;
      const len = Math.hypot(wishF, wishR);
      if (len > 1) { wishF /= len; wishR /= len; }

      const maxHoriz = this.isSprinting ? 34.0 : 24.0;
      const fwdSpeed = wishF * maxHoriz;
      const sideSpeed = wishR * (maxHoriz * 0.9);

      const targetVx = fwdX * fwdSpeed + rightX * sideSpeed;
      const targetVz = fwdZ * fwdSpeed + rightZ * sideSpeed;

      const damp = this.isMoving ? 8.0 : 5.2;
      this.vx = THREE.MathUtils.lerp(this.vx, targetVx, Math.min(1, dt * damp));
      this.vz = THREE.MathUtils.lerp(this.vz, targetVz, Math.min(1, dt * damp));

      this.root.position.x += this.vx * dt;
      this.root.position.z += this.vz * dt;

      targetPitch = wishF * (this.isSprinting ? 0.22 : 0.15);
      targetRoll = -wishR * 0.16;
    } else {
      this.vx = 0;
      this.vz = 0;

      if (this.isMoving) {
        const moveAngle = Math.atan2(-moveR, moveF);
        const targetYaw = camYaw + moveAngle;

        const diff = ((targetYaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        this.yaw += diff * Math.min(1, dt * 12);

        const speed = this.isSprinting ? 11.5 : 5.8;
        this.root.position.x += Math.sin(targetYaw) * speed * dt;
        this.root.position.z += Math.cos(targetYaw) * speed * dt;
      }
    }

    this.root.position.x = THREE.MathUtils.clamp(this.root.position.x, -world.cityHalf, world.cityHalf);
    this.root.position.z = THREE.MathUtils.clamp(this.root.position.z, -world.cityHalf, world.cityHalf);
    if (this.root.position.y < 40) {
      resolveBuildingCollision(this.root.position, 0.65, world.colliders);
    }

    this.root.rotation.y = this.yaw;

    this.hoverTime += dt;
    this.visualGroup.rotation.x = THREE.MathUtils.lerp(this.visualGroup.rotation.x, targetPitch, Math.min(1, dt * 7.5));
    this.visualGroup.rotation.z = THREE.MathUtils.lerp(this.visualGroup.rotation.z, targetRoll, Math.min(1, dt * 7.5));
    const targetBob = thrusting ? Math.sin(this.hoverTime * 4.5) * 0.05 : 0;
    this.visualGroup.position.y = THREE.MathUtils.lerp(this.visualGroup.position.y, targetBob, Math.min(1, dt * 8));

    if (this.mixer) {
      if (this.isJetpackAirborne) {
        this._fadeToAction('Idle', 0.14);
        this.mixer.timeScale = 0.25;
      } else {
        this.mixer.timeScale = 1.0;
        if (this.isSprinting) {
          this._fadeToAction('Run', 0.15);
        } else if (this.isMoving) {
          this._fadeToAction('Walk', 0.15);
        } else {
          this._fadeToAction('Idle', 0.2);
        }
      }
      this.mixer.update(dt);
    }
  }
}