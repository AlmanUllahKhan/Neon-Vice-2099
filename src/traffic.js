import * as THREE from 'three';

export class TrafficManager {
  constructor(scene, blockStep) {
    this.cars = [];
    const lanes = [-blockStep, 0, blockStep];
    const colors = [0x00f0ff, 0xff2a85, 0xffbe0b, 0xa855f7];

    // Spawn 12 Autonomous Cyber-Traffic Cruisers along City Boulevards
    for (let i = 0; i < 12; i++) {
      const axis = i % 2 === 0 ? 'z' : 'x';
      const dir = i % 4 < 2 ? 1 : -1;
      const laneCenter = lanes[i % lanes.length];
      const laneOffset = dir * 3.6;

      const mesh = this._createDroneCar(colors[i % colors.length]);
      const startPos = -110 + (i * 21) % 220;

      if (axis === 'z') {
        mesh.position.set(laneCenter + laneOffset, 0.5, startPos);
        mesh.rotation.y = dir > 0 ? 0 : Math.PI;
      } else {
        mesh.position.set(startPos, 0.5, laneCenter - laneOffset);
        mesh.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      }

      scene.add(mesh);
      this.cars.push({ mesh, axis, dir, speed: 14 + Math.random() * 10 });
    }
  }

  _createDroneCar(neonHex) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.65, 4.1),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.25 })
    );
    body.castShadow = true;
    g.add(body);

    const head = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
    head.position.set(0, 0.05, 2.06);
    g.add(head);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: neonHex }));
    tail.position.set(0, 0.05, -2.06);
    g.add(tail);
    return g;
  }

  update(dt, playerPos) {
    for (const c of this.cars) {
      // Yield if directly next to the player
      if (c.mesh.position.distanceTo(playerPos) < 7.5) continue;

      if (c.axis === 'z') {
        c.mesh.position.z += c.dir * c.speed * dt;
        if (c.mesh.position.z > 135) c.mesh.position.z = -135;
        if (c.mesh.position.z < -135) c.mesh.position.z = 135;
      } else {
        c.mesh.position.x += c.dir * c.speed * dt;
        if (c.mesh.position.x > 135) c.mesh.position.x = -135;
        if (c.mesh.position.x < -135) c.mesh.position.x = 135;
      }
    }
  }
}