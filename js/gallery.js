(function () {
  "use strict";

  var kind = document.body.getAttribute("data-gallery");
  if (kind === "arts") {
    initArts();
    return;
  }
  if (kind === "photography") initPhotos();

  function t(key) {
    return window.JB_I18N ? window.JB_I18N.t(key) : "";
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function safeRel(name) {
    if (typeof name !== "string" || !name || name.indexOf("..") !== -1) return "";
    if (/^thumbs\/[^\\/]+$/.test(name)) return name;
    if (/^[^\\/]+$/.test(name)) return name;
    return "";
  }

  function cssUrl(path) {
    return "url('" + String(path).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "')";
  }

  function initArts() {
    var mount = document.getElementById("art-gallery");
    var lightbox = document.getElementById("lightbox");
    var dialog = document.getElementById("lightbox-dialog");
    var stageEl = document.getElementById("lightbox-img");
    var countEl = document.getElementById("lightbox-count");
    var stageLabel = document.getElementById("lightbox-stage");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");
    if (!mount || !lightbox || !dialog || !stageEl) return;

    var COPYRIGHT = "© Jonathan Loong Bijaoui";
    var ORDER = ["paintings", "drawings", "digital", "sculptures"];
    var LABEL = {
      paintings: "creative.paintings",
      drawings: "creative.drawings",
      digital: "creative.digital",
      sculptures: "creative.sculptures"
    };
    var base = "/assets/creative/arts/";
    var groups = {};
    var sectionGroups = { paintings: [], drawings: [], digital: [], sculptures: [] };
    var openGroup = "";
    var openIndex = -1;
    var opener = null;
    var touchX = null;

    function rowsOf(group) {
      return groups[group] || [];
    }

    function coverOf(list) {
      var i;
      for (i = 0; i < list.length; i++) if (list[i].cover) return list[i];
      return list[0];
    }

    function stageCount(list) {
      var n = 0;
      list.forEach(function (item) { if (item.stage != null) n++; });
      return n;
    }

    function stageText(item, list) {
      if (item.stage == null) return "";
      var template = t("creative.stage") || "Stage {n} of {m}";
      return template.split("{n}").join(String(item.stage)).split("{m}").join(String(stageCount(list)));
    }

    function render() {
      ORDER.forEach(function (cat) {
        var list = mount.querySelector('[data-section="' + cat + '"]');
        if (!list) return;
        var html = "";
        sectionGroups[cat].forEach(function (group) {
          var items = rowsOf(group);
          var cover = coverOf(items);
          var alt = cover.alt || t(LABEL[cat]) || "";
          var w = cover.width || cover.thumbWidth || 1;
          var h = cover.height || cover.thumbHeight || 1;
          var orient = w === h ? "square" : (w > h ? "landscape" : "portrait");
          html += '<li><button type="button" class="art-tile" data-group="' + esc(group) + '" data-copyright="' + COPYRIGHT + '" aria-label="' + esc(alt) + '">' +
            '<span class="art-img" role="img" data-orient="' + orient + '" aria-label="' + esc(alt) + '" style="background-image:' + cssUrl(base + cover.thumb) + ";--w:" + w + ";--h:" + h + '"></span>' +
            '<span class="art-shield" aria-hidden="true"></span>' +
            (items.length > 1 ? '<span class="art-badge" aria-hidden="true">×' + items.length + "</span>" : "") +
            "</button></li>";
        });
        if (!html) html = '<li class="empty-tile">' + esc(t("creative.empty") || "Work will be added here") + "</li>";
        list.innerHTML = html;
      });
      if (openIndex >= 0 && openGroup) fill(openIndex);
    }

    function preload(item) {
      if (!item) return;
      var img = new Image();
      img.src = base + item.file;
    }

    function fill(index) {
      var list = rowsOf(openGroup);
      var item = list[index];
      if (!item) return;
      openIndex = index;
      stageEl.style.backgroundImage = cssUrl(base + item.file);
      stageEl.setAttribute("aria-label", item.alt || "");
      dialog.setAttribute("aria-label", item.alt || t("creative.work") || "Artwork");
      countEl.textContent = (index + 1) + " / " + list.length;
      var label = stageText(item, list);
      stageLabel.hidden = !label;
      stageLabel.textContent = label;
      var multi = list.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
      preload(list[(index + 1) % list.length]);
    }

    function setPageHidden(on) {
      ["site-header", "contenido", "site-footer"].forEach(function (id) {
        var el = id === "site-header" ? document.querySelector("header") : id === "site-footer" ? document.querySelector("footer") : document.getElementById(id);
        if (!el) return;
        if (on) el.setAttribute("aria-hidden", "true");
        else el.removeAttribute("aria-hidden");
      });
      document.documentElement.classList.toggle("lightbox-open", on);
    }

    function open(group, sourceEl) {
      var list = rowsOf(group);
      if (!list.length) return;
      openGroup = group;
      opener = sourceEl || null;
      var cover = coverOf(list);
      var start = list.indexOf(cover);
      fill(start < 0 ? 0 : start);
      lightbox.hidden = false;
      setPageHidden(true);
      dialog.focus();
    }

    function close() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      stageEl.style.backgroundImage = "";
      openIndex = -1;
      openGroup = "";
      setPageHidden(false);
      if (opener && opener.focus) opener.focus();
      opener = null;
    }

    function step(delta) {
      var list = rowsOf(openGroup);
      if (list.length < 2 || openIndex < 0) return;
      fill((openIndex + delta + list.length) % list.length);
    }

    mount.addEventListener("click", function (event) {
      var btn = event.target.closest ? event.target.closest(".art-tile") : null;
      if (!btn || !mount.contains(btn)) return;
      open(btn.getAttribute("data-group"), btn);
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", function () { step(-1); });
    nextBtn.addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); return; }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); return; }
      if (event.key !== "Tab") return;
      var nodes = dialog.querySelectorAll("button:not([disabled])");
      var itemsNow = Array.prototype.filter.call(nodes, function (el) { return !el.hidden; });
      if (!itemsNow.length) return;
      var first = itemsNow[0];
      var last = itemsNow[itemsNow.length - 1];
      var active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || active === dialog)) {
        event.preventDefault();
        first.focus();
      }
    });
    dialog.addEventListener("touchstart", function (event) {
      if (event.touches && event.touches[0]) touchX = event.touches[0].clientX;
    }, { passive: true });
    dialog.addEventListener("touchend", function (event) {
      if (touchX == null || !event.changedTouches || !event.changedTouches[0]) return;
      var dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 40) return;
      step(dx < 0 ? 1 : -1);
    }, { passive: true });

    [mount, lightbox].forEach(function (el) {
      ["contextmenu", "dragstart", "selectstart", "copy"].forEach(function (type) {
        el.addEventListener(type, function (event) { event.preventDefault(); });
      });
      el.addEventListener("touchstart", function (event) {
        if (event.target.closest && event.target.closest(".art-img,.lb-img,.art-shield")) {
          event.target.__lp = setTimeout(function () {}, 0);
        }
      }, { passive: true });
    });

    function blurArt(on) {
      document.documentElement.classList.toggle("privacy-blur", on);
    }
    window.addEventListener("blur", function () { blurArt(true); });
    window.addEventListener("focus", function () { blurArt(document.hidden); });
    document.addEventListener("visibilitychange", function () { blurArt(document.hidden); });
    document.addEventListener("keyup", function (event) {
      if (event.key !== "PrintScreen") return;
      blurArt(true);
      try { navigator.clipboard.writeText(COPYRIGHT); } catch (err) {}
      setTimeout(function () { blurArt(document.hidden || !document.hasFocus()); }, 1500);
    });
    document.addEventListener("keydown", function (event) {
      if (!lightbox || lightbox.hidden) return;
      if ((event.ctrlKey || event.metaKey) && ["s", "p", "u"].indexOf(String(event.key).toLowerCase()) !== -1) {
        event.preventDefault();
      }
    });

    var chips = document.querySelectorAll(".art-anchors a");
    if (window.IntersectionObserver) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Array.prototype.forEach.call(chips, function (link) {
            if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 });
      Array.prototype.forEach.call(mount.querySelectorAll(".art-section"), function (section) {
        observer.observe(section);
      });
    }

    fetch("works.json").then(function (res) {
      if (!res.ok) throw new Error("gallery");
      return res.json();
    }).then(function (data) {
      (Array.isArray(data) ? data : []).forEach(function (raw) {
        var file = safeRel(raw && raw.file);
        var thumb = safeRel(raw && raw.thumb) || file;
        var cat = raw && raw.category;
        var group = raw && raw.group ? String(raw.group) : "";
        if (!file || !group || !sectionGroups[cat]) return;
        if (!groups[group]) {
          groups[group] = [];
          sectionGroups[cat].push(group);
        }
        groups[group].push({
          file: file,
          thumb: thumb,
          alt: raw.alt ? String(raw.alt) : "",
          order: Number(raw.order) || 0,
          stage: raw.stage == null || raw.stage === "" ? null : Number(raw.stage),
          cover: raw.cover === true,
          width: Number(raw.width) || 0,
          height: Number(raw.height) || 0,
          thumbWidth: Number(raw.thumb_width) || Number(raw.width) || 0,
          thumbHeight: Number(raw.thumb_height) || Number(raw.height) || 0
        });
      });
      Object.keys(groups).forEach(function (group) {
        groups[group].sort(function (a, b) { return a.order - b.order; });
      });
      render();
    }).catch(function () { render(); });

    new MutationObserver(function () {
      render();
      if (closeBtn) closeBtn.setAttribute("aria-label", t("creative.close") || "Close");
      if (prevBtn) prevBtn.setAttribute("aria-label", t("creative.prev") || "Previous");
      if (nextBtn) nextBtn.setAttribute("aria-label", t("creative.next") || "Next");
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  function initPhotos() {
    var grid = document.getElementById("gallery-grid");
    var empty = document.getElementById("gallery-empty");
    var lightbox = document.getElementById("lightbox");
    var dialog = document.getElementById("lightbox-dialog");
    var photo = document.getElementById("lightbox-img");
    var titleEl = document.getElementById("lightbox-title");
    var captionEl = document.getElementById("lightbox-caption");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");
    if (!grid || !lightbox || !dialog || !photo) return;

    var items = [];
    var openIndex = -1;
    var opener = null;
    var base = "/assets/creative/photography/";

    function render() {
      if (empty) empty.hidden = true;
      if (!items.length) {
        grid.innerHTML = '<li class="empty-tile">' + esc(t("creative.empty") || "Work will be added here") + "</li>";
        return;
      }
      grid.innerHTML = items.map(function (item, index) {
        var alt = item.title || t("creative.work");
        var width = item.width || 1200;
        var height = item.height || 900;
        var label = item.title || alt;
        if (item.year) label += ", " + item.year;
        return '<li><button type="button" class="tile" data-index="' + index + '">' +
          '<img src="' + esc(base + item.file) + '" alt="' + esc(alt) + '" width="' + Number(width) +
          '" height="' + Number(height) + '" loading="lazy" decoding="async" draggable="false">' +
          '<span class="tile-label">' + esc(label) + "</span></button></li>";
      }).join("");
    }

    function fill(index) {
      var item = items[index];
      if (!item) return;
      openIndex = index;
      var alt = item.title || t("creative.work");
      photo.src = base + item.file;
      photo.alt = alt;
      photo.setAttribute("draggable", "false");
      if (item.width) photo.width = item.width;
      if (item.height) photo.height = item.height;
      if (titleEl) titleEl.textContent = item.title || alt;
      var bits = [];
      if (item.year) bits.push(String(item.year));
      if (item.caption) bits.push(String(item.caption));
      if (captionEl) {
        captionEl.textContent = bits.join(" — ");
        captionEl.hidden = !captionEl.textContent;
      }
      var multi = items.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
    }

    function setPageHidden(on) {
      ["site-header", "contenido", "site-footer"].forEach(function (id) {
        var el = id === "site-header" ? document.querySelector("header") : id === "site-footer" ? document.querySelector("footer") : document.getElementById(id);
        if (!el) return;
        if (on) el.setAttribute("aria-hidden", "true");
        else el.removeAttribute("aria-hidden");
      });
    }

    function open(index, sourceEl) {
      fill(index);
      opener = sourceEl || null;
      lightbox.hidden = false;
      setPageHidden(true);
      dialog.focus();
    }

    function close() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      photo.removeAttribute("src");
      openIndex = -1;
      setPageHidden(false);
      if (opener && opener.focus) opener.focus();
      opener = null;
    }

    function step(delta) {
      if (items.length < 2 || openIndex < 0) return;
      fill((openIndex + delta + items.length) % items.length);
    }

    grid.addEventListener("click", function (event) {
      var btn = event.target.closest ? event.target.closest(".tile") : null;
      if (!btn || !grid.contains(btn)) return;
      open(Number(btn.getAttribute("data-index")), btn);
    });
    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", function () { step(-1); });
    nextBtn.addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); return; }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); return; }
      if (event.key !== "Tab") return;
      var nodes = dialog.querySelectorAll("button:not([disabled])");
      var itemsNow = Array.prototype.filter.call(nodes, function (el) { return !el.hidden; });
      if (!itemsNow.length) return;
      var first = itemsNow[0];
      var last = itemsNow[itemsNow.length - 1];
      var active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || active === dialog)) {
        event.preventDefault();
        first.focus();
      }
    });

    fetch("photos.json").then(function (res) {
      if (!res.ok) throw new Error("gallery");
      return res.json();
    }).then(function (data) {
      items = (Array.isArray(data) ? data : []).map(function (item) {
        var file = safeRel(item && item.file);
        if (!file) return null;
        return {
          file: file,
          title: item.title ? String(item.title) : "",
          year: item.year ? String(item.year) : "",
          caption: item.caption ? String(item.caption) : "",
          width: Number(item.width) || 0,
          height: Number(item.height) || 0
        };
      }).filter(Boolean);
      render();
    }).catch(function () { render(); });

    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
})();
