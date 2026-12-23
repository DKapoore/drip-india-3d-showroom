/* =========================================================================
   Interactive Drip India Rain Pipe 40 mm Engine
   - Compact narrow roll bundle (matching Lapeta style, W=0.24 vs 0.56)
   - Repeating "dripindia  Rain pipe 40 mm" dual blue stripe + micro-hole branding
     (CanvasTexture built directly so it stays razor-sharp even on offline file://!)
   - Stationary-position Roll <-> Unroll animation (roll spins in place)
   - Real Flat -> Round cross-section inflation (deformable rounded tube!)
   - Micro-hole angled Rain Spray jets + animated droplet curtain:
     STRICT RULE: NO spray when pipe is FLAT (inflate <= 0.30)!
     Spray activates smoothly ONLY as water pressure inflates the pipe round!
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  function makeRainPipeBrandTexture() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Deep satin charcoal-black LDPE base with faint extrusion lines
    ctx.fillStyle = "#161a20";
    ctx.fillRect(0, 0, c.width, c.height);
    for (let y = 0; y < c.height; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.06)";
      ctx.fillRect(0, y, c.width, 1);
    }

    const cy = c.height / 2;
    // Dual bright parallel blue stripes framing the branding text
    for (const off of [-64, 64]) {
      ctx.fillStyle = "#0e62cd";
      ctx.fillRect(0, cy + off - 12, c.width, 24);
      ctx.fillStyle = "#1c98ff";
      ctx.fillRect(0, cy + off - 8, c.width, 16);
    }

    // Crisp repeating "dripindia  Rain pipe 40 mm" right between the two stripes
    ctx.textBaseline = "middle";
    for (const x0 of [45, 557]) {
      ctx.font = "700 34px Segoe UI, Arial, sans-serif";
      ctx.fillStyle = "#58b2ff";
      ctx.fillText("dripindia", x0, cy);
      ctx.font = "400 30px Segoe UI, Arial, sans-serif";
      ctx.fillStyle = "#85c7ff";
      ctx.fillText("Rain pipe 40 mm", x0 + 162, cy);
    }

    // Paired staggered laser micro-hole clusters on both shoulders
    for (let cx = 60; cx < c.width; cx += 128) {
      for (const side of [-1, 1]) {
        for (const [dx, dy] of [[-14, 0], [0, 18], [14, 34], [-6, 52], [10, 68]]) {
          const hx = cx + dx;
          const hy = cy + side * (112 + dy);
          ctx.beginPath();
          ctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#41546c";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hx, hy, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#05070a";
          ctx.fill();
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  KAStudio.createRainPipeRollEngine = function () {
    const cfg = {
      unroll: 0.45,       // 0 = coiled tightly, 1 = extended straight forward
      inflate: 0.0,       // 0 = flat layflat pipe (NO spray!), 1 = pressurized round (FULL rain spray!)
      sprayOn: true,      // user toggle; still gated by inflate > 0.30!
      maxTailLen: 3.6,    // visual extension in meters
    };

    const W = 0.24;       // Compact narrow width (vs Lapeta 0.56!)
    const R_FULL = 0.43;
    const R_MIN = 0.24;
    const PIPE_R = 0.095; // Inflated visual radius (clear macro hero view of branding & micro-holes)

    let root = null;
    let rollPivot = null;
    let tailMesh = null;
    let tailGeo = null;
    let tailBrand = null;
    let brandTex = null;
    let sprayGroup = null;
    let dropPoints = null;
    let dropData = [];
    let jetLines = [];

    function createTailGeometry() {
      const segLen = 28;
      const segRad = 24;
      // Cylinder oriented along Z from 0 -> 1 so scaling Z extends seamlessly from the roll!
      const g = new THREE.CylinderGeometry(PIPE_R, PIPE_R, 1.0, segRad, segLen, true);
      g.rotateX(Math.PI / 2);
      g.translate(0, 0, 0.5); // spans z = [0, 1]
      g.userData.basePos = new Float32Array(g.attributes.position.array);
      return g;
    }

    function updateTailShape(len, inflate) {
      if (!tailGeo || !tailGeo.userData.basePos) return;
      const base = tailGeo.userData.basePos;
      const arr = tailGeo.attributes.position.array;
      const flatWScale = 1.32 - inflate * 0.32;  // wider when flattened, circular when pressurized!
      const flatHScale = 0.11 + inflate * 0.89;  // flat layflat (0.11) -> full round (1.0)!
      const curHalfH = PIPE_R * flatHScale;

      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i];
        const by = base[i + 1];
        const bz = base[i + 2];
        // Slight taper right where pipe leaves roll pinch when unrolling
        const zPinch = bz < 0.04 ? (0.4 + 0.6 * (bz / 0.04)) : 1.0;
        const hEff = curHalfH * (inflate > 0.1 ? (0.45 + 0.55 * zPinch) : 1.0);
        arr[i] = bx * flatWScale;
        arr[i + 1] = by * (hEff / PIPE_R) + curHalfH + 0.002;
        arr[i + 2] = bz * len;
      }
      tailGeo.attributes.position.needsUpdate = true;
      tailGeo.computeVertexNormals();

      // Ride branded top strip cleanly right along top surface of the pipe!
      if (tailBrand) {
        const topY = curHalfH * 2.0 + 0.005;
        const bw = W * 0.94 * (1.0 - inflate * 0.34);
        tailBrand.scale.set(bw / W, 1, len);
        tailBrand.position.set(0, topY, -0.35 + len * 0.5);
        if (brandTex) {
          brandTex.repeat.set(Math.max(1.0, len * 1.1), 1);
        }
      }
    }

    function buildSpraySystem() {
      const grp = new THREE.Group();
      grp.name = "RAIN_PIPE_SPRAY_FX";

      // Soft translucent mist/jet arc curves on both left & right shoulders
      jetLines = [];
      const jetMat = new THREE.LineBasicMaterial({
        color: 0xdff4ff,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      });

      const N_CLUSTERS = 14;
      for (let c = 0; c < N_CLUSTERS; c++) {
        for (const side of [-1, 1]) {
          for (let j = 0; j < 3; j++) {
            const pts = [];
            for (let s = 0; s <= 12; s++) pts.push(new THREE.Vector3());
            const lg = new THREE.BufferGeometry().setFromPoints(pts);
            const line = new THREE.Line(lg, jetMat);
            line.userData = { clusterIdx: c, totalClusters: N_CLUSTERS, side, jetIdx: j };
            grp.add(line);
            jetLines.push(line);
          }
        }
      }

      // Sparkling rain droplet particle cloud arching outward from micro-holes!
      const COUNT = 720;
      const pos = new Float32Array(COUNT * 3);
      dropData = [];
      for (let i = 0; i < COUNT; i++) {
        const cIdx = i % N_CLUSTERS;
        const side = (i % 2 === 0) ? 1 : -1;
        dropData.push({
          cFrac: (cIdx + 0.5) / N_CLUSTERS,
          side,
          phase: Math.random(),
          speed: 0.72 + Math.random() * 0.55,
          spreadZ: (Math.random() - 0.5) * 0.22,
          elev: 0.65 + Math.random() * 0.55,
          reach: 0.62 + Math.random() * 0.78,
        });
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xe6f7ff,
        size: 0.042,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      });
      dropPoints = new THREE.Points(pGeo, pMat);
      dropPoints.frustumCulled = false;
      grp.add(dropPoints);

      return grp;
    }

    function buildSceneObject() {
      if (root) KAStudio.disposeTree(root);
      root = new THREE.Group();
      root.name = "PROC_RAIN_PIPE_ROLL_ROOT";

      brandTex = makeRainPipeBrandTexture();

      // Stationary-position compact roll pivot (spins in place!)
      rollPivot = new THREE.Group();
      rollPivot.name = "RAIN_PIPE_SPIN_PIVOT";
      root.add(rollPivot);

      const blackMat = new THREE.MeshStandardMaterial({
        color: 0x161a20,
        roughness: 0.26,
        metalness: 0.08,
      });
      const brandMat = new THREE.MeshStandardMaterial({
        map: brandTex,
        roughness: 0.25,
        metalness: 0.06,
      });

      // Outer drum wrapped with crisp branding texture (rotated so text runs along circumference!)
      const rollBandTex = brandTex.clone();
      rollBandTex.wrapS = THREE.RepeatWrapping;
      rollBandTex.wrapT = THREE.ClampToEdgeWrapping;
      rollBandTex.repeat.set(3, 1);
      rollBandTex.needsUpdate = true;

      const drumGeo = new THREE.CylinderGeometry(R_FULL, R_FULL, W, 64, 1, true);
      drumGeo.rotateZ(Math.PI / 2);
      // Swap UVs so texture U runs around circumference & V across roll width
      const uv = drumGeo.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i), v = uv.getY(i);
        uv.setXY(i, u, v);
      }
      const drumMat = new THREE.MeshStandardMaterial({
        map: rollBandTex,
        roughness: 0.25,
        metalness: 0.06,
      });
      const drum = new THREE.Mesh(drumGeo, drumMat);
      drum.castShadow = true;
      rollPivot.add(drum);

      // Inner hollow bore
      const coreGeo = new THREE.CylinderGeometry(0.13, 0.13, W + 0.006, 32, 1, true);
      coreGeo.rotateZ(Math.PI / 2);
      rollPivot.add(new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x07090d, side: THREE.DoubleSide, roughness: 0.6 })));

      // Concentric wound spiral rings on both side faces
      const sideTexC = document.createElement("canvas");
      sideTexC.width = 512; sideTexC.height = 512;
      const sctx = sideTexC.getContext("2d");
      sctx.fillStyle = "#0e1116";
      sctx.fillRect(0, 0, 512, 512);
      for (let r = 74; r < 256; r += 6) {
        sctx.beginPath();
        sctx.arc(256, 256, r, 0, Math.PI * 2);
        sctx.strokeStyle = (r % 12 === 0) ? "#2d3440" : "#07090d";
        sctx.lineWidth = 2.6;
        sctx.stroke();
      }
      const sideMat = new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(sideTexC),
        roughness: 0.34,
        metalness: 0.06,
        side: THREE.DoubleSide,
      });
      const sideRingGeo = new THREE.RingGeometry(0.13, R_FULL, 64, 12);
      const sL = new THREE.Mesh(sideRingGeo, sideMat);
      sL.rotation.y = Math.PI / 2; sL.position.x = -W * 0.5;
      const sR = new THREE.Mesh(sideRingGeo, sideMat);
      sR.rotation.y = Math.PI / 2; sR.position.x = W * 0.5;
      rollPivot.add(sL, sR);

      // Deformable extended tail (flat layflat -> pressurized round cylinder!)
      tailGeo = createTailGeometry();
      tailMesh = new THREE.Mesh(tailGeo, blackMat);
      tailMesh.castShadow = true;
      tailMesh.receiveShadow = true;
      tailMesh.position.set(0, 0, -0.35);
      root.add(tailMesh);

      // Branded top stripe strip carrying 'dripindia Rain pipe 40 mm' + dual blue stripes + micro-holes
      const tbGeo = new THREE.PlaneGeometry(W * 0.94, 1.0, 1, 1);
      tbGeo.rotateX(-Math.PI / 2);
      // Map texture U along pipe length (-Z -> +Z) and V across width!
      const tbuv = tbGeo.attributes.uv;
      tbuv.setXY(0, 0, 1);
      tbuv.setXY(1, 0, 0);
      tbuv.setXY(2, 1, 1);
      tbuv.setXY(3, 1, 0);
      tailBrand = new THREE.Mesh(tbGeo, brandMat);
      root.add(tailBrand);

      // Rain Spray System (gated strictly by inflate > 0.30!)
      sprayGroup = buildSpraySystem();
      root.add(sprayGroup);

      applyState();
      return root;
    }

    function applyState() {
      if (!root || !rollPivot || !tailMesh) return;
      const curR = R_FULL - (R_FULL - R_MIN) * cfg.unroll * 0.82;
      const len = Math.max(0.32, cfg.unroll * cfg.maxTailLen);

      // Roll stays stationary in place (X=0, Z=-0.35), spinning smoothly forward (+Z feed)!
      rollPivot.position.set(0, curR, -0.35);
      rollPivot.scale.set(1, curR / R_FULL, curR / R_FULL);
      rollPivot.rotation.x = -cfg.unroll * Math.PI * 5.0;

      updateTailShape(len, cfg.inflate);

      // STRICT RULE: NO water spray when pipe is flat (inflate <= 0.30)!
      const pressureStrength = cfg.sprayOn ? Math.max(0, Math.min(1, (cfg.inflate - 0.30) / 0.70)) : 0;
      if (sprayGroup) {
        sprayGroup.visible = pressureStrength > 0.02 && cfg.unroll > 0.14;
      }

      // Update static jet arc silhouettes matching current pipe length & pressure
      if (sprayGroup && sprayGroup.visible) {
        const pipeCenterY = PIPE_R * (0.11 + cfg.inflate * 0.89) + 0.002;
        const shoulderX = PIPE_R * 0.56 * (1.32 - cfg.inflate * 0.32);
        const shoulderY = pipeCenterY + PIPE_R * (0.11 + cfg.inflate * 0.89) * 0.78;
        const reach = (0.35 + pressureStrength * 1.15);
        const archH = (0.28 + pressureStrength * 0.92);

        for (const line of jetLines) {
          const { clusterIdx, totalClusters, side, jetIdx } = line.userData;
          const z0 = -0.35 + 0.22 + ((clusterIdx + 0.5) / totalClusters) * Math.max(0.1, len - 0.34);
          const posAttr = line.geometry.attributes.position;
          const spread = 0.78 + jetIdx * 0.16;
          const fanZ = (jetIdx - 1) * 0.07;
          for (let s = 0; s <= 12; s++) {
            const t = s / 12;
            const x = side * (shoulderX + t * reach * spread);
            const y = Math.max(0.01, shoulderY + (archH * (0.85 + jetIdx * 0.14)) * (t - 0.62 * t * t));
            const z = z0 + t * fanZ;
            posAttr.setXYZ(s, x, y, z);
          }
          posAttr.needsUpdate = true;
        }
      }

      const st = document.getElementById("rainRollStats");
      if (st) {
        const stateTxt = cfg.inflate < 0.30
          ? "FLAT (Spray OFF — needs pressure)"
          : `INFLATED ${Math.round(cfg.inflate * 100)}% (${cfg.sprayOn ? "RAIN SPRAY ON" : "Spray paused"})`;
        st.textContent = `Unrolled: ${len.toFixed(1)}m (${Math.round(cfg.unroll * 100)}%) · ${stateTxt}`;
      }
    }

    function update(dt) {
      if (!sprayGroup || !sprayGroup.visible || !dropPoints) return;
      const pressureStrength = cfg.sprayOn ? Math.max(0, Math.min(1, (cfg.inflate - 0.30) / 0.70)) : 0;
      if (pressureStrength <= 0.02) return;

      const len = Math.max(0.32, cfg.unroll * cfg.maxTailLen);
      const pipeCenterY = PIPE_R * (0.11 + cfg.inflate * 0.89) + 0.002;
      const shoulderX = PIPE_R * 0.56 * (1.32 - cfg.inflate * 0.32);
      const shoulderY = pipeCenterY + PIPE_R * (0.11 + cfg.inflate * 0.89) * 0.78;
      const attr = dropPoints.geometry.attributes.position;
      const arr = attr.array;

      for (let i = 0; i < dropData.length; i++) {
        const d = dropData[i];
        d.phase += dt * d.speed * (0.65 + pressureStrength * 0.75);
        if (d.phase > 1) d.phase -= 1;
        const t = d.phase;
        const z0 = -0.35 + 0.22 + d.cFrac * Math.max(0.1, len - 0.34);
        const reach = d.reach * (0.35 + pressureStrength * 1.15);
        const archH = d.elev * (0.28 + pressureStrength * 0.92);

        arr[i * 3] = d.side * (shoulderX + t * reach);
        arr[i * 3 + 1] = Math.max(0.01, shoulderY + archH * (t - 0.65 * t * t));
        arr[i * 3 + 2] = z0 + t * d.spreadZ;
      }
      attr.needsUpdate = true;
    }

    return {
      config: cfg,
      buildSceneObject,
      applyState,
      update,
      setUnroll: (u) => { cfg.unroll = Math.max(0, Math.min(1, u)); applyState(); },
      setInflate: (v) => { cfg.inflate = Math.max(0, Math.min(1, v)); applyState(); },
      setSprayOn: (on) => { cfg.sprayOn = !!on; applyState(); },
      getRoot: () => root,
    };
  };
})(window);
