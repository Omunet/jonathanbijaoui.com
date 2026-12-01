(function () {
  "use strict";

  var kind = document.body.getAttribute("data-gallery");
  if (kind !== "arts" && kind !== "photography") return;

  var grid = document.getElementById("gallery-grid");
  var empty = document.getElementById("gallery-empty");
  var filters = document.getElementById("gallery-filters");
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
  var filter = "all";
  var openIndex = -1;
  var opener = null;
  var base = kind === "arts" ? "/assets/creative/arts/" : "/assets/creative/photography/";
  var source = kind === "arts" ? "works.json" : "photos.json";

  function t(key) {
    return window.JB_I18N ? window.JB_I18N.t(key) : "";
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function safeFile(name) {
    if (typeof name !== "string") return "";
    if (!name || /[\\/]/.test(name) || name.indexOf("..") !== -1) return "";
    return name;
  }

  function visible() {
    return items.filter(function (item) {
      if (kind !== "arts" || filter === "all") return true;
      return item.category === filter;
    });
  }

  function render() {
    var rows = visible();
    if (empty) empty.hidden = true;
    if (!rows.length) {
      var message = t("creative.empty") || "Work will be added here";
      grid.innerHTML = '<li class="empty-tile">' + esc(message) + "</li>";
      return;
    }
    grid.innerHTML = rows.map(function (item, index) {
      var alt = item.title || t("creative.work");
      var width = item.width || 1200;
      var height = item.height || 900;
      var label = item.title || alt;
      if (item.year) label += ", " + item.year;
      return '<li><button type="button" class="tile" data-index="' + index + '">' +
        '<img src="' + esc(base + item.file) + '" alt="' + esc(alt) + '" width="' + Number(width) +
        '" height="' + Number(height) + '" loading="lazy" decoding="async">' +
        '<span class="tile-label">' + esc(label) + "</span></button></li>";
    }).join("");
  }

  function applyCopy() {
    if (closeBtn) {
      closeBtn.setAttribute("aria-label", t("creative.close"));
      closeBtn.setAttribute("title", t("creative.close"));
    }
    if (prevBtn) {
      prevBtn.setAttribute("aria-label", t("creative.prev"));
      prevBtn.setAttribute("title", t("creative.prev"));
    }
    if (nextBtn) {
      nextBtn.setAttribute("aria-label", t("creative.next"));
      nextBtn.setAttribute("title", t("creative.next"));
    }
    render();
    if (openIndex >= 0) fill(openIndex);
  }

  function fill(index) {
    var rows = visible();
    var item = rows[index];
    if (!item) return;
    openIndex = index;
    var alt = item.title || t("creative.work");
    photo.src = base + item.file;
    photo.alt = alt;
    if (item.width) photo.width = item.width;
    if (item.height) photo.height = item.height;
    titleEl.textContent = item.title || alt;
    var bits = [];
    if (item.year) bits.push(String(item.year));
    if (item.caption) bits.push(String(item.caption));
    captionEl.textContent = bits.join(" — ");
    captionEl.hidden = !captionEl.textContent;
    var multi = rows.length > 1;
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
    document.documentElement.classList.toggle("lightbox-open", on);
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
    var rows = visible();
    if (rows.length < 2 || openIndex < 0) return;
    fill((openIndex + delta + rows.length) % rows.length);
  }

  grid.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest(".tile") : null;
    if (!btn || !grid.contains(btn)) return;
    open(Number(btn.getAttribute("data-index")), btn);
  });

  if (filters) {
    filters.addEventListener("click", function (event) {
      var btn = event.target.closest ? event.target.closest("[data-filter]") : null;
      if (!btn) return;
      filter = btn.getAttribute("data-filter") || "all";
      Array.prototype.forEach.call(filters.querySelectorAll("[data-filter]"), function (el) {
        el.setAttribute("aria-pressed", el === btn ? "true" : "false");
      });
      if (openIndex >= 0) close();
      render();
    });
  }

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
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
      return;
    }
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

  fetch(source).then(function (res) {
    if (!res.ok) throw new Error("gallery");
    return res.json();
  }).then(function (data) {
    items = (Array.isArray(data) ? data : []).map(function (item) {
      var file = safeFile(item && item.file);
      if (!file) return null;
      return {
        file: file,
        title: item.title ? String(item.title) : "",
        year: item.year ? String(item.year) : "",
        category: item.category ? String(item.category) : "",
        caption: item.caption ? String(item.caption) : "",
        width: Number(item.width) || 0,
        height: Number(item.height) || 0
      };
    }).filter(Boolean);
    applyCopy();
  }).catch(function () {
    items = [];
    applyCopy();
  });

  new MutationObserver(applyCopy).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
})();
