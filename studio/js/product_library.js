/* =========================================================================
   3D Product Library Manager
   Supports:
     - Manifest product listing with search + category filters
     - Browser folder scan (showDirectoryPicker where supported)
     - Multi-GLB File import (stored in memory as File objects for file://!)
     - Remembered library config (localStorage)
     - Multi-product scene loading + replace + remove
   ========================================================================= */
(function (global) {
  "use strict";

  const KAStudio = global.KAStudio;
  const STORAGE_KEY = "kapoore_art_studio_library_v2";

  KAStudio.createProductLibrary = function (opts) {
    const fileMap = new Map(); // filename.toLowerCase() -> File object (from folder scan or multi-import!)
    let activeCategory = "all";
    let searchTerm = "";
    let customProducts = [];

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) customProducts = JSON.parse(saved) || [];
    } catch (_) {}

    function saveCustom() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(customProducts)); } catch (_) {}
    }

    function allProducts() {
      return [...(KAStudio.data.products || []), ...customProducts];
    }

    function registerFile(file) {
      if (!file || !/\.(glb|gltf)$/i.test(file.name)) return false;
      fileMap.set(file.name.toLowerCase(), file);
      const exists = allProducts().some((p) => (p.modelFile || "").toLowerCase() === file.name.toLowerCase());
      if (!exists) {
        const cleanName = file.name.replace(/\.(glb|gltf)$/i, "").replace(/[_-]+/g, " ");
        customProducts.push({
          productId: "local_" + file.name.toLowerCase().replace(/[^a-z0-9]/g, "_"),
          productName: cleanName,
          category: "custom",
          modelFile: file.name,
          thumbnail: "",
          sizeMB: +(file.size / (1024 * 1024)).toFixed(2),
          scaleUnit: "normalized",
          diameterMM: 0,
          connectorType: "custom",
          compatibleConnections: [],
          hasInternalGeometry: false,
          meshNodes: [],
          materialCount: 0,
          texturesEmbedded: true,
          waterFlow: { enabled: true, mode: "illustrative_overlay", fxType: "pipe_flow", sprayAngleDeg: 20, sprayRadius: 1.1 },
          animations: ["showcase_360", "product_closeup", "inside_water_flow", "outside_water_flow", "side_section_flow"],
          sectionView: true,
          assemblyMode: "illustrative",
          notes: "Imported local GLB file.",
        });
        saveCustom();
      }
      return true;
    }

    async function scanFolder() {
      if (window.showDirectoryPicker) {
        try {
          const dir = await window.showDirectoryPicker();
          let count = 0;
          for await (const entry of dir.values()) {
            if (entry.kind === "file" && /\.(glb|gltf)$/i.test(entry.name)) {
              const file = await entry.getFile();
              if (registerFile(file)) count++;
            } else if (entry.kind === "directory" && entry.name.toLowerCase().includes("glb")) {
              for await (const sub of entry.values()) {
                if (sub.kind === "file" && /\.(glb|gltf)$/i.test(sub.name)) {
                  const file = await sub.getFile();
                  if (registerFile(file)) count++;
                }
              }
            }
          }
          renderList();
          if (opts.onNotify) opts.onNotify(`Folder scanned: ${count} GLB files ready!`);
          return count;
        } catch (err) {
          if (err && err.name !== "AbortError" && opts.onNotify) {
            opts.onNotify("Folder scan cancelled — use Multi-GLB import instead.");
          }
          return 0;
        }
      }
      // Fallback: trigger multi-file input
      const inp = document.getElementById("multiModelInput");
      if (inp) inp.click();
      return 0;
    }

    function importFiles(fileList) {
      let count = 0;
      Array.from(fileList || []).forEach((f) => {
        if (registerFile(f)) count++;
      });
      renderList();
      if (opts.onNotify && count > 0) opts.onNotify(`Imported ${count} GLB file${count === 1 ? "" : "s"} into library!`);
      return count;
    }

    function getFileForProduct(prod) {
      if (!prod || !prod.modelFile) return null;
      return fileMap.get(prod.modelFile.toLowerCase()) || null;
    }

    function renderCategories() {
      const box = document.getElementById("libCategories");
      if (!box) return;
      const cats = ["all", "drippers", "sprinklers", "foggers", "valves", "filters", "fertigation", "pipes", "fittings", "custom"];
      box.innerHTML = "";
      cats.forEach((c) => {
        const b = document.createElement("button");
        b.className = "cat-chip" + (c === activeCategory ? " active" : "");
        b.textContent = c === "all" ? "All" : c.charAt(0).toUpperCase() + c.slice(1);
        b.onclick = () => {
          activeCategory = c;
          renderCategories();
          renderList();
        };
        box.appendChild(b);
      });
    }

    function iconForCat(c) {
      return { drippers: "💧", sprinklers: "🌊", foggers: "🌫", valves: "🔧", filters: "🛢", fertigation: "🧪", pipes: "📏", fittings: "🔗", custom: "🧩" }[c] || "📦";
    }

    function renderList() {
      const listEl = document.getElementById("prodLibraryList");
      if (!listEl) return;
      const activeId = opts.getActiveProductId ? opts.getActiveProductId() : null;
      const term = searchTerm.trim().toLowerCase();
      const filtered = allProducts().filter((p) => {
        const catOk = activeCategory === "all" || p.category === activeCategory;
        const txtOk = !term || p.productName.toLowerCase().includes(term) || (p.modelFile || "").toLowerCase().includes(term);
        return catOk && txtOk;
      });

      listEl.innerHTML = "";
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="sub" style="padding:10px;text-align:center;">No matching products. Import GLB or scan folder.</div>`;
        return;
      }

      filtered.forEach((prod) => {
        const isProc = (prod.modelFile || "").startsWith("PROCEDURAL:");
        const localFile = getFileForProduct(prod);
        const card = document.createElement("div");
        card.className = "prod-card" + (prod.productId === activeId ? " active" : "");

        const thumb = prod.thumbnail
          ? `<img class="prod-thumb" src="${prod.thumbnail}" onerror="this.outerHTML='<div class=prod-thumb>${iconForCat(prod.category)}</div>'">`
          : `<div class="prod-thumb">${iconForCat(prod.category)}</div>`;

        const srcBadge = isProc
          ? `<span class="prod-tag ok">Procedural</span>`
          : localFile
          ? `<span class="prod-tag ok">Local Ready</span>`
          : location.protocol !== "file:"
          ? `<span class="prod-tag ok">${prod.sizeMB ? prod.sizeMB + "MB" : "Ready"}</span>`
          : `<span class="prod-tag warn">Link File</span>`;

        const intBadge = prod.hasInternalGeometry
          ? `<span class="prod-tag ok">Real Internal</span>`
          : `<span class="prod-tag warn">Overlay Flow</span>`;

        card.innerHTML = `
          ${thumb}
          <div class="prod-info">
            <div class="prod-title" title="${prod.productName}">${prod.productName}</div>
            <div class="prod-meta">${srcBadge}${intBadge}<span class="prod-tag">${prod.connectorType || "std"}</span></div>
          </div>
          <div class="prod-actions">
            <button class="prod-mini" data-act="load" title="Load & replace">Load</button>
            <button class="prod-mini" data-act="add" title="Add alongside current product">+ Add</button>
          </div>
        `;
        card.querySelector('[data-act="load"]').onclick = (e) => {
          e.stopPropagation();
          if (opts.onLoadProduct) opts.onLoadProduct(prod, localFile, false);
        };
        card.querySelector('[data-act="add"]').onclick = (e) => {
          e.stopPropagation();
          if (opts.onLoadProduct) opts.onLoadProduct(prod, localFile, true);
        };
        card.onclick = () => {
          if (opts.onLoadProduct) opts.onLoadProduct(prod, localFile, false);
        };
        listEl.appendChild(card);
      });
    }

    function setSearch(val) {
      searchTerm = val || "";
      renderList();
    }

    return {
      allProducts,
      getFileForProduct,
      scanFolder,
      importFiles,
      renderCategories,
      renderList,
      setSearch,
    };
  };
})(window);
