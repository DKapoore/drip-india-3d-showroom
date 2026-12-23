/* =========================================================================
   Hierarchy-Aware Product Assembly / Exploded View Engine
   - Uses REAL separate mesh/node hierarchy when GLB has multiple parts.
   - NEVER fakes splitting a merged mesh as a real CAD assembly — shows
     a clean illustrative overlay ring/marker and honest status label!
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createAssemblyEngine = function () {
    let targetRoot = null;
    let parts = []; // { obj, origPos, dir, label }
    let progress = 0; // 0 = assembled, 1 = exploded
    let isIllustrative = true;
    let markerGroup = null;

    function clearMarkers() {
      if (markerGroup && markerGroup.parent) {
        KAStudio.disposeTree(markerGroup);
        markerGroup.parent.remove(markerGroup);
      }
      markerGroup = null;
    }

    function bindProduct(root, markers) {
      clearMarkers();
      targetRoot = root;
      parts = [];
      progress = 0;
      if (!root) return { count: 0, isIllustrative: true, labels: [] };

      const meshes = [];
      root.traverse((n) => {
        if (n.isMesh) meshes.push(n);
      });

      const box = new THREE.Box3().setFromObject(root);
      const center = box.isEmpty() ? new THREE.Vector3() : box.getCenter(new THREE.Vector3());
      const size = box.isEmpty() ? new THREE.Vector3(1, 1, 1) : box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.3);

      if (meshes.length >= 2) {
        isIllustrative = !(markers && markers.components && markers.components.length >= 2);
        meshes.forEach((m, idx) => {
          const mb = new THREE.Box3().setFromObject(m);
          const mc = mb.getCenter(new THREE.Vector3());
          const dir = mc.clone().sub(center);
          if (dir.lengthSq() < 0.0001) dir.set(0, idx === 0 ? 0.3 : -0.3, idx % 2 ? 0.25 : -0.25);
          dir.normalize();
          parts.push({
            obj: m,
            origPos: m.position.clone(),
            dir,
            dist: maxDim * (0.35 + idx * 0.14),
            label: m.name || `Part ${idx + 1}`,
          });
        });
      } else {
        // Single merged mesh — do NOT randomly slice! Use illustrative callout rings only.
        isIllustrative = true;
        markerGroup = new THREE.Group();
        markerGroup.name = "KA_Illustrative_Assembly_Guides";
        const rGeo = new THREE.TorusGeometry(maxDim * 0.34, maxDim * 0.01, 8, 32);
        const colors = [0x38bdf8, 0xf5a524, 0x33c17a];
        const names = ["Upper Outlet / Cap", "Main Body", "Inlet / Base"];
        [-0.38, 0, 0.38].forEach((offset, i) => {
          const ring = new THREE.Mesh(
            rGeo,
            new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.72 })
          );
          ring.rotation.x = Math.PI / 2;
          ring.position.set(center.x, center.y + offset * size.y, center.z);
          ring.userData.baseY = ring.position.y;
          ring.userData.shiftY = (i - 1) * -0.45 * maxDim;
          ring.userData.label = names[i];
          markerGroup.add(ring);
        });
        markerGroup.visible = false;
        root.add(markerGroup);
      }

      return {
        count: parts.length,
        isIllustrative,
        labels: parts.map((p) => p.label),
      };
    }

    function setProgress(t01) {
      progress = Math.max(0, Math.min(1, t01));
      if (parts.length >= 2) {
        parts.forEach((p, idx) => {
          // Stagger each part slightly for realistic sequential assembly!
          const start = (idx / Math.max(1, parts.length)) * 0.25;
          const local = Math.max(0, Math.min(1, (progress - start) / (1 - start)));
          const smooth = local * local * (3 - 2 * local);
          p.obj.position.copy(p.origPos).addScaledVector(p.dir, p.dist * smooth);
        });
      }
      if (markerGroup) {
        markerGroup.visible = progress > 0.02;
        markerGroup.children.forEach((ring) => {
          ring.position.y = ring.userData.baseY + ring.userData.shiftY * progress;
          ring.material.opacity = Math.min(0.85, progress * 1.1);
        });
      }
    }

    function reset() {
      setProgress(0);
    }

    return {
      bindProduct,
      setProgress,
      getProgress: () => progress,
      isIllustrative: () => isIllustrative,
      getPartCount: () => parts.length,
      getLabels: () => parts.map((p) => p.label),
      reset,
    };
  };
})(window);
