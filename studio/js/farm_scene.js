/* =========================================================================
   Common Reusable Agricultural Irrigation Farm Scene
   5 Water Source Presets:
     1. well      — Well / कुआँ
     2. river     — River / नदी
     3. pond      — Pond / तालाब
     4. municipal — Corporate / Municipal Water Connection
     5. tank      — Elevated Water Storage Tank
   Demonstrates: Source → Pump → Mainline → Sub-main → Lateral → Product → Crop
   Clearly marked as demonstration scene (not engineering-certified layout).
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createFarmScene = function (scene) {
    const group = new THREE.Group();
    group.name = "KA_Irrigation_Farm_Scene";
    group.visible = false;
    scene.add(group);

    let sourceGroup = null;
    let pipesGroup = null;
    let cropsGroup = null;
    let flowTex = KAStudio.makeFlowStripeTexture();
    let waterPulseMesh = null;
    let sourceWaterMat = null;
    let activeSource = "well";
    let showPipes = true;
    let showCrops = true;

    function buildBaseSoilAndTerrain() {
      const soilGeo = new THREE.PlaneGeometry(24, 24, 24, 24);
      soilGeo.rotateX(-Math.PI / 2);
      const pos = soilGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        const dist = Math.hypot(x, z);
        // Keep central product pad flat!
        const mask = Math.min(1, Math.max(0, (dist - 1.2) / 1.5));
        const ridge = Math.sin(z * 4.2) * 0.045 * mask;
        pos.setY(i, ridge);
      }
      soilGeo.computeVertexNormals();

      const soilMat = new THREE.MeshStandardMaterial({
        color: 0x4b3525,
        roughness: 0.94,
        metalness: 0.0,
      });
      const soil = new THREE.Mesh(soilGeo, soilMat);
      soil.position.y = -0.02;
      soil.receiveShadow = true;
      group.add(soil);

      // Subtle grass verge border
      const verge = new THREE.Mesh(
        new THREE.RingGeometry(9.5, 14, 48),
        new THREE.MeshStandardMaterial({ color: 0x3b5c2d, roughness: 0.92, side: THREE.DoubleSide })
      );
      verge.rotation.x = -Math.PI / 2;
      verge.position.y = -0.015;
      group.add(verge);
    }

    function buildCrops() {
      if (cropsGroup) { KAStudio.disposeTree(cropsGroup); group.remove(cropsGroup); }
      cropsGroup = new THREE.Group();
      cropsGroup.name = "Farm_Crops";
      const leafGeo = new THREE.ConeGeometry(0.14, 0.42, 6);
      leafGeo.translate(0, 0.21, 0);
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.65 });

      const positions = [];
      for (let row = -3; row <= 3; row++) {
        const z = row * 1.15;
        if (Math.abs(z) < 0.7) continue;
        for (let x = -4.2; x <= 4.2; x += 0.95) {
          if (Math.hypot(x, z) < 1.25) continue;
          positions.push([x, z]);
        }
      }
      const inst = new THREE.InstancedMesh(leafGeo, leafMat, positions.length * 3);
      inst.castShadow = !KAStudio.isMobile;
      const dummy = new THREE.Object3D();
      let idx = 0;
      positions.forEach(([x, z], pIdx) => {
        for (let b = 0; b < 3; b++) {
          const ang = (b / 3) * Math.PI * 2 + pIdx * 0.4;
          dummy.position.set(x + Math.cos(ang) * 0.06, 0.0, z + Math.sin(ang) * 0.06);
          dummy.rotation.set(0.25, ang, 0);
          const s = 0.8 + ((pIdx + b) % 3) * 0.18;
          dummy.scale.set(s, s * 1.1, s);
          dummy.updateMatrix();
          inst.setMatrixAt(idx++, dummy.matrix);
        }
      });
      inst.instanceMatrix.needsUpdate = true;
      cropsGroup.add(inst);
      cropsGroup.visible = showCrops;
      group.add(cropsGroup);
    }

    function buildPipesAndPump() {
      if (pipesGroup) { KAStudio.disposeTree(pipesGroup); group.remove(pipesGroup); }
      pipesGroup = new THREE.Group();
      pipesGroup.name = "Farm_Irrigation_Network";

      const mainMat = new THREE.MeshStandardMaterial({ color: 0x1e5c8a, roughness: 0.36, metalness: 0.08 });
      const latMat = new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.44, metalness: 0.05 });

      // Pump block between source (-4.6, 0) and mainline
      const pump = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.42, 0.42),
        new THREE.MeshStandardMaterial({ color: 0x2663a8, roughness: 0.32, metalness: 0.55 })
      );
      pump.position.set(-3.3, 0.21, 0);
      pump.castShadow = true;
      pipesGroup.add(pump);

      // Mainline from source (-4.6) -> pump -> product pad (0)
      const mainPts = [new THREE.Vector3(-4.5, 0.08, 0), new THREE.Vector3(-3.3, 0.16, 0), new THREE.Vector3(-0.02, 0.08, 0)];
      const mainGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mainPts), 24, 0.065, 12, false);
      const mainMesh = new THREE.Mesh(mainGeo, mainMat);
      mainMesh.castShadow = true;
      pipesGroup.add(mainMesh);

      // Sub-main running along Z axis
      const subGeo = new THREE.CylinderGeometry(0.05, 0.05, 7.6, 12);
      subGeo.rotateX(Math.PI / 2);
      const subMesh = new THREE.Mesh(subGeo, mainMat);
      subMesh.position.set(-1.6, 0.06, 0);
      pipesGroup.add(subMesh);

      // Lateral black HDPE drip lines along crop rows
      for (let row = -3; row <= 3; row++) {
        const z = row * 1.15;
        if (Math.abs(z) < 0.7) continue;
        const lGeo = new THREE.CylinderGeometry(0.022, 0.022, 6.2, 8);
        lGeo.rotateZ(Math.PI / 2);
        const lm = new THREE.Mesh(lGeo, latMat);
        lm.position.set(1.5, 0.028, z);
        pipesGroup.add(lm);
      }

      // Live animated water flow stripe hovering slightly inside/along mainline
      const pulseGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mainPts), 24, 0.072, 10, false);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        map: flowTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      waterPulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pipesGroup.add(waterPulseMesh);

      pipesGroup.visible = showPipes;
      group.add(pipesGroup);
    }

    function buildWaterSource(type) {
      activeSource = type || "well";
      if (sourceGroup) { KAStudio.disposeTree(sourceGroup); group.remove(sourceGroup); }
      sourceGroup = new THREE.Group();
      sourceGroup.position.set(-4.8, 0, 0);
      sourceWaterMat = new THREE.MeshStandardMaterial({ color: 0x1689c7, roughness: 0.14, metalness: 0.1, transparent: true, opacity: 0.88 });

      if (activeSource === "well") {
        // Stone ring well (कुआँ)
        const rim = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 1.05, 0.75, 24, 1, true),
          new THREE.MeshStandardMaterial({ color: 0x6f6860, roughness: 0.92, side: THREE.DoubleSide })
        );
        rim.position.y = 0.37;
        rim.castShadow = true;
        const water = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24), sourceWaterMat);
        water.rotation.x = -Math.PI / 2;
        water.position.y = 0.45;
        sourceGroup.add(rim, water);
      } else if (activeSource === "river") {
        // Flowing river strip (नदी)
        const bank = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.08, 18),
          new THREE.MeshStandardMaterial({ color: 0x6a5c4a, roughness: 0.95 })
        );
        bank.position.set(-0.6, 0.01, 0);
        const river = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 18), sourceWaterMat);
        river.rotation.x = -Math.PI / 2;
        river.position.set(-0.6, 0.06, 0);
        sourceGroup.add(bank, river);
      } else if (activeSource === "pond") {
        // Lined farm pond (तालाब)
        const bund = new THREE.Mesh(
          new THREE.TorusGeometry(1.75, 0.25, 12, 32),
          new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.95 })
        );
        bund.rotation.x = Math.PI / 2;
        bund.position.set(-0.5, 0.14, 0);
        const water = new THREE.Mesh(new THREE.CircleGeometry(1.65, 32), sourceWaterMat);
        water.rotation.x = -Math.PI / 2;
        water.position.set(-0.5, 0.18, 0);
        sourceGroup.add(bund, water);
      } else if (activeSource === "municipal") {
        // Corporate / Municipal water connection standpost + meter
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(0.9, 0.2, 0.9),
          new THREE.MeshStandardMaterial({ color: 0x808792, roughness: 0.85 })
        );
        base.position.y = 0.1;
        const riser = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 1.3, 16),
          new THREE.MeshStandardMaterial({ color: 0x1e5c8a, roughness: 0.35 })
        );
        riser.position.y = 0.7;
        const meter = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.18, 16),
          new THREE.MeshStandardMaterial({ color: 0xe86434, roughness: 0.32 })
        );
        meter.rotation.z = Math.PI / 2;
        meter.position.set(0.2, 1.05, 0);
        sourceGroup.add(base, riser, meter);
      } else {
        // Elevated Water Storage Tank
        const legMat = new THREE.MeshStandardMaterial({ color: 0x454e5e, roughness: 0.5, metalness: 0.6 });
        for (const [lx, lz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.4, 8), legMat);
          leg.position.set(lx, 0.7, lz);
          sourceGroup.add(leg);
        }
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.82, 0.82, 1.4, 28),
          new THREE.MeshStandardMaterial({ color: 0x1d4f82, roughness: 0.35, metalness: 0.1 })
        );
        tank.position.y = 2.1;
        tank.castShadow = true;
        const downPipe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 1.45, 12),
          new THREE.MeshStandardMaterial({ color: 0x1e9fd8, roughness: 0.35 })
        );
        downPipe.position.set(0.3, 0.75, 0);
        sourceGroup.add(tank, downPipe);
      }
      group.add(sourceGroup);
    }

    // Build initial scene geometry
    buildBaseSoilAndTerrain();
    buildCrops();
    buildPipesAndPump();
    buildWaterSource("well");

    return {
      group,
      setVisible: (v) => { group.visible = !!v; },
      isVisible: () => group.visible,
      setSource: buildWaterSource,
      getSource: () => activeSource,
      setShowPipes: (v) => { showPipes = !!v; if (pipesGroup) pipesGroup.visible = showPipes; },
      setShowCrops: (v) => { showCrops = !!v; if (cropsGroup) cropsGroup.visible = showCrops; },
      update: (dt) => {
        if (!group.visible) return;
        if (flowTex) flowTex.offset.x -= dt * 1.15;
      },
    };
  };
})(window);
