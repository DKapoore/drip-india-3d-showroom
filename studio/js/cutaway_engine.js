/* =========================================================================
   Side-Section & Cutaway Visualization Engine
   6 Modes: normal | transparent | side_section | cross_section | internal_flow | combined
   Preserves original GLB materials 100% cleanly via saved snapshot map.
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createCutawayEngine = function (renderer, scene) {
    renderer.localClippingEnabled = true;

    const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
    const helperGeo = new THREE.PlaneGeometry(2.2, 2.2);
    const helperMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const planeHelper = new THREE.Mesh(helperGeo, helperMat);
    planeHelper.visible = false;
    scene.add(planeHelper);

    const cfg = {
      mode: "normal",
      axis: "z", // x | y | z
      position: 0.0, // -1 .. +1 normalized across product bounds
      opacity: 0.36,
      showPlaneHelper: false,
    };

    const origMatState = new WeakMap();
    let currentTarget = null;

    function snapshotMaterials(root) {
      if (!root) return;
      root.traverse((n) => {
        if (!n.isMesh || !n.material) return;
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach((m) => {
          if (!m || origMatState.has(m)) return;
          origMatState.set(m, {
            transparent: m.transparent,
            opacity: m.opacity,
            depthWrite: m.depthWrite,
            side: m.side,
            clippingPlanes: m.clippingPlanes ? m.clippingPlanes.slice() : null,
          });
        });
      });
    }

    function restoreMaterials(root) {
      if (!root) return;
      root.traverse((n) => {
        if (!n.isMesh || !n.material) return;
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach((m) => {
          const s = m && origMatState.get(m);
          if (!s) return;
          m.transparent = s.transparent;
          m.opacity = s.opacity;
          m.depthWrite = s.depthWrite;
          m.side = s.side;
          m.clippingPlanes = s.clippingPlanes;
          m.needsUpdate = true;
        });
      });
    }

    function updatePlaneFromBounds(root) {
      const box = new THREE.Box3();
      if (root) box.setFromObject(root);
      const center = box.isEmpty() ? new THREE.Vector3(0, 0.5, 0) : box.getCenter(new THREE.Vector3());
      const size = box.isEmpty() ? new THREE.Vector3(1, 1, 1) : box.getSize(new THREE.Vector3());

      let normal = new THREE.Vector3(0, 0, -1);
      let span = size.z;
      let offset = center.z;
      if (cfg.axis === "x") {
        normal.set(-1, 0, 0);
        span = size.x;
        offset = center.x;
        planeHelper.rotation.set(0, Math.PI / 2, 0);
      } else if (cfg.axis === "y") {
        normal.set(0, -1, 0);
        span = size.y;
        offset = center.y;
        planeHelper.rotation.set(Math.PI / 2, 0, 0);
      } else {
        planeHelper.rotation.set(0, 0, 0);
      }

      const worldCoord = offset + cfg.position * Math.max(0.15, span * 0.55);
      clipPlane.setFromNormalAndCoplanarPoint(
        normal,
        cfg.axis === "x"
          ? new THREE.Vector3(worldCoord, center.y, center.z)
          : cfg.axis === "y"
          ? new THREE.Vector3(center.x, worldCoord, center.z)
          : new THREE.Vector3(center.x, center.y, worldCoord)
      );

      planeHelper.position.copy(
        cfg.axis === "x"
          ? new THREE.Vector3(worldCoord, center.y, center.z)
          : cfg.axis === "y"
          ? new THREE.Vector3(center.x, worldCoord, center.z)
          : new THREE.Vector3(center.x, center.y, worldCoord)
      );
      const hs = Math.max(size.x, size.y, size.z, 0.8) * 1.25;
      planeHelper.scale.setScalar(hs / 2.2);
    }

    function apply(root) {
      if (currentTarget && currentTarget !== root) {
        restoreMaterials(currentTarget);
      }
      currentTarget = root;
      if (!root) {
        planeHelper.visible = false;
        return;
      }
      snapshotMaterials(root);
      updatePlaneFromBounds(root);

      const m = cfg.mode;
      const useClip = m === "side_section" || m === "cross_section" || m === "combined";
      const useTrans = m === "transparent" || m === "internal_flow" || m === "combined";

      planeHelper.visible = useClip && cfg.showPlaneHelper;

      root.traverse((n) => {
        if (!n.isMesh || !n.material) return;
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach((mat) => {
          const orig = origMatState.get(mat);
          if (!orig) return;
          if (m === "normal") {
            mat.transparent = orig.transparent;
            mat.opacity = orig.opacity;
            mat.depthWrite = orig.depthWrite;
            mat.side = orig.side;
            mat.clippingPlanes = null;
          } else {
            mat.clippingPlanes = useClip ? [clipPlane] : null;
            mat.side = useClip ? THREE.DoubleSide : orig.side;
            if (useTrans) {
              mat.transparent = true;
              mat.opacity = Math.min(orig.opacity, m === "internal_flow" ? 0.24 : cfg.opacity);
              mat.depthWrite = false;
            } else {
              mat.transparent = orig.transparent;
              mat.opacity = orig.opacity;
              mat.depthWrite = orig.depthWrite;
            }
          }
          mat.needsUpdate = true;
        });
      });
    }

    function reset(root) {
      cfg.mode = "normal";
      planeHelper.visible = false;
      restoreMaterials(root || currentTarget);
    }

    return {
      config: cfg,
      apply,
      reset,
      updatePlaneFromBounds: () => updatePlaneFromBounds(currentTarget),
      setPlaneHelperVisible: (v) => {
        cfg.showPlaneHelper = v;
        planeHelper.visible = v && ["side_section", "cross_section", "combined"].includes(cfg.mode);
      },
    };
  };
})(window);
