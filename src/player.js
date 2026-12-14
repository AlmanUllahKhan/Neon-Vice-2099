import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { resolveBuildingCollision } from './world.js';

const gltfLoader = new GLTFLoader();
const SOLDIER_URL = 'https://threejs.org/examples/models/gltf/Soldier.glb';

export class PlayerController {
  constructor(scene) {
    this.root = new THREE.Group();
    scene.add(this.root);

    this.yaw = 0;
    this.isMoving = false;
    this.isSprinting = false;
    this.vy = 0;
    this.gravity = 26;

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
    const tankMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    const flameGeo = new THREE.ConeGeometry(0.11, 0.65, 8);
    flameGeo.rotateX(Math.PI);

    [-0.15, 0.15].forEach((tx) => {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 8), tankMat);
      tank.position.set(tx, 1.2, -0.26);
      this.jetpackGroup.add(tank);

      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(tx, 0.62, -0.26);
      flame.visible = false;
      this.jetpackGroup.add(flame);
      this.jetFlames.push(flame);
    });
    this.root.add(this.jetpackGroup);
  }

  _loadSoldier() {
    gltfLoader.load(
      SOLDIER_URL,
      (gltf) => {
        const model = gltf.scene;
        model.rotation.y = Math.PI; // Face forward (+Z)
        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        this.root.add(model);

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
    if (!this.hasJetpack) this.jetFlames.forEach((f) => { f.visible = false; });
    return this.hasJetpack;
  }

  setVisible(visible) {
    this.root.visible = visible;
  }

  update(dt, keys, camYaw, world) {
    let moveF = 0;
    let moveR = 0;
    if (keys['KeyW'] || keys['ArrowUp']) moveF += 1;
    if (keys['KeyS'] || keys['ArrowDown']) moveF -= 1;
    if (keys['KeyA'] || keys['ArrowLeft']) moveR -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) moveR += 1;

    this.isMoving = moveF !== 0 || moveR !== 0;
    this.isSprinting = this.isMoving && !!(keys['ShiftLeft'] || keys['ShiftRight']);

    // Jump on Space (or fly with Jetpack if ROCKET cheat is active)
    const flying = this.hasJetpack && !!keys['Space'];
    if (flying) {
      this.vy = Math.min(24, this.vy + 42 * dt);
    } else {
      if (keys['Space'] && this.root.position.y <= 0.02) {
        this.vy = 10.5;
      }
      if (this.root.position.y > 0 || this.vy > 0) {
        this.vy -= this.gravity * dt;
      }
    }

    this.root.position.y += this.vy * dt;
    if (this.root.position.y <= 0) {
      this.root.position.y = 0;
      this.vy = 0;
    }

    this.jetFlames.forEach((f) => {
      f.visible = flying;
      if (flying) f.scale.set(1, 0.8 + Math.random() * 0.6, 1);
    });

    if (this.isMoving) {
      const moveAngle = Math.atan2(-moveR, moveF);
      const targetYaw = camYaw + moveAngle;

      let diff = ((targetYaw - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.yaw += diff * Math.min(1, dt * 12);

      const speed = this.hasJetpack && this.root.position.y > 1.2 ? 24 : (this.isSprinting ? 11.5 : 5.8);
      this.root.position.x += Math.sin(targetYaw) * speed * dt;
      this.root.position.z += Math.cos(targetYaw) * speed * dt;

      this.root.position.x = THREE.MathUtils.clamp(this.root.position.x, -world.cityHalf, world.cityHalf);
      this.root.position.z = THREE.MathUtils.clamp(this.root.position.z, -world.cityHalf, world.cityHalf);
      if (this.root.position.y < 40) {
        resolveBuildingCollision(this.root.position, 0.65, world.colliders);
      }
    }

    this.root.rotation.y = this.yaw;

    if (this.mixer) {
      if (this.isSprinting) {
        this._fadeToAction('Run', 0.15);
      } else if (this.isMoving) {
        this._fadeToAction('Walk', 0.15);
      } else {
        this._fadeToAction('Idle', 0.2);
      }
      this.mixer.update(dt);
    }
  }
}