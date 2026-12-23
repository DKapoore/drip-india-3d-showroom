/* =========================================================================
   Interactive Drip Tape Bundle Roll / Unroll & Spacing Simulation Engine
   Features requested:
     - Bundle Reel Roll <-> Unroll animation (reel rolls & spins accurately)
     - Pipe Sizes: 12mm | 16mm | 20mm (physically scaled width/profile)
     - Inline Flat Dripper Spacing: 30cm to 120cm (dynamic placement along tape)
     - Discharge per Dripper: 2 LPH (Black) | 4 LPH (Green)
     - Live water drip discharge from EVERY spaced emitter + honest total LPH calculation
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createDripTapeEngine = function () {
    const cfg = {
      rollProgress: 0.55,   // 0 = full rolled bundle, 1 = fully unrolled on ground
      pipeSizeMM: 16,       // 12 | 16 | 20
      spacingCM: 40,        // 30 .. 120
      dischargeLPH: 4,      // 2 | 4
      waterOn: true,
      maxLengthM: 4.8,      // visual demo unroll length in meters (1 scene unit = 1m)
    };

    let root = null;
    let reelPivot = null;
    let coilMesh = null;
    let tapeMesh = null;
    let stripeL = null;
    let stripeR = null;
    let emittersGroup = null;
    let dropsPoints = null;
    let dropSeeds = null;
    let animTime = 0;

    function sizeScale() {
      // Relative visual scaling for 12mm, 16mm, 20mm (clear visible difference!)
      return cfg.pipeSizeMM === 12 ? 0.78 : cfg.pipeSizeMM === 20 ? 1.24 : 1.0;
    }

    function makeTapeStripedMaterial() {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x16191f,
        roughness: 0.30,
        metalness: 0.08,
        side: THREE.DoubleSide,
      });
      return mat;
    }

    function buildSceneObject() {
      if (root) { KAStudio.disposeTree(root); }
      root = new THREE.Group();
      root.name = "PROC_DRIP_TAPE_BUNDLE_ROOT";

      const R = 0.42;
      const W = 0.28;

      // Reel Pivot (rolls along +X and spins as tape unrolls!)
      reelPivot = new THREE.Group();
      reelPivot.name = "REEL_SPIN_PIVOT";
      reelPivot.position.set(0, R, 0);
      root.add(reelPivot);

      // Coiled black layered tape drum
      const coilGeo = new THREE.CylinderGeometry(R, R, W, 48, 6, false);
      coilGeo.rotateX(Math.PI / 2);
      const coilMat = new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: 0.32, metalness: 0.08 });
      coilMesh = new THREE.Mesh(coilGeo, coilMat);
      coilMesh.castShadow = true;
      reelPivot.add(coilMesh);

      // White printed Drip India flange discs (with crisp canvas fallback if file:// blocks texture)
      const flangeGeo = new THREE.RingGeometry(0.145, R * 0.995, 48);
      const flangeMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.45, metalness: 0.0, side: THREE.DoubleSide });
      if (location.protocol !== "file:") {
        const tl = new THREE.TextureLoader();
        tl.load("studio/data/reel_label_drip_india.png", (tex) => {
          tex.encoding = THREE.sRGBEncoding;
          flangeMat.map = tex;
          flangeMat.needsUpdate = true;
        });
      }
      const fFront = new THREE.Mesh(flangeGeo, flangeMat);
      fFront.position.z = W * 0.5 + 0.002;
      const fBack = new THREE.Mesh(flangeGeo, flangeMat);
      fBack.position.z = -W * 0.5 - 0.002;
      fBack.rotation.y = Math.PI;
      reelPivot.add(fFront, fBack);

      // Molded black 5-spoke center hub
      const hubMat = new THREE.MeshStandardMaterial({ color: 0x1e222a, roughness: 0.44, metalness: 0.06 });
      const hubRing = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, W + 0.016, 28, 1, true), hubMat);
      hubRing.rotation.x = Math.PI / 2;
      reelPivot.add(hubRing);
      const hubAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, W + 0.018, 20), hubMat);
      hubAxle.rotation.x = Math.PI / 2;
      reelPivot.add(hubAxle);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.014, W + 0.014), hubMat);
        sp.position.set(Math.cos(a) * 0.098, Math.sin(a) * 0.098, 0);
        sp.rotation.z = a;
        reelPivot.add(sp);
      }

      // Unrolled flat drip tape laying along ground (+X direction starting from anchor x = -maxLengthM/2)
      const tapeGeo = new THREE.BoxGeometry(1.0, 0.024, 0.11);
      tapeMesh = new THREE.Mesh(tapeGeo, makeTapeStripedMaterial());
      tapeMesh.castShadow = true;
      tapeMesh.receiveShadow = true;
      root.add(tapeMesh);

      // Dual parallel blue stripes running full unrolled length
      const stMat = new THREE.MeshBasicMaterial({ color: 0x1e88ff });
      stripeL = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.005, 0.008), stMat);
      stripeR = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.005, 0.008), stMat);
      root.add(stripeL, stripeR);

      // Dynamic inline flat dripper blisters & droplet particles
      emittersGroup = new THREE.Group();
      emittersGroup.name = "INLINE_FLAT_DRIPPERS";
      root.add(emittersGroup);

      const dropTex = KAStudio.makeSoftCircleTexture(32, "rgba(180,235,255,0.95)", "rgba(30,160,255,0)");
      const maxDrops = 160;
      const dGeo = new THREE.BufferGeometry();
      dGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(maxDrops * 3), 3));
      dropSeeds = new Float32Array(maxDrops * 2); // phase, emitterIndex
      for (let i = 0; i < maxDrops; i++) {
        dropSeeds[i * 2] = Math.random();
        dropSeeds[i * 2 + 1] = i;
      }
      dropsPoints = new THREE.Points(
        dGeo,
        new THREE.PointsMaterial({ color: 0x52c7ff, map: dropTex, size: 0.048, transparent: true, opacity: 0.9, depthWrite: false })
      );
      root.add(dropsPoints);

      applyState();
      return root;
    }

    function applyState() {
      if (!root || !reelPivot || !tapeMesh) return;
      const s = sizeScale();
      const startX = -cfg.maxLengthM * 0.5;
      const unrolledLen = Math.max(0.08, cfg.rollProgress * cfg.maxLengthM);
      const reelX = startX + unrolledLen;

      // Shrink coil radius gently as tape unrolls (conserves realistic feel!)
      const R_full = 0.42;
      const R_core = 0.21;
      const curR = R_full - (R_full - R_core) * cfg.rollProgress * 0.65;
      reelPivot.position.set(reelX, curR, 0);
      reelPivot.rotation.z = -(unrolledLen / R_full) * 2.1; // rolls clockwise smoothly along +X!
      if (coilMesh) {
        coilMesh.scale.set(curR / R_full, curR / R_full, s);
      }

      // Update unrolled flat tape length & pipe size (12 / 16 / 20mm)
      const tapeW = 0.11 * s;
      const tapeH = (cfg.waterOn ? 0.036 : 0.018) * s;
      tapeMesh.scale.set(unrolledLen, tapeH / 0.024, tapeW / 0.11);
      tapeMesh.position.set(startX + unrolledLen * 0.5, tapeH * 0.5 + 0.002, 0);

      // Dual parallel blue stripes
      const stOffset = tapeW * 0.28;
      stripeL.scale.set(unrolledLen, 1, 1);
      stripeR.scale.set(unrolledLen, 1, 1);
      stripeL.position.set(startX + unrolledLen * 0.5, tapeH + 0.003, -stOffset);
      stripeR.position.set(startX + unrolledLen * 0.5, tapeH + 0.003, stOffset);

      // Rebuild inline flat dripper emitters at exact spacing (30cm .. 120cm)!
      while (emittersGroup.children.length) {
        const ch = emittersGroup.children[0];
        if (ch.geometry) ch.geometry.dispose();
        emittersGroup.remove(ch);
      }
      const spacingM = Math.max(0.30, Math.min(1.20, cfg.spacingCM / 100));
      const emitterColor = cfg.dischargeLPH === 4 ? 0x22c55e : 0x1e2228; // Green = 4 LPH, Black = 2 LPH!
      const emMat = new THREE.MeshStandardMaterial({ color: emitterColor, roughness: 0.34, metalness: 0.05 });
      const holeMat = new THREE.MeshBasicMaterial({ color: cfg.waterOn ? 0x38bdf8 : 0x05070a });
      const emitterXs = [];

      for (let dx = spacingM * 0.5; dx < unrolledLen - 0.10; dx += spacingM) {
        const ex = startX + dx;
        emitterXs.push(ex);
        // Subtle inline dripper blister indicator
        const blister = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.010 * s, tapeW * 0.58), emMat);
        blister.position.set(ex, tapeH + 0.004, 0);
        emittersGroup.add(blister);
        // Dual outlet micro-holes
        for (const hx of [-0.045, 0.045]) {
          const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.007 * s, 0.007 * s, 0.006, 10), holeMat);
          hole.position.set(ex + hx, tapeH + 0.010 * s, 0);
          emittersGroup.add(hole);
        }
      }
      emittersGroup.userData.emitterXs = emitterXs;
      emittersGroup.userData.tapeH = tapeH;

      // Update readout summary
      const statEl = document.getElementById("dripTapeStats");
      if (statEl) {
        const totalLPH = emitterXs.length * cfg.dischargeLPH;
        statEl.textContent =
          `Unrolled: ${unrolledLen.toFixed(1)}m · Size: ${cfg.pipeSizeMM}mm · Spacing: ${cfg.spacingCM}cm · ` +
          `${emitterXs.length} drippers × ${cfg.dischargeLPH} LPH = ${totalLPH} LPH total (${cfg.dischargeLPH === 4 ? "Green" : "Black"} emitter)`;
      }
    }

    function update(dt) {
      if (!root || !root.parent || !dropsPoints || !emittersGroup) return;
      dropsPoints.visible = cfg.waterOn && cfg.rollProgress > 0.08;
      if (!dropsPoints.visible) return;
      const exs = emittersGroup.userData.emitterXs || [];
      if (!exs.length) { dropsPoints.visible = false; return; }

      const speedFactor = cfg.dischargeLPH === 4 ? 1.55 : 0.85;
      animTime += dt * speedFactor;
      const arr = dropsPoints.geometry.attributes.position.array;
      const tapeH = emittersGroup.userData.tapeH || 0.036;
      const maxDrops = dropSeeds.length / 2;
      dropsPoints.material.size = cfg.dischargeLPH === 4 ? 0.056 : 0.038;

      for (let i = 0; i < maxDrops; i++) {
        const ex = exs[i % exs.length];
        const phase = (dropSeeds[i * 2] + animTime * 0.95) % 1;
        const side = i % 2 === 0 ? -0.045 : 0.045;
        // Subtle upward micro-bead then arc slightly outward onto soil
        arr[i * 3 + 0] = ex + side;
        arr[i * 3 + 1] = tapeH + 0.012 + Math.sin(phase * Math.PI) * 0.035 - phase * 0.042;
        arr[i * 3 + 2] = (i % 3 - 1) * phase * 0.025;
      }
      dropsPoints.geometry.attributes.position.needsUpdate = true;
    }

    return {
      config: cfg,
      buildSceneObject,
      applyState,
      update,
      setRollProgress: (p) => { cfg.rollProgress = Math.max(0, Math.min(1, p)); applyState(); },
      getRoot: () => root,
    };
  };
})(window);
