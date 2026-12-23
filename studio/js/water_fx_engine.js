/* =========================================================================
   Reusable Water Flow, Pressure, Spray, Fogger Mist & Rain/Lapeta Pipe Engine
   Works with real GLB markers when present or clearly labelled illustrative paths.
   Supports mobile particle budget fallback!
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createWaterFXEngine = function (scene) {
    const group = new THREE.Group();
    group.name = "KA_WaterFX_Group";
    scene.add(group);

    let flowTex = KAStudio.makeFlowStripeTexture();
    let mistTex = KAStudio.makeSoftCircleTexture(64, "rgba(235,248,255,0.68)", "rgba(210,240,255,0)");
    let dropTex = KAStudio.makeSoftCircleTexture(32, "rgba(180,235,255,0.95)", "rgba(44,184,255,0)");

    const cfg = {
      mode: "off", // off | inside | outside | both | spray | fog | rain_expand | connection
      speed: 1.2,
      flowDir: 1,
      color: "#2cb8ff",
      opacity: 0.78,
      pressure: 0.65, // 0..1 -> low/normal/high visual cue
      density: 1.0,
      sprayAngleDeg: 24,
      sprayRadius: 1.4,
      fogDensity: 0.8,
      pipeExpansion: 1.0, // 0 = flat layflat, 1 = round pressurized
      mobilePerf: KAStudio.isMobile,
    };

    // Active FX children references
    let internalTube = null;
    let suctionTube = null;
    let internalParticles = null;
    let inletRing = null;
    let outletRing = null;
    let pressureGlow = null;
    let dischargePoints = null;
    let dischargeMeta = null;
    let jetCurves = [];
    let procRainPipe = null;
    let procRainGeo = null;
    let procRainBaseData = null;

    let activePathCurve = null;
    let activeSuctionCurve = null;
    let activeOutletPos = new THREE.Vector3(0, 0.3, 0);
    let activeOutletDir = new THREE.Vector3(0.8, 0.5, 0).normalize();
    let activeFxType = "spray_jet";
    let animTime = 0;

    function clearFX() {
      while (group.children.length) {
        const ch = group.children[0];
        KAStudio.disposeTree(ch);
        group.remove(ch);
      }
      internalTube = null;
      suctionTube = null;
      internalParticles = null;
      inletRing = null;
      outletRing = null;
      pressureGlow = null;
      dischargePoints = null;
      dischargeMeta = null;
      jetCurves = [];
    }

    function pressureColor(p) {
      if (p < 0.35) return new THREE.Color(0x38bdf8); // low gentle blue
      if (p < 0.72) return new THREE.Color(cfg.color); // normal
      return new THREE.Color(0x7ef9ff); // high energetic cyan
    }

    function getPathFromProduct(productMeta, targetObj, markers) {
      const box = new THREE.Box3();
      if (targetObj) box.setFromObject(targetObj);
      const center = box.isEmpty() ? new THREE.Vector3(0, 0.5, 0) : box.getCenter(new THREE.Vector3());
      const size = box.isEmpty() ? new THREE.Vector3(1, 1, 1) : box.getSize(new THREE.Vector3());
      const scale = Math.max(size.x, size.y, size.z, 0.25);

      if (markers && markers.internalPath && markers.inlet && markers.outlet) {
        const pIn = KAStudio.getWorldPos(markers.inlet);
        const pOut = KAStudio.getWorldPos(markers.outlet);
        const pMid = KAStudio.getWorldPos(markers.internalPath);
        return {
          inlet: pIn,
          outlet: pOut,
          dir: pOut.clone().sub(pMid).normalize(),
          pts: [pIn, pMid, pOut],
          fxType: (productMeta && productMeta.waterFlow && productMeta.waterFlow.fxType) || "pipe_flow",
          scale,
          isIllustrative: false,
        };
      }

      const wf = (productMeta && productMeta.waterFlow) || {};
      const toWorld = (arr) =>
        new THREE.Vector3(center.x + arr[0] * scale, center.y + arr[1] * scale, center.z + arr[2] * scale);

      const pts = (wf.internalPathLocal && wf.internalPathLocal.length >= 2)
        ? wf.internalPathLocal.map(toWorld)
        : [
            new THREE.Vector3(center.x, box.min.y, center.z),
            new THREE.Vector3(center.x, center.y, center.z),
            new THREE.Vector3(center.x, box.max.y, center.z),
          ];
      const inlet = pts[0].clone();
      const outlet = pts[pts.length - 1].clone();
      const dir = wf.outletDir
        ? new THREE.Vector3(wf.outletDir[0], wf.outletDir[1], wf.outletDir[2]).normalize()
        : outlet.clone().sub(pts[Math.max(0, pts.length - 2)]).normalize();
      if (dir.lengthSq() < 0.001) dir.set(0, 1, 0);

      const suctionPts = (wf.suctionPathLocal && wf.suctionPathLocal.length >= 2)
        ? wf.suctionPathLocal.map(toWorld)
        : null;

      return {
        inlet,
        outlet,
        dir,
        pts,
        suctionPts,
        fxType: wf.fxType || "pipe_flow",
        scale,
        isIllustrative: wf.mode !== "procedural",
      };
    }

    function rebuildForProduct(productMeta, targetObj, markers) {
      clearFX();
      if (cfg.mode === "off") return { isIllustrative: false };

      const info = getPathFromProduct(productMeta, targetObj, markers);
      activePathCurve = new THREE.CatmullRomCurve3(info.pts);
      activeSuctionCurve = info.suctionPts ? new THREE.CatmullRomCurve3(info.suctionPts) : null;
      activeOutletPos = info.outlet.clone();
      activeOutletDir = info.dir.clone();
      activeFxType = info.fxType;

      const wantInside = ["inside", "both", "rain_expand", "connection"].includes(cfg.mode);
      const wantOutside = ["outside", "both", "spray", "fog", "rain_expand", "connection"].includes(cfg.mode);
      const pCol = pressureColor(cfg.pressure);
      const tubeRadius = Math.max(0.018, info.scale * 0.026 * (0.85 + cfg.pressure * 0.35));

      if (wantInside) {
        // Internal translucent flow tube
        const tGeo = new THREE.TubeGeometry(activePathCurve, 36, tubeRadius, 12, false);
        const tMat = new THREE.MeshBasicMaterial({
          color: pCol,
          map: flowTex,
          transparent: true,
          opacity: Math.min(0.95, cfg.opacity * 0.85),
          depthTest: false,
          depthWrite: false,
        });
        internalTube = new THREE.Mesh(tGeo, tMat);
        internalTube.renderOrder = 20;
        group.add(internalTube);

        // Optional Venturi suction line
        if (activeSuctionCurve) {
          const sGeo = new THREE.TubeGeometry(activeSuctionCurve, 28, tubeRadius * 0.72, 10, false);
          const sMat = new THREE.MeshBasicMaterial({
            color: 0x33e1a0,
            map: flowTex,
            transparent: true,
            opacity: cfg.opacity * 0.75,
            depthTest: false,
            depthWrite: false,
          });
          suctionTube = new THREE.Mesh(sGeo, sMat);
          suctionTube.renderOrder = 20;
          group.add(suctionTube);
        }

        // Moving internal beads along curve
        const count = Math.round((cfg.mobilePerf ? 36 : 72) * Math.max(0.4, cfg.density));
        const posArr = new Float32Array(count * 3);
        const tOffsets = new Float32Array(count);
        for (let i = 0; i < count; i++) tOffsets[i] = i / count;
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
        const pMat = new THREE.PointsMaterial({
          color: 0xe6f8ff,
          map: dropTex,
          size: tubeRadius * 2.5,
          transparent: true,
          opacity: 0.92,
          depthTest: false,
          depthWrite: false,
        });
        internalParticles = new THREE.Points(pGeo, pMat);
        internalParticles.userData.offsets = tOffsets;
        internalParticles.renderOrder = 22;
        group.add(internalParticles);

        // Inlet & Outlet highlight rings
        const ringGeo = new THREE.TorusGeometry(tubeRadius * 2.1, tubeRadius * 0.35, 10, 24);
        inletRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9, depthTest: false }));
        inletRing.position.copy(info.inlet);
        inletRing.renderOrder = 25;
        group.add(inletRing);

        outletRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x33e1a0, transparent: true, opacity: 0.9, depthTest: false }));
        outletRing.position.copy(info.outlet);
        outletRing.renderOrder = 25;
        group.add(outletRing);

        // Subtle pressure ring pulsing around inlet
        const prGeo = new THREE.TorusGeometry(tubeRadius * 3.1, tubeRadius * 0.18, 8, 28);
        pressureGlow = new THREE.Mesh(prGeo, new THREE.MeshBasicMaterial({ color: pCol, transparent: true, opacity: 0.55, depthTest: false }));
        pressureGlow.position.copy(info.inlet);
        pressureGlow.renderOrder = 24;
        group.add(pressureGlow);
      }

      if (wantOutside) {
        buildDischargeParticles(info, pCol);
      }

      return { isIllustrative: info.isIllustrative };
    }

    function buildDischargeParticles(info, pCol) {
      const fx = cfg.mode === "fog" ? "fog_4way" : cfg.mode === "spray" ? (info.fxType === "drip_drops" ? "spray_jet" : info.fxType) : info.fxType;
      const budget = cfg.mobilePerf ? 0.5 : 1.0;

      if (fx === "fog_4way") {
        const count = Math.round(220 * cfg.fogDensity * budget);
        const pos = new Float32Array(count * 3);
        const seeds = new Float32Array(count * 4); // age, dirAngle, spread, speed
        for (let i = 0; i < count; i++) {
          seeds[i * 4 + 0] = Math.random();
          seeds[i * 4 + 1] = ((i % 4) * Math.PI * 0.5) + (Math.random() - 0.5) * 0.6;
          seeds[i * 4 + 2] = 0.25 + Math.random() * 0.85;
          seeds[i * 4 + 3] = 0.65 + Math.random() * 0.7;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const mat = new THREE.PointsMaterial({
          color: 0xeaf7ff,
          map: mistTex,
          size: info.scale * 0.26,
          transparent: true,
          opacity: Math.min(0.65, cfg.opacity * 0.52),
          depthWrite: false,
          blending: THREE.NormalBlending,
        });
        dischargePoints = new THREE.Points(geo, mat);
        dischargeMeta = { fx, count, seeds, origin: info.outlet.clone(), scale: info.scale };
        group.add(dischargePoints);
        return;
      }

      if (fx === "rain_pipe_jets") {
        const holes = 14;
        const perHole = Math.round(14 * cfg.density * budget);
        const count = holes * perHole;
        const pos = new Float32Array(count * 3);
        const seeds = new Float32Array(count * 4);
        for (let h = 0; h < holes; h++) {
          const hx = -0.95 + (h / (holes - 1)) * 1.9;
          const side = h % 2 === 0 ? 1 : -1;
          for (let j = 0; j < perHole; j++) {
            const idx = h * perHole + j;
            seeds[idx * 4 + 0] = Math.random();
            seeds[idx * 4 + 1] = hx;
            seeds[idx * 4 + 2] = side * (0.28 + Math.random() * 0.22);
            seeds[idx * 4 + 3] = 0.85 + Math.random() * 0.35;
          }
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const mat = new THREE.PointsMaterial({
          color: pCol,
          map: dropTex,
          size: 0.055,
          transparent: true,
          opacity: cfg.opacity,
          depthWrite: false,
        });
        dischargePoints = new THREE.Points(geo, mat);
        dischargeMeta = { fx, count, seeds, origin: info.outlet.clone(), scale: info.scale };
        group.add(dischargePoints);
        return;
      }

      // Spray jet / radial spray / drip drops / pipe discharge
      const baseCount = fx === "drip_drops" ? 28 : 190;
      const count = Math.round(baseCount * cfg.density * budget);
      const pos = new Float32Array(count * 3);
      const seeds = new Float32Array(count * 4);
      for (let i = 0; i < count; i++) {
        seeds[i * 4 + 0] = Math.random();
        seeds[i * 4 + 1] = Math.random() * Math.PI * 2;
        seeds[i * 4 + 2] = (Math.random() - 0.5) * 2.0;
        seeds[i * 4 + 3] = 0.75 + Math.random() * 0.5;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: pCol,
        map: dropTex,
        size: fx === "drip_drops" ? info.scale * 0.075 : info.scale * 0.048,
        transparent: true,
        opacity: cfg.opacity,
        depthWrite: false,
      });
      dischargePoints = new THREE.Points(geo, mat);
      dischargeMeta = { fx, count, seeds, origin: info.outlet.clone(), dir: info.dir.clone(), scale: info.scale };
      group.add(dischargePoints);

      // Subtle translucent main jet arc for brass impact sprinkler
      if (fx === "spray_jet") {
        const arcPts = [];
        const rad = cfg.sprayRadius * info.scale * 0.9;
        for (let i = 0; i <= 20; i++) {
          const u = i / 20;
          const p = info.outlet.clone()
            .addScaledVector(info.dir, u * rad)
            .add(new THREE.Vector3(0, -u * u * rad * 0.42, 0));
          arcPts.push(p);
        }
        const curve = new THREE.CatmullRomCurve3(arcPts);
        const jetGeo = new THREE.TubeGeometry(curve, 24, info.scale * 0.014, 8, false);
        const jetMat = new THREE.MeshBasicMaterial({
          color: 0xbdeeff,
          map: flowTex,
          transparent: true,
          opacity: Math.min(0.85, cfg.opacity * 0.72),
          depthWrite: false,
        });
        const jetMesh = new THREE.Mesh(jetGeo, jetMat);
        jetCurves.push(jetMesh);
        group.add(jetMesh);
      }
    }

    /* -------------------------------------------------------------------
       PROCEDURAL RAIN PIPE / LAPETA PIPE (True Flat-to-Round Deformation!)
       Cross-section expands smoothly while length and connected ends stay fixed.
       ------------------------------------------------------------------- */
    function buildProceduralRainPipe() {
      // Always build a fresh geometry instance so switching products & disposing never leaves a stale reference
      const root = new THREE.Group();
      root.name = "PROC_RAIN_PIPE_ROOT";

      const segLen = 40, segRad = 24, length = 2.4, radius = 0.14;
      const geo = new THREE.CylinderGeometry(radius, radius, length, segRad, segLen, true);
      geo.rotateZ(Math.PI / 2); // Align along X-axis: [-1.2, +1.2]

      const posAttr = geo.attributes.position;
      const basePos = new Float32Array(posAttr.array.length);
      basePos.set(posAttr.array);
      procRainBaseData = { basePos, radius, length };
      procRainGeo = geo;

      const mat = new THREE.MeshStandardMaterial({
        color: 0x1e2530,
        roughness: 0.36,
        metalness: 0.06,
        side: THREE.DoubleSide,
      });
      const pipeMesh = new THREE.Mesh(geo, mat);
      pipeMesh.name = "PROC_RAIN_PIPE_BODY";
      pipeMesh.castShadow = true;
      pipeMesh.receiveShadow = true;
      root.add(pipeMesh);

      // Fixed inlet & outlet rigid collars so ends stay anchored cleanly
      const collarMat = new THREE.MeshStandardMaterial({ color: 0x1e9fd8, roughness: 0.32, metalness: 0.15 });
      const collarGeo = new THREE.CylinderGeometry(radius * 1.12, radius * 1.12, 0.09, 24);
      collarGeo.rotateZ(Math.PI / 2);
      const cIn = new THREE.Mesh(collarGeo, collarMat);
      cIn.position.set(-length * 0.5, 0, 0);
      cIn.name = "INLET";
      const cOut = new THREE.Mesh(collarGeo, collarMat);
      cOut.position.set(length * 0.5, 0, 0);
      cOut.name = "OUTLET";
      root.add(cIn, cOut);

      // Laser-punched blue stripe indicator along top
      const stripeGeo = new THREE.BoxGeometry(length - 0.14, 0.012, 0.025);
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.name = "PROC_LASER_STRIPE";
      stripe.position.set(0, radius * 0.96, 0);
      root.add(stripe);

      procRainPipe = root;
      updateRainPipeExpansion(cfg.pipeExpansion);
      return root;
    }

    function updateRainPipeExpansion(expansion01) {
      cfg.pipeExpansion = Math.max(0, Math.min(1, expansion01));
      if (!procRainGeo || !procRainBaseData) return;
      const { basePos, radius, length } = procRainBaseData;
      const arr = procRainGeo.attributes.position.array;

      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePos[i];
        const by = basePos[i + 1];
        const bz = basePos[i + 2];

        // Progressive inflation wave from inlet (-L/2) to outlet (+L/2)!
        const u = (bx + length * 0.5) / length;
        const wave = Math.max(0, Math.min(1, cfg.pipeExpansion * 1.35 - u * 0.35));
        const smooth = wave * wave * (3 - 2 * wave);

        // Anchor the extreme ends gently to the rigid collars while body expands flat <-> round
        const endMask = Math.min(1, Math.min(u, 1 - u) * 14);
        const eff = endMask * smooth + (1 - endMask) * 0.85;

        // Flat layflat ribbon: Y collapses to ~10% height, Z widens to ~145% (conserves perimeter!)
        const sy = 0.10 + eff * 0.90;
        const sz = 1.45 - eff * 0.45;

        arr[i] = bx; // length stays fixed!
        arr[i + 1] = by * sy;
        arr[i + 2] = bz * sz;
      }
      procRainGeo.attributes.position.needsUpdate = true;
      procRainGeo.computeVertexNormals();

      const stripe = procRainPipe && procRainPipe.getObjectByName("PROC_LASER_STRIPE");
      if (stripe) {
        const effMid = 0.10 + cfg.pipeExpansion * 0.90;
        stripe.position.y = radius * effMid * 0.98;
      }
    }

    function update(dt) {
      animTime += dt * Math.max(0.05, cfg.speed);
      if (flowTex) flowTex.offset.x -= dt * 0.9 * cfg.speed * cfg.flowDir * (0.65 + cfg.pressure * 0.8);

      // Update internal moving particles
      if (internalParticles && activePathCurve) {
        const offsets = internalParticles.userData.offsets;
        const arr = internalParticles.geometry.attributes.position.array;
        const tmp = new THREE.Vector3();
        for (let i = 0; i < offsets.length; i++) {
          let t = (offsets[i] + animTime * 0.38 * cfg.flowDir) % 1;
          if (t < 0) t += 1;
          activePathCurve.getPointAt(t, tmp);
          arr[i * 3] = tmp.x;
          arr[i * 3 + 1] = tmp.y;
          arr[i * 3 + 2] = tmp.z;
        }
        internalParticles.geometry.attributes.position.needsUpdate = true;
      }

      // Pulse pressure ring at inlet
      if (pressureGlow) {
        const pScale = 0.92 + Math.sin(animTime * (3 + cfg.pressure * 6)) * (0.12 + cfg.pressure * 0.2);
        pressureGlow.scale.setScalar(pScale);
      }

      // Update discharge particles
      if (dischargePoints && dischargeMeta) {
        const { fx, count, seeds, origin, dir, scale } = dischargeMeta;
        const arr = dischargePoints.geometry.attributes.position.array;
        const spreadRad = THREE.MathUtils.degToRad(cfg.sprayAngleDeg);
        const radDist = cfg.sprayRadius * scale * 0.82 * (0.55 + cfg.pressure * 0.65);

        for (let i = 0; i < count; i++) {
          const age = (seeds[i * 4 + 0] + animTime * 0.55 * seeds[i * 4 + 3]) % 1;
          const a = seeds[i * 4 + 1];
          const j = seeds[i * 4 + 2];

          if (fx === "fog_4way") {
            const dist = age * radDist * 0.92 * j;
            const spread = age * Math.tan(spreadRad) * scale * 0.42;
            arr[i * 3] = origin.x + Math.cos(a) * dist;
            arr[i * 3 + 1] = origin.y - age * age * scale * 0.26 + Math.sin(animTime + i) * 0.015;
            arr[i * 3 + 2] = origin.z + Math.sin(a) * dist + Math.cos(animTime * 0.8 + i) * spread * 0.2;
          } else if (fx === "rain_pipe_jets") {
            const active = cfg.pipeExpansion > 0.25 ? 1 : 0;
            const power = Math.max(0, (cfg.pipeExpansion - 0.25) / 0.75);
            const h = Math.sin(age * Math.PI) * radDist * 0.95 * power * active;
            arr[i * 3] = a; // stored hx
            arr[i * 3 + 1] = 0.14 + h;
            arr[i * 3 + 2] = j * age * radDist * 0.95 * power * active;
          } else if (fx === "drip_drops") {
            arr[i * 3] = origin.x + Math.cos(a) * 0.02;
            arr[i * 3 + 1] = origin.y - age * age * scale * 1.15;
            arr[i * 3 + 2] = origin.z + Math.sin(a) * 0.02;
          } else if (fx === "spray_radial") {
            const dist = age * radDist;
            const lift = Math.sin(age * Math.PI) * scale * 0.26 * Math.sin(spreadRad + 0.3);
            arr[i * 3] = origin.x + Math.cos(a) * dist;
            arr[i * 3 + 1] = origin.y + lift - age * age * scale * 0.32;
            arr[i * 3 + 2] = origin.z + Math.sin(a) * dist;
          } else {
            // Directional impact spray jet
            const d = dir || new THREE.Vector3(0.85, 0.5, 0).normalize();
            const cone = Math.sin(spreadRad) * age * scale * 0.38;
            const p = origin.clone().addScaledVector(d, age * radDist);
            arr[i * 3] = p.x + Math.cos(a) * cone * 0.3;
            arr[i * 3 + 1] = p.y - age * age * radDist * 0.42 + j * cone * 0.45;
            arr[i * 3 + 2] = p.z + Math.sin(a) * cone;
          }
        }
        dischargePoints.geometry.attributes.position.needsUpdate = true;
      }
    }

    return {
      group,
      config: cfg,
      rebuildForProduct,
      buildProceduralRainPipe,
      updateRainPipeExpansion,
      clearFX,
      update,
      setVisible: (v) => { group.visible = v; },
    };
  };
})(window);
