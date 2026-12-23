/* =========================================================================
   Product-to-Product Connection Simulator
   Validates connector & diameter compatibility via connection_rules.json.
   Never silently connects incompatible parts!
   Supports animated slide-to-join, fitting collar, connecting water line,
   and manual X/Y/Z alignment offset.
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createConnectionSimulator = function (scene) {
    const group = new THREE.Group();
    group.name = "KA_Connection_Simulator";
    group.visible = false;
    scene.add(group);

    let fittingMesh = null;
    let flowPipe = null;
    let nodeA = null;
    let nodeB = null;
    let flowTex = KAStudio.makeFlowStripeTexture();
    let progress = 0; // 0 = separated, 1 = connected
    let activeMetaA = null;
    let activeMetaB = null;
    const manualOffset = new THREE.Vector3(0, 0, 0);

    function checkCompatibility(prodA, prodB) {
      if (!prodA || !prodB) return { ok: false, reason: "Select two products to check compatibility." };
      if (prodA.productId === prodB.productId) return { ok: true, reason: "Same product inline coupling (valid).", fitting: "threaded_coupler" };
      const rules = KAStudio.data.connectionRules || {};
      const ct = rules.connectorTypes || {};
      const aType = ct[prodA.connectorType];
      const bType = ct[prodB.connectorType];
      if (!aType || !bType) {
        return { ok: false, reason: "Unknown connector metadata — use manual alignment." };
      }
      const compatible =
        aType.compatibleWith.includes(prodB.connectorType) ||
        bType.compatibleWith.includes(prodA.connectorType);
      if (!compatible) {
        return {
          ok: false,
          reason: `Incompatible: ${aType.label} (${prodA.diameterMM}mm) cannot directly connect to ${bType.label} (${prodB.diameterMM}mm) without a reducer manifold.`,
        };
      }
      const fitting = (rules.fittings || []).find(
        (f) => f.forPairs.includes(prodA.connectorType) || f.forPairs.includes(prodB.connectorType)
      );
      return {
        ok: true,
        reason: `Compatible: ${aType.label} ↔ ${bType.label}${fitting ? " via " + fitting.label : ""}.`,
        fitting: fitting ? fitting.id : "threaded_coupler",
        fittingLabel: fitting ? fitting.label : "Coupler / Adapter",
      };
    }

    function clearVisuals() {
      while (group.children.length) {
        const ch = group.children[0];
        KAStudio.disposeTree(ch);
        group.remove(ch);
      }
      fittingMesh = null;
      flowPipe = null;
      nodeA = null;
      nodeB = null;
    }

    function buildSchematicProxy(meta, colorHex) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.52, 24),
        new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.34, metalness: meta.category === "sprinklers" ? 0.65 : 0.08 })
      );
      body.rotation.z = Math.PI / 2;
      body.castShadow = true;
      g.add(body);
      const flange = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24),
        new THREE.MeshStandardMaterial({ color: 0x3b4454, roughness: 0.42, metalness: 0.3 })
      );
      flange.rotation.z = Math.PI / 2;
      flange.position.x = 0.24;
      g.add(flange);
      return g;
    }

    function setupPair(prodA, prodB) {
      const check = checkCompatibility(prodA, prodB);
      clearVisuals();
      activeMetaA = prodA;
      activeMetaB = prodB;
      if (!prodA || !prodB) {
        group.visible = false;
        return check;
      }

      nodeA = buildSchematicProxy(prodA, prodA.category === "sprinklers" ? 0xc89a3c : 0x1f6feb);
      nodeB = buildSchematicProxy(prodB, prodB.category === "filters" ? 0x1e9fd8 : prodB.category === "valves" ? 0xe86434 : 0x2b323e);
      nodeB.rotation.y = Math.PI;
      group.add(nodeA, nodeB);

      fittingMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.21, 0.20, 28),
        new THREE.MeshStandardMaterial({ color: check.ok ? 0xf5a524 : 0xe5484d, roughness: 0.3, metalness: 0.45 })
      );
      fittingMesh.rotation.z = Math.PI / 2;
      fittingMesh.position.set(0, 0, 0);
      group.add(fittingMesh);

      const pCurve = new THREE.LineCurve3(new THREE.Vector3(-1.3, 0, 0), new THREE.Vector3(1.3, 0, 0));
      flowPipe = new THREE.Mesh(
        new THREE.TubeGeometry(pCurve, 12, 0.075, 12, false),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, map: flowTex, transparent: true, opacity: 0.85, depthTest: false })
      );
      flowPipe.visible = false;
      flowPipe.renderOrder = 22;
      group.add(flowPipe);

      group.visible = true;
      setProgress(0);
      return check;
    }

    function setProgress(t01) {
      progress = Math.max(0, Math.min(1, t01));
      if (!nodeA || !nodeB) return;
      const smooth = progress * progress * (3 - 2 * progress);
      const sep = 1.15 - smooth * 0.82;
      nodeA.position.set(-sep, 0.35, 0);
      nodeB.position.set(sep + manualOffset.x, 0.35 + manualOffset.y, manualOffset.z);
      if (fittingMesh) {
        fittingMesh.position.set(manualOffset.x * 0.5, 0.35 + manualOffset.y * 0.5, manualOffset.z * 0.5);
        fittingMesh.scale.setScalar(0.5 + 0.5 * Math.min(1, progress * 1.4));
      }
      if (flowPipe) {
        flowPipe.position.set(0, 0.35, 0);
        flowPipe.visible = progress > 0.82;
      }
    }

    function update(dt) {
      if (group.visible && flowPipe && flowPipe.visible && flowTex) {
        flowTex.offset.x -= dt * 1.2;
      }
    }

    function setManualOffset(x, y, z) {
      manualOffset.set(x, y, z);
      setProgress(progress);
    }

    function hide() {
      group.visible = false;
      clearVisuals();
    }

    return {
      group,
      checkCompatibility,
      setupPair,
      setProgress,
      setManualOffset,
      update,
      hide,
      getActivePair: () => ({ a: activeMetaA, b: activeMetaB }),
    };
  };
})(window);
