/* =========================================================================
   Interactive 3D Rotation Sphere / Orientation Gizmo
   Two explicit modes:
     1) Camera Orbit Mode  — orbits camera around selected product
     2) Object Rotate Mode — rotates selected product while camera stays fixed
   Full mouse + touch support!
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;

  KAStudio.createRotationGizmo = function (opts) {
    const canvas = document.getElementById(opts.canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssSize = canvas.clientWidth || 104;
    canvas.width = cssSize * dpr;
    canvas.height = cssSize * dpr;
    ctx.scale(dpr, dpr);

    let mode = "camera"; // "camera" | "object"
    let dragging = false;
    let lastX = 0, lastY = 0;

    function setMode(next) {
      mode = next === "object" ? "object" : "camera";
      document.querySelectorAll(".gz-mode").forEach((b) => b.classList.toggle("active", b.dataset.gzmode === mode));
      if (opts.onModeChange) opts.onModeChange(mode);
      draw();
    }

    function projectPoint(v, q, r, cx, cy) {
      const p = v.clone().applyQuaternion(q);
      return { x: cx + p.x * r, y: cy - p.y * r, z: p.z };
    }

    function draw() {
      const w = cssSize, h = cssSize;
      const cx = w / 2, cy = h / 2, r = w * 0.36;
      ctx.clearRect(0, 0, w, h);

      // Sphere backdrop
      const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 4, cx, cy, r * 1.15);
      if (mode === "object") {
        grad.addColorStop(0, "rgba(245, 165, 36, 0.25)");
        grad.addColorStop(1, "rgba(18, 22, 32, 0.85)");
      } else {
        grad.addColorStop(0, "rgba(47, 111, 237, 0.28)");
        grad.addColorStop(1, "rgba(18, 22, 32, 0.85)");
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = mode === "object" ? "rgba(245,165,36,0.55)" : "rgba(47,111,237,0.55)";
      ctx.stroke();

      // Orientation quaternion: inverse camera rot (camera mode) or object rot (object mode)
      const q = new THREE.Quaternion();
      if (mode === "object") {
        const tgtObj = opts.getActiveObject && opts.getActiveObject();
        if (tgtObj) q.copy(tgtObj.quaternion);
      } else {
        const cam = opts.getCamera && opts.getCamera();
        if (cam) q.copy(cam.quaternion).invert();
      }

      // Latitude / Longitude subtle wireframe rings
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      const ringSteps = 32;
      for (const axis of ["x", "y", "z"]) {
        ctx.beginPath();
        for (let i = 0; i <= ringSteps; i++) {
          const a = (i / ringSteps) * Math.PI * 2;
          const v =
            axis === "y"
              ? new THREE.Vector3(Math.cos(a), 0, Math.sin(a))
              : axis === "x"
              ? new THREE.Vector3(0, Math.cos(a), Math.sin(a))
              : new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
          const pt = projectPoint(v, q, r, cx, cy);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // 6 Axis handle nodes (+X, -X, +Y, -Y, +Z, -Z)
      const axes = [
        { v: new THREE.Vector3(1, 0, 0), lbl: "R", col: "#ff5c6c", bg: "#4a1b22" },
        { v: new THREE.Vector3(-1, 0, 0), lbl: "L", col: "#cc6c78", bg: "#2c171c" },
        { v: new THREE.Vector3(0, 1, 0), lbl: "T", col: "#33d17a", bg: "#143825" },
        { v: new THREE.Vector3(0, -1, 0), lbl: "B", col: "#2a9d63", bg: "#13261d" },
        { v: new THREE.Vector3(0, 0, 1), lbl: "F", col: "#4f8cff", bg: "#182c52" },
        { v: new THREE.Vector3(0, 0, -1), lbl: "Bk", col: "#7ba7ff", bg: "#162036" },
      ];
      const projected = axes.map((a) => ({ ...a, pt: projectPoint(a.v, q, r, cx, cy) }));
      projected.sort((a, b) => a.pt.z - b.pt.z);

      projected.forEach((p) => {
        // Axis line for positive axes
        if (["R", "T", "F"].includes(p.lbl)) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p.pt.x, p.pt.y);
          ctx.strokeStyle = p.col;
          ctx.globalAlpha = p.pt.z >= 0 ? 0.85 : 0.35;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        // Node pill
        const rad = p.pt.z >= 0 ? 8.5 : 6.2;
        ctx.beginPath();
        ctx.arc(p.pt.x, p.pt.y, rad, 0, Math.PI * 2);
        ctx.globalAlpha = p.pt.z >= 0 ? 1 : 0.55;
        ctx.fillStyle = p.bg;
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = p.col;
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.font = `bold ${p.pt.z >= 0 ? 8.5 : 7}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.lbl, p.pt.x, p.pt.y + 0.5);
        ctx.globalAlpha = 1;
      });
    }

    function applyDragDelta(dx, dy) {
      const sens = 0.012;
      if (mode === "object") {
        const obj = opts.getActiveObject && opts.getActiveObject();
        if (!obj) return;
        obj.rotation.y += dx * sens;
        obj.rotation.x += dy * sens;
        if (opts.onObjectRotated) opts.onObjectRotated(obj);
      } else {
        const cam = opts.getCamera && opts.getCamera();
        const ctrl = opts.getControls && opts.getControls();
        if (!cam || !ctrl) return;
        const offset = cam.position.clone().sub(ctrl.target);
        const sp = new THREE.Spherical().setFromVector3(offset);
        sp.theta -= dx * sens;
        sp.phi = Math.max(0.06, Math.min(Math.PI - 0.06, sp.phi - dy * sens));
        offset.setFromSpherical(sp);
        cam.position.copy(ctrl.target).add(offset);
        cam.lookAt(ctrl.target);
        ctrl.update();
      }
      draw();
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      applyDragDelta(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      e.preventDefault();
    });
    const endDrag = () => { dragging = false; };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Bind mode pills
    document.querySelectorAll(".gz-mode").forEach((b) => {
      b.onclick = () => setMode(b.dataset.gzmode);
    });

    return { draw, setMode, getMode: () => mode };
  };
})(window);
