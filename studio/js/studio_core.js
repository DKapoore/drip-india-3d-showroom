/* =========================================================================
   Kapoore Art 3D Studio — Core Registry & Reusable Helpers
   Safe on both http://localhost and offline file:// double-click!
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = (global.KAStudio = global.KAStudio || {});

  KAStudio.version = "2.0.0";
  KAStudio.isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "") || window.innerWidth <= 900;

  KAStudio.data = {
    products: [],
    modelsBasePath: "03_Textured_GLB/",
    presets: [],
    connectionRules: { connectorTypes: {}, fittings: [], quickPairs: [] },
    sampleProject: null,
  };

  KAStudio.loadConfigs = async function () {
    const fallback = global.KAPOORE_DEFAULT_DATA || {};
    async function tryFetchJson(url, fb) {
      if (location.protocol === "file:") return fb;
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) return fb;
        return await res.json();
      } catch (e) {
        return fb;
      }
    }

    const pm = await tryFetchJson("studio/data/products_manifest.json", fallback.productsManifest);
    const ap = await tryFetchJson("studio/data/animation_presets.json", fallback.animationPresets);
    const cr = await tryFetchJson("studio/data/connection_rules.json", fallback.connectionRules);
    const sp = await tryFetchJson("studio/data/sample_project.json", fallback.sampleProject);

    if (pm) {
      KAStudio.data.products = pm.products || [];
      KAStudio.data.modelsBasePath = pm.modelsBasePath || "03_Textured_GLB/";
    }
    if (ap) KAStudio.data.presets = ap.presets || [];
    if (cr) KAStudio.data.connectionRules = cr;
    if (sp) KAStudio.data.sampleProject = sp;

    return KAStudio.data;
  };

  KAStudio.getProductById = function (id) {
    return KAStudio.data.products.find((p) => p.productId === id) || null;
  };

  KAStudio.getPresetById = function (id) {
    return KAStudio.data.presets.find((p) => p.id === id) || null;
  };

  /* Auto-detect future GLB_MODEL_STANDARD markers if present in an imported GLB */
  KAStudio.inspectGLBMarkers = function (root) {
    const markers = {
      hasStandardMarkers: false,
      rootNode: null,
      inlet: null,
      outlet: null,
      internalPath: null,
      connections: [],
      components: [],
      movingParts: [],
      meshCount: 0,
      hasMultipleNodes: false,
    };
    const names = [];
    root.updateMatrixWorld(true);
    root.traverse((n) => {
      if (n.isMesh) markers.meshCount++;
      const nm = (n.name || "").toUpperCase();
      if (!nm) return;
      names.push(n.name);
      if (nm === "PRODUCT_ROOT") markers.rootNode = n;
      else if (nm === "INLET" || nm.startsWith("WATER_INLET")) markers.inlet = n;
      else if (nm === "OUTLET" || nm.startsWith("WATER_OUTLET")) markers.outlet = n;
      else if (nm.includes("INTERNAL_WATER_PATH")) markers.internalPath = n;
      else if (nm.startsWith("CONNECTION_POINT")) markers.connections.push(n);
      else if (nm.startsWith("COMPONENT_") || nm.startsWith("MAIN_BODY")) markers.components.push(n);
      else if (nm.startsWith("MOVING_PART")) markers.movingParts.push(n);
    });
    markers.hasStandardMarkers = !!(markers.inlet || markers.outlet || markers.internalPath || markers.connections.length);
    markers.hasMultipleNodes = markers.meshCount >= 2;
    markers.nodeNames = names;
    return markers;
  };

  KAStudio.getWorldPos = function (obj, fallback) {
    if (!obj) return fallback ? fallback.clone() : new THREE.Vector3();
    const v = new THREE.Vector3();
    obj.getWorldPosition(v);
    return v;
  };

  KAStudio.disposeTree = function (root) {
    if (!root) return;
    root.traverse((node) => {
      if (node.isMesh || node.isLine || node.isPoints || node.isSprite) {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach((m) => {
            if (!m) return;
            Object.keys(m).forEach((k) => {
              if (m[k] && m[k].isTexture) m[k].dispose();
            });
            m.dispose();
          });
        }
      }
    });
  };

  KAStudio.makeSoftCircleTexture = function (size, innerRGBA, outerRGBA) {
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    g.addColorStop(0.0, innerRGBA || "rgba(255,255,255,0.95)");
    g.addColorStop(0.45, innerRGBA || "rgba(220,242,255,0.55)");
    g.addColorStop(1.0, outerRGBA || "rgba(200,235,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  };

  KAStudio.makeFlowStripeTexture = function () {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(30, 159, 216, 0.25)";
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = "rgba(220, 248, 255, 0.9)";
    for (let x = 0; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x + 8, 8);
      ctx.lineTo(x + 36, 32);
      ctx.lineTo(x + 8, 56);
      ctx.lineTo(x + 22, 56);
      ctx.lineTo(x + 50, 32);
      ctx.lineTo(x + 22, 8);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 1);
    return tex;
  };
})(window);
