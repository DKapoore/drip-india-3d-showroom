/* =========================================================================
   Kapoore Art 3D Product Animation & Irrigation Visualization Studio
   Master Integration Layer — connects all modular engines cleanly to the
   existing viewer via window.KAViewerBridge without breaking legacy code.
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;
  const $ = (id) => document.getElementById(id);

  let bridge = null;
  let waterFX = null;
  let dripTape = null;
  let lapetaRoll = null;
  let rainPipeRoll = null;
  let cutaway = null;
  let assembly = null;
  let connSim = null;
  let farmScene = null;
  let gizmo = null;
  let library = null;

  let activeProductMeta = null;
  let activePreset = null;
  let activeMarkers = null;
  let sceneEntries = []; // [{ id, meta, root }] for multi-product scene!
  let selectedEntryId = null;

  // Live animation state synchronized with master timeline
  let animState = {
    pipeExpansionMode: "manual", // manual | animate_0_to_1
    dripTapeRollMode: "manual",  // manual | animate_0_to_1 | animate_1_to_0
    lapetaRollMode: "manual",    // manual | animate_0_to_1 | animate_1_to_0
    rainPipeRollMode: "manual",  // manual | animate_0_to_1 | animate_unroll_inflate_spray
    assemblyMode: "manual",      // manual | animate_0_to_1 | animate_1_to_0
    connAnimMode: "manual",      // manual | animate
    playingPreset: false,
    presetTime: 0,
    presetDur: 10,
  };

  // Performance monitor during recording
  let frameTimes = [];
  let lastPerfWarnTs = 0;

  function showVizBadge(text) {
    const el = $("vizBadge");
    if (!el) return;
    if (!text) {
      el.classList.remove("show");
      return;
    }
    el.textContent = text;
    el.classList.add("show");
  }

  function showPerfWarning(text) {
    const el = $("perfWarning");
    if (!el) return;
    if (!text) { el.classList.remove("show"); return; }
    el.textContent = text;
    el.classList.add("show");
  }

  function updateMultiTracksUI(t, dur) {
    const pct = Math.max(0, Math.min(100, (t / Math.max(0.1, dur)) * 100));
    ["headWater", "headProd", "headAsm", "headCut"].forEach((id) => {
      const h = $(id);
      if (h) h.style.left = pct + "%";
    });
    const fw = $("fillWater");
    if (fw) fw.style.width = waterFX && waterFX.config.mode !== "off" ? "100%" : "0%";
    const fp = $("fillProd");
    if (fp) fp.style.width = animState.pipeExpansionMode !== "manual" || animState.lapetaRollMode !== "manual" || animState.rainPipeRollMode !== "manual" || (farmScene && farmScene.isVisible()) ? "100%" : "0%";
    const fa = $("fillAsm");
    if (fa) fa.style.width = animState.assemblyMode !== "manual" || (assembly && assembly.getProgress() > 0.01) ? "100%" : "0%";
    const fc = $("fillCut");
    if (fc) fc.style.width = cutaway && cutaway.config.mode !== "normal" ? "100%" : "0%";
  }

  function updateProductInfoBadge() {
    if (!activeProductMeta) {
      showVizBadge("");
      return;
    }
    const notes = [];
    if (waterFX && waterFX.config.mode !== "off" && !activeProductMeta.hasInternalGeometry && activeProductMeta.waterFlow && activeProductMeta.waterFlow.mode !== "procedural") {
      notes.push("Illustrative internal flow overlay");
    }
    if (cutaway && cutaway.config.mode !== "normal" && !activeProductMeta.hasInternalGeometry) {
      notes.push("Cutaway overlay (solid GLB)");
    }
    if (assembly && assembly.getProgress() > 0.02 && assembly.isIllustrative()) {
      notes.push("Illustrative assembly");
    }
    if (farmScene && farmScene.isVisible()) {
      notes.push("Demo farm layout");
    }
    showVizBadge(notes.length ? "ℹ " + notes.join(" · ") : "");
  }

  function buildCameraPathForPreset(pathId, dur) {
    if (!bridge || !pathId) return;
    const presetMap = {
      orbit_360: [["front", 0], ["right", 0.25], ["back", 0.5], ["left", 0.75], ["front", 1.0]],
      closeup_wide: [["closeup", 0], ["right30", 0.45], ["hero", 1.0]],
      inlet_to_outlet: [["left45", 0], ["front", 0.35], ["closeup", 0.65], ["right45", 1.0]],
      side_tracking: [["left", 0], ["left30", 0.33], ["right30", 0.66], ["right", 1.0]],
      front_to_back: [["front", 0], ["right45", 0.35], ["back", 0.75], ["hero", 1.0]],
      iso_showcase: [["right45", 0], ["top", 0.5], ["left45", 1.0]],
      farm_overview: [["top", 0], ["right45", 0.5], ["hero", 1.0]],
      ground_farm: [["left", 0], ["front", 0.4], ["right45", 0.75], ["hero", 1.0]],
    };
    const steps = presetMap[pathId] || presetMap.orbit_360;
    bridge.setTimelineKeyframesFromPresets(steps, dur);
  }

  function refreshWaterFX() {
    if (!waterFX || !bridge) return;
    const pg = bridge.getProductGroup();
    const res = waterFX.rebuildForProduct(activeProductMeta, pg, activeMarkers);
    updateProductInfoBadge();
    return res;
  }

  function applyCutawayMode(mode) {
    if (!cutaway || !bridge) return;
    cutaway.config.mode = mode;
    cutaway.apply(bridge.getProductGroup());
    document.querySelectorAll("[data-cutmode]").forEach((b) => b.classList.toggle("active", b.dataset.cutmode === mode));
    updateProductInfoBadge();
  }

  function renderSceneEntriesList() {
    const el = $("sceneObjectsList");
    if (!el) return;
    el.innerHTML = "";
    if (sceneEntries.length === 0) {
      el.innerHTML = `<div class="sub">Active built-in demo model</div>`;
      return;
    }
    sceneEntries.forEach((en) => {
      const row = document.createElement("div");
      row.className = "scene-item" + (en.id === selectedEntryId ? " active" : "");
      row.innerHTML = `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${en.meta.productName}</span>
        <button class="prod-mini" data-rm="${en.id}" title="Remove from scene">✕</button>`;
      row.onclick = () => {
        selectedEntryId = en.id;
        activeProductMeta = en.meta;
        renderSceneEntriesList();
        if (bridge) bridge.showToast("Selected: " + en.meta.productName);
      };
      row.querySelector("[data-rm]").onclick = (e) => {
        e.stopPropagation();
        if (sceneEntries.length <= 1) {
          if (bridge) bridge.showToast("Keep at least 1 product in scene (use Reset for built-in).");
          return;
        }
        KAStudio.disposeTree(en.root);
        if (en.root.parent) en.root.parent.remove(en.root);
        sceneEntries = sceneEntries.filter((x) => x.id !== en.id);
        if (selectedEntryId === en.id) {
          selectedEntryId = sceneEntries[0].id;
          activeProductMeta = sceneEntries[0].meta;
        }
        renderSceneEntriesList();
        refreshWaterFX();
      };
      el.appendChild(row);
    });
  }

  function syncActiveProductHooks(meta, root, addMode) {
    activeProductMeta = meta;
    activeMarkers = root ? KAStudio.inspectGLBMarkers(root) : null;
    if (root && !addMode) {
      const id = "entry_" + Date.now();
      sceneEntries = [{ id, meta, root }];
      selectedEntryId = id;
    } else if (root && addMode) {
      const id = "entry_" + Date.now() + "_" + Math.floor(Math.random() * 999);
      sceneEntries.push({ id, meta, root });
      selectedEntryId = id;
    }
    renderSceneEntriesList();

    // Update Assembly UI honesty note
    const asmInfo = assembly.bindProduct(bridge.getProductGroup(), activeMarkers);
    const asmStatus = $("asmStatus");
    if (asmStatus) {
      asmStatus.className = "status-box " + (asmInfo.isIllustrative ? "warn" : "ok");
      asmStatus.textContent = asmInfo.isIllustrative
        ? (asmInfo.count >= 2
            ? `Partial multi-node GLB (${asmInfo.count} nodes) — exploded motion is illustrative.`
            : "Single merged GLB mesh — illustrative guide rings shown (original geometry never split).")
        : `Real multi-part hierarchy detected (${asmInfo.count} components).`;
    }

    // Update GLB marker note
    const mkStatus = $("markerStatus");
    if (mkStatus) {
      if (activeMarkers && activeMarkers.hasStandardMarkers) {
        mkStatus.className = "status-box ok";
        mkStatus.textContent = `Standard GLB markers detected: ${activeMarkers.nodeNames.slice(0, 5).join(", ")}`;
      } else {
        mkStatus.className = "status-box";
        mkStatus.textContent = `No INLET/OUTLET markers in GLB — using manifest metadata / illustrative overlay.`;
      }
    }

    // Sync spray sliders from metadata
    if (meta && meta.waterFlow) {
      if (meta.waterFlow.sprayAngleDeg) {
        waterFX.config.sprayAngleDeg = meta.waterFlow.sprayAngleDeg;
        if ($("stSprayAngle")) $("stSprayAngle").value = meta.waterFlow.sprayAngleDeg;
        if ($("valSprayAngle")) $("valSprayAngle").textContent = meta.waterFlow.sprayAngleDeg + "°";
      }
      if (meta.waterFlow.sprayRadius) {
        waterFX.config.sprayRadius = meta.waterFlow.sprayRadius;
      }
    }

    if (cutaway.config.mode !== "normal") cutaway.apply(bridge.getProductGroup());
    refreshWaterFX();
    library.renderList();
  }

  async function loadProductFromLibrary(prod, localFile, addMode) {
    if (!prod) return;
    if (prod.modelFile && prod.modelFile.startsWith("PROCEDURAL:rain_pipe")) {
      const pipe = waterFX.buildProceduralRainPipe();
      // Use the live deformable mesh directly so cross-section vertex morph works!
      bridge.replaceWithObject3D(pipe, prod.productName, false);
      syncActiveProductHooks(prod, pipe, false);
      waterFX.config.mode = "rain_expand";
      if ($("stWaterMode")) $("stWaterMode").value = "rain_expand";
      waterFX.updateRainPipeExpansion(0.65);
      refreshWaterFX();
      bridge.showToast("Loaded Procedural Rain/Lapeta Pipe — try Pipe Expansion preset!");
      return;
    }

    if (prod.modelFile && prod.modelFile.startsWith("PROCEDURAL:drip_tape_bundle")) {
      const bundleObj = dripTape.buildSceneObject();
      bridge.replaceWithObject3D(bundleObj, prod.productName, false);
      syncActiveProductHooks(prod, bundleObj, false);
      waterFX.config.mode = "off";
      if ($("stWaterMode")) $("stWaterMode").value = "off";
      refreshWaterFX();
      bridge.showToast("Interactive Drip Tape Bundle loaded — drag Roll/Unroll, Size, Spacing & LPH!");
      return;
    }

    if (prod.modelFile && prod.modelFile.startsWith("PROCEDURAL:lapeta_roll")) {
      const rollObj = lapetaRoll.buildSceneObject();
      bridge.replaceWithObject3D(rollObj, prod.productName, false);
      syncActiveProductHooks(prod, rollObj, false);
      waterFX.config.mode = "off";
      if ($("stWaterMode")) $("stWaterMode").value = "off";
      refreshWaterFX();
      bridge.showToast("Interactive Lapeta Pipe Roll loaded — roll spins in place while unrolling forward!");
      return;
    }

    if (prod.modelFile && prod.modelFile.startsWith("PROCEDURAL:rain_pipe_roll")) {
      const rpObj = rainPipeRoll.buildSceneObject();
      bridge.replaceWithObject3D(rpObj, prod.productName, false);
      syncActiveProductHooks(prod, rpObj, false);
      waterFX.config.mode = "off";
      if ($("stWaterMode")) $("stWaterMode").value = "off";
      refreshWaterFX();
      bridge.showToast("Rain Pipe 40mm loaded — unroll flat (no spray), then inflate for rain spray!");
      return;
    }

    // 1. If user linked/imported local File object -> parse offline cleanly!
    if (localFile) {
      bridge.loadGLBFile(localFile, addMode, (loadedRoot) => {
        syncActiveProductHooks(prod, loadedRoot, addMode);
      });
      return;
    }

    // 2. If running via HTTP server -> fetch directly from 03_Textured_GLB/!
    if (location.protocol !== "file:") {
      const url = KAStudio.data.modelsBasePath + prod.modelFile;
      bridge.showToast("Loading " + prod.productName + "…", 2500);
      const loader = new THREE.GLTFLoader();
      loader.load(
        url,
        (gltf) => {
          bridge.replaceWithObject3D(gltf.scene, prod.modelFile, addMode);
          syncActiveProductHooks(prod, gltf.scene, addMode);
        },
        undefined,
        () => {
          bridge.showToast("Could not load " + url + " — link file via Scan Folder / Import.");
        }
      );
      return;
    }

    // 3. Running directly via file:// without File linked yet -> prompt user cleanly!
    bridge.showToast(`Click "📂 Scan Folder" or "➕ Multi-GLB" to link ${prod.modelFile} (offline browser security).`, 3600);
    const inp = $("multiModelInput");
    if (inp) inp.click();
  }

  function applyAnimationPreset(presetId, autoPlay) {
    const p = KAStudio.getPresetById(presetId);
    if (!p) return;
    activePreset = p;
    animState.presetDur = p.duration || 10;
    animState.presetTime = 0;

    document.querySelectorAll(".anim-preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.presetid === presetId));

    // If Pipe Expansion chosen & current model isn't Rain Pipe, auto-load Procedural Rain Pipe!
    if (p.id === "pipe_expansion" && (!activeProductMeta || activeProductMeta.productId !== "proc_rain_pipe")) {
      const rain = KAStudio.getProductById("proc_rain_pipe");
      if (rain) loadProductFromLibrary(rain, null, false);
    }

    // If Drip Tape Roll/Unroll chosen, auto-load Interactive Drip Tape Bundle!
    if (p.id === "drip_tape_unroll" && (!activeProductMeta || activeProductMeta.productId !== "proc_drip_tape_bundle")) {
      const tape = KAStudio.getProductById("proc_drip_tape_bundle");
      if (tape) loadProductFromLibrary(tape, null, false);
    }

    // If Lapeta Pipe In-Place Unroll chosen, auto-load Interactive Lapeta Pipe Roll!
    if (p.id === "lapeta_in_place_unroll" && (!activeProductMeta || activeProductMeta.productId !== "proc_lapeta_roll")) {
      const lp = KAStudio.getProductById("proc_lapeta_roll");
      if (lp) loadProductFromLibrary(lp, null, false);
    }

    // If Rain Pipe 40mm Unroll + Rain Spray chosen, auto-load Interactive Rain Pipe Roll!
    if (p.id === "rain_pipe_roll_spray" && (!activeProductMeta || activeProductMeta.productId !== "proc_rain_pipe_roll")) {
      const rp = KAStudio.getProductById("proc_rain_pipe_roll");
      if (rp) loadProductFromLibrary(rp, null, false);
    }

    // Apply Water FX
    waterFX.config.mode = p.waterFx || "off";
    if ($("stWaterMode")) $("stWaterMode").value = waterFX.config.mode;

    // Apply Cutaway
    applyCutawayMode(p.cutaway || "normal");

    // Apply Farm Scene
    farmScene.setVisible(!!p.farm);
    if ($("toggleFarmScene")) $("toggleFarmScene").classList.toggle("on", !!p.farm);

    // Apply Connection Simulator for preset 11
    if (p.id === "product_connection") {
      const pa = KAStudio.getProductById($("connProdA").value);
      const pb = KAStudio.getProductById($("connProdB").value);
      const res = connSim.setupPair(pa, pb);
      updateConnStatus(res);
      animState.connAnimMode = "animate";
    } else {
      connSim.hide();
      animState.connAnimMode = "manual";
    }

    // Animated tracks
    animState.pipeExpansionMode = p.pipeExpansion === "animate_0_to_1" ? "animate_0_to_1" : "manual";
    animState.dripTapeRollMode = p.dripTapeRoll === "animate_0_to_1" ? "animate_0_to_1" : "manual";
    animState.lapetaRollMode = p.lapetaUnroll === "animate_0_to_1" ? "animate_0_to_1" : "manual";
    animState.rainPipeRollMode = p.rainPipeRoll === "animate_unroll_inflate_spray" ? "animate_unroll_inflate_spray" : "manual";
    animState.assemblyMode = (p.assembly === "animate_0_to_1" || p.assembly === "animate_1_to_0") ? p.assembly : "manual";
    if (animState.assemblyMode === "manual") assembly.reset();

    // Sync camera timeline duration + path + loop
    if ($("tlTotalDur")) $("tlTotalDur").value = animState.presetDur.toFixed(1);
    bridge.setTimelineLoop(!!p.loop);
    buildCameraPathForPreset(p.cameraPath, animState.presetDur);
    refreshWaterFX();
    updateMultiTracksUI(0, animState.presetDur);
    updateProductInfoBadge();
    bridge.showToast(`Preset loaded: ${p.name}`);

    if (autoPlay) {
      bridge.startTimelinePlayback(false);
    }
  }

  function updateConnStatus(res) {
    const el = $("connStatus");
    if (!el || !res) return;
    el.className = "status-box " + (res.ok ? "ok" : "err");
    el.textContent = res.reason;
  }

  function renderPresetList() {
    const box = $("animPresetList");
    if (!box) return;
    box.innerHTML = "";
    (KAStudio.data.presets || []).forEach((p) => {
      const b = document.createElement("button");
      b.className = "anim-preset-btn" + (activePreset && activePreset.id === p.id ? " active" : "");
      b.dataset.presetid = p.id;
      b.innerHTML = `<span>${p.name}</span><small>${p.duration}s · ${p.desc}</small>`;
      b.onclick = () => applyAnimationPreset(p.id, true);
      box.appendChild(b);
    });
  }

  function populateConnectionDropdowns() {
    const selA = $("connProdA"), selB = $("connProdB"), selQuick = $("connQuickPair");
    if (!selA || !selB) return;
    const prods = library.allProducts();
    selA.innerHTML = ""; selB.innerHTML = "";
    prods.forEach((p, i) => {
      const oa = document.createElement("option");
      oa.value = p.productId; oa.textContent = `${p.productName} (${p.connectorType})`;
      const ob = oa.cloneNode(true);
      if (i === 4) oa.selected = true;
      if (i === 5) ob.selected = true;
      selA.appendChild(oa); selB.appendChild(ob);
    });
    if (selQuick) {
      selQuick.innerHTML = `<option value="">— Quick Compatible Pairs —</option>`;
      (KAStudio.data.connectionRules.quickPairs || []).forEach((qp, idx) => {
        const o = document.createElement("option");
        o.value = String(idx); o.textContent = qp.label;
        selQuick.appendChild(o);
      });
      selQuick.onchange = () => {
        const qp = (KAStudio.data.connectionRules.quickPairs || [])[parseInt(selQuick.value, 10)];
        if (!qp) return;
        selA.value = qp.a; selB.value = qp.b;
        const pa = KAStudio.getProductById(qp.a);
        const pb = KAStudio.getProductById(qp.b);
        updateConnStatus(connSim.setupPair(pa, pb));
        animState.connAnimMode = "animate";
      };
    }
  }

  /* -------------------------------------------------------------------
     PROJECT SAVE & LOAD (Portable JSON!)
     ------------------------------------------------------------------- */
  function saveProjectJSON() {
    const pg = bridge.getProductGroup();
    const project = {
      projectVersion: "2.0.0",
      projectName: "Kapoore Art Irrigation Project",
      savedAt: new Date().toISOString(),
      activeProductId: activeProductMeta ? activeProductMeta.productId : null,
      activeModelFile: activeProductMeta ? activeProductMeta.modelFile : null,
      productTransform: pg ? {
        pos: [pg.position.x, pg.position.y, pg.position.z],
        rot: [pg.rotation.x, pg.rotation.y, pg.rotation.z],
        scale: pg.scale.x,
      } : null,
      activePresetId: activePreset ? activePreset.id : null,
      duration: parseFloat($("tlTotalDur").value) || 8,
      water: { ...waterFX.config },
      cutaway: { ...cutaway.config },
      assemblyProgress: assembly.getProgress(),
      farm: { enabled: farmScene.isVisible(), source: farmScene.getSource() },
      viewerState: bridge.exportViewerState(),
    };
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `kapoore-art-project-${Date.now()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    bridge.showToast("Project saved as JSON!");
  }

  function loadProjectJSON(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const proj = JSON.parse(reader.result);
        if (proj.viewerState) bridge.importViewerState(proj.viewerState);
        if (proj.water) Object.assign(waterFX.config, proj.water);
        if (proj.cutaway) {
          Object.assign(cutaway.config, proj.cutaway);
          applyCutawayMode(cutaway.config.mode);
        }
        if (proj.farm) {
          farmScene.setVisible(!!proj.farm.enabled);
          farmScene.setSource(proj.farm.source || "well");
          if ($("toggleFarmScene")) $("toggleFarmScene").classList.toggle("on", !!proj.farm.enabled);
          if ($("farmSourceSelect")) $("farmSourceSelect").value = proj.farm.source || "well";
        }
        if (typeof proj.assemblyProgress === "number") assembly.setProgress(proj.assemblyProgress);
        if (proj.duration && $("tlTotalDur")) $("tlTotalDur").value = Number(proj.duration).toFixed(1);
        if (proj.activeProductId) {
          const prod = KAStudio.getProductById(proj.activeProductId);
          if (prod) {
            const localF = library.getFileForProduct(prod);
            if (!localF && location.protocol === "file:" && !prod.modelFile.startsWith("PROCEDURAL:")) {
              bridge.showToast(`Missing linked asset: ${prod.modelFile} — click Scan Folder or Import GLB.`, 4000);
            } else {
              loadProductFromLibrary(prod, localF, false);
            }
          }
        }
        refreshWaterFX();
        bridge.showToast("Project loaded: " + (proj.projectName || "Studio Project"));
      } catch (e) {
        alert("Invalid project JSON file.");
      }
    };
    reader.readAsText(file);
  }

  /* -------------------------------------------------------------------
     BIND ALL STUDIO UI TABS & CONTROLS
     ------------------------------------------------------------------- */
  function bindTabs() {
    document.querySelectorAll(".st-tab").forEach((tab) => {
      tab.onclick = () => {
        const target = tab.dataset.tab;
        document.querySelectorAll(".st-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.dataset.pane === target));
      };
    });
  }

  function bindControls() {
    bindTabs();

    // Header buttons
    if ($("btnSaveProject")) $("btnSaveProject").onclick = saveProjectJSON;
    if ($("btnLoadProject")) $("btnLoadProject").onclick = () => $("projectInput").click();
    if ($("projectInput")) {
      $("projectInput").onchange = (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) loadProjectJSON(f);
        e.target.value = "";
      };
    }

    // Library controls
    if ($("btnScanFolder")) $("btnScanFolder").onclick = () => library.scanFolder();
    if ($("btnImportMultiGLB")) $("btnImportMultiGLB").onclick = () => $("multiModelInput").click();
    if ($("multiModelInput")) {
      $("multiModelInput").onchange = (e) => {
        library.importFiles(e.target.files);
        populateConnectionDropdowns();
        e.target.value = "";
      };
    }
    if ($("libSearch")) $("libSearch").oninput = (e) => library.setSearch(e.target.value);

    // Drag & drop GLB files anywhere onto viewport!
    const stageWrap = $("stageWrap");
    if (stageWrap) {
      stageWrap.addEventListener("dragover", (e) => { e.preventDefault(); });
      stageWrap.addEventListener("drop", (e) => {
        const files = e.dataTransfer && e.dataTransfer.files;
        if (!files || !files.length) return;
        const glbs = Array.from(files).filter((f) => /\.(glb|gltf)$/i.test(f.name));
        if (!glbs.length) return;
        e.preventDefault();
        library.importFiles(glbs);
        bridge.loadGLBFile(glbs[0], false, (root) => {
          const prod = library.allProducts().find((p) => (p.modelFile || "").toLowerCase() === glbs[0].name.toLowerCase());
          if (prod) syncActiveProductHooks(prod, root, false);
        });
      });
    }

    // Gizmo buttons
    document.querySelectorAll("[data-gzview]").forEach((b) => {
      b.onclick = () => {
        const v = b.dataset.gzview;
        if (v === "resetRot") {
          const pg = bridge.getProductGroup();
          if (pg) { pg.rotation.set(0, 0, 0); gizmo && gizmo.draw(); }
          bridge.showToast("Product rotation reset");
        } else if (v === "focus") {
          bridge.frameProduct();
        } else if (v === "zoomIn") {
          bridge.zoomCamera(0.82);
        } else if (v === "zoomOut") {
          bridge.zoomCamera(1.22);
        } else {
          bridge.goToPreset(v);
        }
      };
    });

    // Water FX controls
    if ($("stWaterMode")) $("stWaterMode").onchange = (e) => { waterFX.config.mode = e.target.value; refreshWaterFX(); };
    if ($("stWaterSpeed")) $("stWaterSpeed").oninput = (e) => { waterFX.config.speed = parseFloat(e.target.value); $("valWaterSpeed").textContent = waterFX.config.speed.toFixed(1) + "×"; };
    if ($("stWaterColor")) $("stWaterColor").oninput = (e) => { waterFX.config.color = e.target.value; refreshWaterFX(); };
    if ($("stWaterOpacity")) $("stWaterOpacity").oninput = (e) => { waterFX.config.opacity = parseFloat(e.target.value); $("valWaterOpacity").textContent = Math.round(waterFX.config.opacity * 100) + "%"; refreshWaterFX(); };
    if ($("stPressure")) $("stPressure").oninput = (e) => {
      waterFX.config.pressure = parseFloat(e.target.value);
      const lbl = waterFX.config.pressure < 0.35 ? "Low" : waterFX.config.pressure < 0.72 ? "Normal" : "High";
      $("valPressure").textContent = `${lbl} (sim)`;
      refreshWaterFX();
    };
    if ($("stDensity")) $("stDensity").oninput = (e) => { waterFX.config.density = parseFloat(e.target.value); $("valDensity").textContent = waterFX.config.density.toFixed(1) + "×"; refreshWaterFX(); };
    if ($("stSprayAngle")) $("stSprayAngle").oninput = (e) => { waterFX.config.sprayAngleDeg = parseInt(e.target.value, 10); $("valSprayAngle").textContent = waterFX.config.sprayAngleDeg + "°"; refreshWaterFX(); };
    if ($("stFogDensity")) $("stFogDensity").oninput = (e) => { waterFX.config.fogDensity = parseFloat(e.target.value); $("valFogDensity").textContent = Math.round(waterFX.config.fogDensity * 100) + "%"; refreshWaterFX(); };
    if ($("stFlowDir")) $("stFlowDir").onchange = (e) => { waterFX.config.flowDir = parseInt(e.target.value, 10); };

    // Pipe expansion slider
    if ($("stPipeExpand")) {
      $("stPipeExpand").oninput = (e) => {
        animState.pipeExpansionMode = "manual";
        const val = parseFloat(e.target.value);
        $("valPipeExpand").textContent = Math.round(val * 100) + "%";
        waterFX.updateRainPipeExpansion(val);
      };
    }

    // Drip Tape Bundle Roll / Unroll + 12/16/20mm + 30-120cm + 2/4 LPH
    function ensureDripTapeLoaded() {
      if (!activeProductMeta || activeProductMeta.productId !== "proc_drip_tape_bundle") {
        const tape = KAStudio.getProductById("proc_drip_tape_bundle");
        if (tape) loadProductFromLibrary(tape, null, false);
      }
    }
    if ($("btnLoadDripTape")) $("btnLoadDripTape").onclick = () => ensureDripTapeLoaded();
    if ($("btnUnrollPlay")) $("btnUnrollPlay").onclick = () => {
      ensureDripTapeLoaded();
      animState.dripTapeRollMode = "animate_0_to_1";
      if ($("tlTotalDur")) $("tlTotalDur").value = "10.0";
      buildCameraPathForPreset("side_tracking", 10);
      bridge.startTimelinePlayback(false);
    };
    if ($("btnRollBack")) $("btnRollBack").onclick = () => {
      ensureDripTapeLoaded();
      animState.dripTapeRollMode = "animate_1_to_0";
      if ($("tlTotalDur")) $("tlTotalDur").value = "10.0";
      buildCameraPathForPreset("side_tracking", 10);
      bridge.startTimelinePlayback(false);
    };
    if ($("stDripRoll")) $("stDripRoll").oninput = (e) => {
      animState.dripTapeRollMode = "manual";
      ensureDripTapeLoaded();
      const v = parseFloat(e.target.value);
      $("valDripRoll").textContent = Math.round(v * 100) + "%";
      dripTape.setRollProgress(v);
    };
    if ($("stDripSize")) $("stDripSize").onchange = (e) => {
      dripTape.config.pipeSizeMM = parseInt(e.target.value, 10);
      dripTape.applyState();
    };
    if ($("stDripSpacing")) $("stDripSpacing").oninput = (e) => {
      dripTape.config.spacingCM = parseInt(e.target.value, 10);
      $("valDripSpacing").textContent = dripTape.config.spacingCM + " cm";
      dripTape.applyState();
    };
    if ($("stDripLPH")) $("stDripLPH").onchange = (e) => {
      dripTape.config.dischargeLPH = parseInt(e.target.value, 10);
      dripTape.applyState();
    };
    if ($("toggleDripWater")) {
      let on = true;
      $("toggleDripWater").onclick = () => {
        on = !on;
        $("toggleDripWater").classList.toggle("on", on);
        dripTape.config.waterOn = on;
        dripTape.applyState();
      };
    }

    // Lapeta Pipe In-Place Roll / Unroll + Flat -> Round Inflation
    function ensureLapetaLoaded() {
      if (!activeProductMeta || activeProductMeta.productId !== "proc_lapeta_roll") {
        const lp = KAStudio.getProductById("proc_lapeta_roll");
        if (lp) loadProductFromLibrary(lp, null, false);
      }
    }
    if ($("btnLoadLapeta")) $("btnLoadLapeta").onclick = () => ensureLapetaLoaded();
    if ($("btnLapetaUnroll")) $("btnLapetaUnroll").onclick = () => {
      ensureLapetaLoaded();
      animState.lapetaRollMode = "animate_0_to_1";
      if ($("tlTotalDur")) $("tlTotalDur").value = "10.0";
      buildCameraPathForPreset("side_tracking", 10);
      bridge.startTimelinePlayback(false);
    };
    if ($("btnLapetaRoll")) $("btnLapetaRoll").onclick = () => {
      ensureLapetaLoaded();
      animState.lapetaRollMode = "animate_1_to_0";
      if ($("tlTotalDur")) $("tlTotalDur").value = "10.0";
      buildCameraPathForPreset("side_tracking", 10);
      bridge.startTimelinePlayback(false);
    };
    if ($("stLapetaUnroll")) $("stLapetaUnroll").oninput = (e) => {
      animState.lapetaRollMode = "manual";
      ensureLapetaLoaded();
      const v = parseFloat(e.target.value);
      if ($("valLapetaUnroll")) $("valLapetaUnroll").textContent = Math.round(v * 100) + "%";
      lapetaRoll.setUnroll(v);
    };
    if ($("stLapetaInflate")) $("stLapetaInflate").oninput = (e) => {
      ensureLapetaLoaded();
      const v = parseFloat(e.target.value);
      if ($("valLapetaInflate")) $("valLapetaInflate").textContent = Math.round(v * 100) + "%";
      lapetaRoll.setInflate(v);
    };

    // Rain Pipe 40mm: Roll / Unroll + Pressure Inflation + Micro-Hole Spray (NO spray while flat!)
    function ensureRainRollLoaded() {
      if (!activeProductMeta || activeProductMeta.productId !== "proc_rain_pipe_roll") {
        const rp = KAStudio.getProductById("proc_rain_pipe_roll");
        if (rp) loadProductFromLibrary(rp, null, false);
      }
    }
    if ($("btnLoadRainRoll")) $("btnLoadRainRoll").onclick = () => ensureRainRollLoaded();
    if ($("btnRainRollUnroll")) $("btnRainRollUnroll").onclick = () => {
      ensureRainRollLoaded();
      rainPipeRoll.setInflate(0);
      if ($("stRainInflate")) $("stRainInflate").value = "0";
      if ($("valRainInflate")) $("valRainInflate").textContent = "0%";
      animState.rainPipeRollMode = "animate_0_to_1";
      if ($("tlTotalDur")) $("tlTotalDur").value = "10.0";
      buildCameraPathForPreset("side_tracking", 10);
      bridge.startTimelinePlayback(false);
    };
    if ($("btnRainRollDemo")) $("btnRainRollDemo").onclick = () => {
      ensureRainRollLoaded();
      rainPipeRoll.setSprayOn(true);
      if ($("toggleRainSpray")) $("toggleRainSpray").classList.add("on");
      animState.rainPipeRollMode = "animate_unroll_inflate_spray";
      if ($("tlTotalDur")) $("tlTotalDur").value = "14.0";
      buildCameraPathForPreset("side_tracking", 14);
      bridge.startTimelinePlayback(false);
    };
    if ($("stRainUnroll")) $("stRainUnroll").oninput = (e) => {
      animState.rainPipeRollMode = "manual";
      ensureRainRollLoaded();
      const v = parseFloat(e.target.value);
      if ($("valRainUnroll")) $("valRainUnroll").textContent = Math.round(v * 100) + "%";
      rainPipeRoll.setUnroll(v);
    };
    if ($("stRainInflate")) $("stRainInflate").oninput = (e) => {
      animState.rainPipeRollMode = "manual";
      ensureRainRollLoaded();
      const v = parseFloat(e.target.value);
      if ($("valRainInflate")) $("valRainInflate").textContent = Math.round(v * 100) + "%";
      rainPipeRoll.setInflate(v);
    };
    if ($("toggleRainSpray")) {
      let on = true;
      $("toggleRainSpray").onclick = () => {
        on = !on;
        $("toggleRainSpray").classList.toggle("on", on);
        rainPipeRoll.setSprayOn(on);
      };
    }

    // Cutaway controls
    document.querySelectorAll("[data-cutmode]").forEach((b) => {
      b.onclick = () => applyCutawayMode(b.dataset.cutmode);
    });
    if ($("cutAxis")) $("cutAxis").onchange = (e) => { cutaway.config.axis = e.target.value; cutaway.apply(bridge.getProductGroup()); };
    if ($("cutPos")) $("cutPos").oninput = (e) => {
      cutaway.config.position = parseFloat(e.target.value);
      $("valCutPos").textContent = cutaway.config.position.toFixed(2);
      cutaway.updatePlaneFromBounds();
    };
    if ($("cutOpacity")) $("cutOpacity").oninput = (e) => {
      cutaway.config.opacity = parseFloat(e.target.value);
      $("valCutOpacity").textContent = Math.round(cutaway.config.opacity * 100) + "%";
      cutaway.apply(bridge.getProductGroup());
    };
    if ($("togglePlaneHelper")) {
      let on = false;
      $("togglePlaneHelper").onclick = () => {
        on = !on;
        $("togglePlaneHelper").classList.toggle("on", on);
        cutaway.setPlaneHelperVisible(on);
      };
    }

    // Assembly controls
    if ($("stAssembly")) {
      $("stAssembly").oninput = (e) => {
        animState.assemblyMode = "manual";
        const val = parseFloat(e.target.value);
        $("valAssembly").textContent = Math.round(val * 100) + "%";
        assembly.setProgress(val);
        updateProductInfoBadge();
      };
    }
    if ($("btnAsmPlay")) $("btnAsmPlay").onclick = () => { animState.assemblyMode = "animate_1_to_0"; bridge.startTimelinePlayback(false); };
    if ($("btnAsmExplode")) $("btnAsmExplode").onclick = () => { animState.assemblyMode = "animate_0_to_1"; bridge.startTimelinePlayback(false); };
    if ($("btnAsmReset")) $("btnAsmReset").onclick = () => { animState.assemblyMode = "manual"; assembly.reset(); if ($("stAssembly")) $("stAssembly").value = "0"; if ($("valAssembly")) $("valAssembly").textContent = "0%"; updateProductInfoBadge(); };

    // Connection Simulator
    if ($("btnConnCheck")) {
      $("btnConnCheck").onclick = () => {
        const pa = KAStudio.getProductById($("connProdA").value);
        const pb = KAStudio.getProductById($("connProdB").value);
        updateConnStatus(connSim.setupPair(pa, pb));
        animState.connAnimMode = "animate";
      };
    }
    if ($("btnConnHide")) $("btnConnHide").onclick = () => { connSim.hide(); animState.connAnimMode = "manual"; };
    if ($("connProgress")) {
      $("connProgress").oninput = (e) => {
        animState.connAnimMode = "manual";
        const v = parseFloat(e.target.value);
        $("valConnProgress").textContent = Math.round(v * 100) + "%";
        connSim.setProgress(v);
      };
    }
    if ($("connOffX")) $("connOffX").oninput = () => {
      connSim.setManualOffset(parseFloat($("connOffX").value), parseFloat($("connOffY").value), 0);
    };
    if ($("connOffY")) $("connOffY").oninput = () => {
      connSim.setManualOffset(parseFloat($("connOffX").value), parseFloat($("connOffY").value), 0);
    };

    // Farm Scene controls
    if ($("toggleFarmScene")) {
      $("toggleFarmScene").onclick = () => {
        const on = !farmScene.isVisible();
        farmScene.setVisible(on);
        $("toggleFarmScene").classList.toggle("on", on);
        updateProductInfoBadge();
      };
    }
    if ($("farmSourceSelect")) $("farmSourceSelect").onchange = (e) => farmScene.setSource(e.target.value);
    if ($("toggleFarmPipes")) {
      let on = true;
      $("toggleFarmPipes").onclick = () => { on = !on; $("toggleFarmPipes").classList.toggle("on", on); farmScene.setShowPipes(on); };
    }
    if ($("toggleFarmCrops")) {
      let on = true;
      $("toggleFarmCrops").onclick = () => { on = !on; $("toggleFarmCrops").classList.toggle("on", on); farmScene.setShowCrops(on); };
    }

    // Mobile performance mode toggle
    if ($("toggleMobilePerf")) {
      let on = KAStudio.isMobile;
      $("toggleMobilePerf").classList.toggle("on", on);
      $("toggleMobilePerf").onclick = () => {
        on = !on;
        $("toggleMobilePerf").classList.toggle("on", on);
        waterFX.config.mobilePerf = on;
        bridge.setPixelRatioCap(on ? 1.0 : 2.0);
        refreshWaterFX();
        bridge.showToast(on ? "Mobile Performance Mode ON (lower particle budget)" : "Desktop Quality Mode ON");
      };
    }
  }

  /* -------------------------------------------------------------------
     MAIN TICK (Called every frame from existing viewer animate() loop)
     ------------------------------------------------------------------- */
  let lastPerf = performance.now();
  KAStudio.onFrame = function (tlPlaying, tlPlayhead, tlTotal, isRecording, targetFps) {
    const now = performance.now();
    const dt = Math.min(0.05, (now - lastPerf) / 1000);
    lastPerf = now;

    if (waterFX) waterFX.update(dt);
    if (dripTape) dripTape.update(dt);
    if (lapetaRoll) lapetaRoll.update(dt);
    if (rainPipeRoll) rainPipeRoll.update(dt);
    if (farmScene) farmScene.update(dt);
    if (connSim) connSim.update(dt);
    if (gizmo) gizmo.draw();

    // Synchronize timeline-driven animation tracks!
    const dur = Math.max(0.5, tlTotal || animState.presetDur || 10);
    const u = Math.max(0, Math.min(1, (tlPlayhead || 0) / dur));

    if (tlPlaying) {
      if (animState.pipeExpansionMode === "animate_0_to_1") {
        const exp = Math.min(1, u * 1.25);
        waterFX.updateRainPipeExpansion(exp);
        if ($("stPipeExpand")) $("stPipeExpand").value = exp.toFixed(2);
        if ($("valPipeExpand")) $("valPipeExpand").textContent = Math.round(exp * 100) + "%";
      }
      if (dripTape && animState.dripTapeRollMode === "animate_0_to_1") {
        dripTape.setRollProgress(u);
        if ($("stDripRoll")) $("stDripRoll").value = u.toFixed(2);
        if ($("valDripRoll")) $("valDripRoll").textContent = Math.round(u * 100) + "%";
      } else if (dripTape && animState.dripTapeRollMode === "animate_1_to_0") {
        dripTape.setRollProgress(1 - u);
        if ($("stDripRoll")) $("stDripRoll").value = (1 - u).toFixed(2);
        if ($("valDripRoll")) $("valDripRoll").textContent = Math.round((1 - u) * 100) + "%";
      }
      if (lapetaRoll && animState.lapetaRollMode === "animate_0_to_1") {
        lapetaRoll.setUnroll(u);
        if ($("stLapetaUnroll")) $("stLapetaUnroll").value = u.toFixed(2);
        if ($("valLapetaUnroll")) $("valLapetaUnroll").textContent = Math.round(u * 100) + "%";
      } else if (lapetaRoll && animState.lapetaRollMode === "animate_1_to_0") {
        lapetaRoll.setUnroll(1 - u);
        if ($("stLapetaUnroll")) $("stLapetaUnroll").value = (1 - u).toFixed(2);
        if ($("valLapetaUnroll")) $("valLapetaUnroll").textContent = Math.round((1 - u) * 100) + "%";
      }
      if (rainPipeRoll && animState.rainPipeRollMode === "animate_0_to_1") {
        rainPipeRoll.setUnroll(u);
        rainPipeRoll.setInflate(0);
        if ($("stRainUnroll")) $("stRainUnroll").value = u.toFixed(2);
        if ($("valRainUnroll")) $("valRainUnroll").textContent = Math.round(u * 100) + "%";
      } else if (rainPipeRoll && animState.rainPipeRollMode === "animate_unroll_inflate_spray") {
        // Phase 1 (0..0.45): unroll flat (0% inflate -> NO spray!)
        // Phase 2 (0.45..0.72): water pressure inflates flat -> round (spray starts cleanly past 30%!)
        // Phase 3 (0.72..1.00): full pressure round pipe + steady rain spray curtain!
        const unrollU = Math.min(1, u / 0.45);
        const inflateU = u < 0.45 ? 0 : Math.min(1, (u - 0.45) / 0.27);
        rainPipeRoll.setUnroll(unrollU);
        rainPipeRoll.setInflate(inflateU);
        if ($("stRainUnroll")) $("stRainUnroll").value = unrollU.toFixed(2);
        if ($("valRainUnroll")) $("valRainUnroll").textContent = Math.round(unrollU * 100) + "%";
        if ($("stRainInflate")) $("stRainInflate").value = inflateU.toFixed(2);
        if ($("valRainInflate")) $("valRainInflate").textContent = Math.round(inflateU * 100) + "%";
      }
      if (animState.assemblyMode === "animate_0_to_1") {
        assembly.setProgress(u);
      } else if (animState.assemblyMode === "animate_1_to_0") {
        assembly.setProgress(1 - u);
      }
      if (animState.connAnimMode === "animate") {
        connSim.setProgress(Math.min(1, u * 1.25));
      }
    }
    updateMultiTracksUI(tlPlayhead || 0, dur);

    // Honest dropped-frame / FPS warning during video recording
    if (isRecording) {
      frameTimes.push(dt * 1000);
      if (frameTimes.length > 30) frameTimes.shift();
      if (frameTimes.length >= 20 && now - lastPerfWarnTs > 2000) {
        const avgMs = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
        const actualFps = 1000 / Math.max(1, avgMs);
        if (actualFps < (targetFps || 30) * 0.72) {
          showPerfWarning(`⚠ Hardware running ~${Math.round(actualFps)} FPS (target ${targetFps}). Try 720p or Mobile Perf Mode.`);
          lastPerfWarnTs = now;
        } else {
          showPerfWarning("");
        }
      }
    } else {
      frameTimes = [];
      showPerfWarning("");
    }
  };

  KAStudio.onModelReplaced = function (fileName, root) {
    if (!activeProductMeta || (activeProductMeta.modelFile || "").toLowerCase() !== (fileName || "").toLowerCase()) {
      const matched = library && library.allProducts().find((p) => (p.modelFile || "").toLowerCase() === (fileName || "").toLowerCase());
      activeProductMeta = matched || {
        productId: "custom_" + Date.now(),
        productName: fileName || "Custom Model",
        category: "custom",
        modelFile: fileName || "",
        hasInternalGeometry: false,
        connectorType: "custom",
        waterFlow: { enabled: true, mode: "illustrative_overlay", fxType: "pipe_flow", sprayAngleDeg: 20, sprayRadius: 1.1 },
      };
    }
    syncActiveProductHooks(activeProductMeta, root, false);
  };

  KAStudio.init = async function (viewerBridge) {
    bridge = viewerBridge;
    await KAStudio.loadConfigs();

    const scene = bridge.getScene();
    const renderer = bridge.getRenderer();

    waterFX = KAStudio.createWaterFXEngine(scene);
    dripTape = KAStudio.createDripTapeEngine();
    lapetaRoll = KAStudio.createLapetaRollEngine();
    rainPipeRoll = KAStudio.createRainPipeRollEngine();
    cutaway = KAStudio.createCutawayEngine(renderer, scene);
    assembly = KAStudio.createAssemblyEngine();
    connSim = KAStudio.createConnectionSimulator(scene);
    farmScene = KAStudio.createFarmScene(scene);

    library = KAStudio.createProductLibrary({
      getActiveProductId: () => activeProductMeta && activeProductMeta.productId,
      onLoadProduct: loadProductFromLibrary,
      onNotify: (msg) => bridge.showToast(msg, 2800),
    });

    gizmo = KAStudio.createRotationGizmo({
      canvasId: "gizmoCanvas",
      getCamera: bridge.getCamera,
      getControls: bridge.getControls,
      getActiveObject: bridge.getProductGroup,
      onModeChange: (m) => bridge.showToast(m === "object" ? "Sphere: Rotating PRODUCT (camera fixed)" : "Sphere: Orbiting CAMERA"),
    });

    library.renderCategories();
    library.renderList();
    renderPresetList();
    populateConnectionDropdowns();
    bindControls();

    // Hook built-in initial demo model
    activeProductMeta = KAStudio.getProductById("di_01_button_dripper");
    syncActiveProductHooks(activeProductMeta, bridge.getProductGroup(), false);
    if (gizmo) gizmo.draw();
    console.log("[KAStudio v" + KAStudio.version + "] All modules initialized cleanly.");
  };
})(window);
