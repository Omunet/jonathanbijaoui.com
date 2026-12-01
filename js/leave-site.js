(function () {
  "use strict";

  var COPY = {
    en: { stay: "Stay here", go: "Continue to website" },
    fr: { stay: "Rester ici", go: "Continuer vers le site" },
    es: { stay: "Quedarme aquí", go: "Ir al sitio web" },
    zh: { stay: "留在这里", go: "继续前往网站" }
  };

  var menu = document.createElement("div");
  menu.id = "leave-site-menu";
  menu.className = "leave-menu";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-labelledby", "leave-site-domain");
  menu.hidden = true;

  var domain = document.createElement("div");
  domain.id = "leave-site-domain";
  domain.className = "leave-menu-domain";

  var stayBtn = document.createElement("button");
  stayBtn.type = "button";
  stayBtn.setAttribute("role", "menuitem");
  stayBtn.setAttribute("data-act", "stay");

  var goBtn = document.createElement("button");
  goBtn.type = "button";
  goBtn.setAttribute("role", "menuitem");
  goBtn.setAttribute("data-act", "go");

  menu.appendChild(domain);
  menu.appendChild(stayBtn);
  menu.appendChild(goBtn);
  document.body.appendChild(menu);

  var current = null;

  function language() {
    var value = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (value.indexOf("fr") === 0) return "fr";
    if (value.indexOf("es") === 0) return "es";
    if (value.indexOf("zh") === 0) return "zh";
    return "en";
  }

  function copy() {
    return COPY[language()] || COPY.en;
  }

  function focus(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (err) {
      el.focus();
    }
  }

  function hostOf(link) {
    try {
      return new URL(link.href, window.location.href).host;
    } catch (err) {
      return "";
    }
  }

  function passesThrough(link) {
    if (!link || link.hasAttribute("download")) return true;
    var raw = (link.getAttribute("href") || "").replace(/^\s+|\s+$/g, "");
    if (!raw || raw.charAt(0) === "#") return true;
    var lower = raw.toLowerCase();
    if (lower.indexOf("mailto:") === 0 || lower.indexOf("tel:") === 0) return true;
    var url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (err) {
      return true;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return true;
    return url.host === window.location.host;
  }

  function paint() {
    var text = copy();
    domain.textContent = current ? hostOf(current) : "";
    stayBtn.textContent = text.stay;
    goBtn.textContent = text.go;
  }

  function mark(link) {
    link.setAttribute("aria-expanded", "true");
    link.setAttribute("aria-controls", "leave-site-menu");
  }

  function unmark(link) {
    if (!link) return;
    link.removeAttribute("aria-expanded");
    link.removeAttribute("aria-controls");
  }

  function place() {
    if (!current || menu.hidden) return;
    if (!current.isConnected) {
      close(false);
      return;
    }
    var rect = current.getBoundingClientRect();
    var margin = 8;
    var gap = 10;
    var vw = document.documentElement.clientWidth || window.innerWidth;
    var vh = window.innerHeight;
    var width = menu.offsetWidth;
    var height = menu.offsetHeight;
    var left = rect.left + rect.width / 2 - width / 2;
    if (left < margin) left = margin;
    if (left + width > vw - margin) left = Math.max(margin, vw - margin - width);
    var top = rect.bottom + gap;
    if (top + height > vh - margin) top = Math.max(margin, vh - margin - height);
    menu.style.left = Math.round(left) + "px";
    menu.style.top = Math.round(top) + "px";
    var caret = rect.left + rect.width / 2 - left;
    var inset = 16;
    if (caret < inset) caret = inset;
    if (caret > width - inset) caret = Math.max(inset, width - inset);
    menu.style.setProperty("--leave-caret", Math.round(caret) + "px");
  }

  function close(restore) {
    var link = current;
    if (menu.hidden && !link) return;
    current = null;
    menu.hidden = true;
    menu.classList.remove("is-opening");
    unmark(link);
    if (restore && link && link.isConnected) focus(link);
  }

  function open(link) {
    if (current && current !== link) unmark(current);
    current = link;
    paint();
    mark(link);
    menu.hidden = false;
    menu.classList.remove("is-opening");
    place();
    window.requestAnimationFrame(function () {
      if (current === link && !menu.hidden) menu.classList.add("is-opening");
    });
    focus(stayBtn);
  }

  function follow(link) {
    var target = (link.getAttribute("target") || "").replace(/^\s+|\s+$/g, "");
    var href = link.href;
    if (!target || target.toLowerCase() === "_self") {
      window.location.assign(href);
      return;
    }
    var opened = window.open(href, target);
    if (opened) {
      if (/noopener/i.test(link.getAttribute("rel") || "")) {
        try { opened.opener = null; } catch (err) {}
      }
      return;
    }
    window.location.assign(href);
  }

  function itemFrom(node) {
    if (!node || !node.closest) return null;
    return node.closest("[data-act]");
  }

  menu.addEventListener("click", function (e) {
    var item = itemFrom(e.target);
    if (!item || !current) return;
    var link = current;
    if (item.getAttribute("data-act") === "go") {
      close(false);
      follow(link);
      return;
    }
    close(true);
  });

  menu.addEventListener("keydown", function (e) {
    var items = [stayBtn, goBtn];
    var index = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      var dir = e.key === "ArrowDown" ? 1 : -1;
      var next = index < 0 ? 0 : (index + dir + items.length) % items.length;
      focus(items[next]);
    } else if (e.key === "Home") {
      e.preventDefault();
      focus(items[0]);
    } else if (e.key === "End") {
      e.preventDefault();
      focus(items[items.length - 1]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    }
  });

  menu.addEventListener("focusout", function () {
    window.setTimeout(function () {
      if (menu.hidden) return;
      if (menu.contains(document.activeElement)) return;
      close(false);
    }, 0);
  });

  document.addEventListener("click", function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var node = e.target;
    if (!node || node.nodeType !== 1) {
      if (!menu.hidden) close(false);
      return;
    }
    if (menu.contains(node)) return;
    var link = node.closest("a[href]");
    if (link && !passesThrough(link)) {
      e.preventDefault();
      if (current === link) close(true);
      else open(link);
      return;
    }
    if (!menu.hidden) close(false);
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || menu.hidden) return;
    e.preventDefault();
    e.stopPropagation();
    close(true);
  }, true);

  var scheduled = false;
  function onMove() {
    if (menu.hidden || scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      if (!menu.hidden) place();
    });
  }

  window.addEventListener("resize", onMove);
  window.addEventListener("scroll", onMove, true);

  new MutationObserver(function () {
    if (!menu.hidden) paint();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  paint();
})();
