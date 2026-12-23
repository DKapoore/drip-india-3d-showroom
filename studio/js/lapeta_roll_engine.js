/* =========================================================================
   Interactive Lapeta Pipe In-Place Unroll Animation Engine
   Matches uploaded Lapeta Pipe photo pose:
     - Roll STAYS IN THE SAME POSITION, spinning smoothly around its center axle!
     - Outer roll radius gently shrinks realistically as pipe feeds out.
     - Wide glossy black flat layflat tail (with dual bright blue center stripes)
       smoothly extends straight forward across the floor.
     - Optional Flat -> Round water inflation slider + live flowing water!
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createLapetaRollEngine = function () {
    const cfg = {
      unroll: 0.35,       // 0 = coiled tightly, 1 = fully extended forward!
      inflate: 0.0,       // 0 = flat layflat pipe, 1 = pressurized round pipe!
      maxTailLen: 3.4,    // visual extension in meters
    };

    let root = null;
    let rollPivot = null;
    let tailMesh = null;
    let tailStripeL = null;
    let tailStripeR = null;
    let waterPlane = null;
    let flowTex = KAStudio.makeFlowStripeTexture();

    const W = 0.56;
    const R_FULL = 0.44;
    const R_MIN = 0.25;

    function buildSceneObject() {
      if (root) KAStudio.disposeTree(root);
      root = new THREE.Group();
      root.name = "PROC_LAPETA_ROLL_ROOT";

      // Stationary-position Roll Pivot (spins in place on axle!)
      rollPivot = new THREE.Group();
      rollPivot.name = "LAPETA_SPIN_PIVOT";
      root.add(rollPivot);

      const blackMat = new THREE.MeshStandardMaterial({
        color: 0x16191f,
        roughness: 0.26,
        metalness: 0.08,
      });
      const sideMat = new THREE.MeshStandardMaterial({
        color: 0x111419,
        roughness: 0.34,
        metalness: 0.06,
      });
      const blueMat = new THREE.MeshBasicMaterial({ color: 0x0a78ff });

      // Wide glossy outer drum + inner hollow bore visual
      const drumGeo = new THREE.CylinderGeometry(R_FULL, R_FULL, W, 56, 1, true);
      drumGeo.rotateZ(Math.PI / 2);
      const drum = new THREE.Mesh(drumGeo, blackMat);
      drum.castShadow = true;
      rollPivot.add(drum);

      const coreGeo = new THREE.CylinderGeometry(0.14, 0.14, W + 0.008, 32, 1, true);
      coreGeo.rotateZ(Math.PI / 2);
      const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x07080a, side: THREE.DoubleSide, roughness: 0.6 }));
      rollPivot.add(core);

      // Concentric ring side faces (showing wound spiral layers!)
      const sideRingGeo = new THREE.RingGeometry(0.14, R_FULL, 56, 12);
      const sideTexC = document.createElement("canvas");
      sideTexC.width = 512; sideTexC.height = 512;
      const ctx = sideTexC.getContext("2d");
      ctx.fillStyle = "#0e1015";
      ctx.fillRect(0, 0, 512, 512);
      for (let r = 80; r < 256; r += 6) {
        ctx.beginPath();
        ctx.arc(256, 256, r, 0, Math.PI * 2);
        ctx.strokeStyle = (r % 12 === 0) ? "#2b313c" : "#07080b";
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }
      const sideTex = new THREE.CanvasTexture(sideTexC);
      sideMat.map = sideTex;
      sideMat.side = THREE.DoubleSide;

      const sL = new THREE.Mesh(sideRingGeo, sideMat);
      sL.rotation.y = Math.PI / 2;
      sL.position.x = -W * 0.5;
      const sR = new THREE.Mesh(sideRingGeo, sideMat);
      sR.rotation.y = Math.PI / 2;
      sR.position.x = W * 0.5;
      rollPivot.add(sL, sR);

      // Dual parallel blue stripes around roll perimeter
      for (const sx of [-0.016, 0.016]) {
        const sg = new THREE.CylinderGeometry(R_FULL + 0.002, R_FULL + 0.002, 0.013, 56, 1, true);
        sg.rotateZ(Math.PI / 2);
        const sm = new THREE.Mesh(sg, blueMat);
        sm.position.x = sx;
        rollPivot.add(sm);
      }

      // Extended flat -> round inflatable Lapeta tail extending straight forward along +Z!
      const tGeo = new THREE.BoxGeometry(W * 0.99, 0.022, 1.0, 4, 1, 24);
      tailMesh = new THREE.Mesh(tGeo, blackMat);
      tailMesh.castShadow = true;
      tailMesh.receiveShadow = true;
      root.add(tailMesh);

      tailStripeL = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.006, 1.0), blueMat);
      tailStripeR = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.006, 1.0), blueMat);
      root.add(tailStripeL, tailStripeR);

      // Subtle animated water flow ribbon emerging at leading mouth when inflated!
      waterPlane = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.09, 0.85, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, map: flowTex, transparent: true, opacity: 0.78, depthWrite: false })
      );
      waterPlane.rotation.x = Math.PI / 2;
      waterPlane.visible = false;
      root.add(waterPlane);

      applyState();
      return root;
    }

    function applyState() {
      if (!root || !rollPivot || !tailMesh) return;
      const curR = R_FULL - (R_FULL - R_MIN) * cfg.unroll * 0.85;
      const len = Math.max(0.28, cfg.unroll * cfg.maxTailLen);

      // Roll stays in SAME X/Z position, sitting flush on Y = 0, spinning in place!
      rollPivot.position.set(0, curR, -0.35);
      rollPivot.scale.set(1, curR / R_FULL, curR / R_FULL);
      rollPivot.rotation.x = -cfg.unroll * Math.PI * 5.0; // smooth multi-turn spin feeding pipe forward (+Z)!

      // Tail height inflates smoothly from flat (0.022) to pressurized round (0.28) while width narrows slightly!
      const h = 0.022 + cfg.inflate * 0.24;
      const wScale = 1.0 - cfg.inflate * 0.32;
      tailMesh.scale.set(wScale, h / 0.022, len);
      tailMesh.position.set(0, h * 0.5 + 0.002, -0.35 + len * 0.5);

      // Dual parallel blue stripes continue cleanly down top center of tail
      tailStripeL.scale.set(1, 1, len);
      tailStripeR.scale.set(1, 1, len);
      tailStripeL.position.set(-0.016, h + 0.004, -0.35 + len * 0.5);
      tailStripeR.position.set(0.016, h + 0.004, -0.35 + len * 0.5);

      if (waterPlane) {
        waterPlane.visible = cfg.inflate > 0.22 && cfg.unroll > 0.15;
        waterPlane.position.set(0, h * 0.5, -0.35 + len + 0.42);
      }

      const st = document.getElementById("lapetaStats");
      if (st) {
        st.textContent = `Roll: stationary · Unrolled: ${len.toFixed(1)}m (${Math.round(cfg.unroll * 100)}%) · Pipe: ${cfg.inflate < 0.2 ? "Flat" : Math.round(cfg.inflate * 100) + "% inflated"}`;
      }
    }

    function update(dt) {
      if (waterPlane && waterPlane.visible && flowTex) {
        flowTex.offset.x -= dt * 1.3;
      }
    }

    return {
      config: cfg,
      buildSceneObject,
      applyState,
      update,
      setUnroll: (u) => { cfg.unroll = Math.max(0, Math.min(1, u)); applyState(); },
      setInflate: (v) => { cfg.inflate = Math.max(0, Math.min(1, v)); applyState(); },
      getRoot: () => root,
    };
  };
})(window);
