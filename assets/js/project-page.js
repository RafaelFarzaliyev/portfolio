/* Rəfael Fərzəliyev — Project Detail Page Controller (rebuilt from scratch) */

(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var THEME_KEY = "rf-portfolio-theme";
  var LANG_KEY = "rf-portfolio-lang";
  var projectSlug = body.getAttribute("data-project") || "";

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }

  function isSafeUrl(url) {
    if (!url) return false;
    var cleaned = String(url).replace(/[\t\n\r]/g, "").trim();
    if (!cleaned) return false;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(cleaned)) return true;
    return /^(https?:|mailto:|tel:)/i.test(cleaned);
  }

  function resolvePath(obj, path) {
    var parts = String(path || "").replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  /* ---------------- Theme Toggle ---------------- */
  var themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    body.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function getPreferredTheme() {
    var preset = root.getAttribute("data-theme");
    if (preset === "light" || preset === "dark") return preset;
    try {
      var stored = localStorage.getItem(THEME_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (e) { /* ignore */ }
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") || body.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------------- Render Project Detail ---------------- */
  var langButtons = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang) {
    var site = window.SITE_CONTENT && window.SITE_CONTENT[lang];
    var detailsRoot = window.PROJECT_DETAILS && window.PROJECT_DETAILS[lang];
    if (!detailsRoot || !detailsRoot.projects || !detailsRoot.projects[projectSlug]) return;

    var ui = detailsRoot.ui;
    var proj = detailsRoot.projects[projectSlug];

    if (site) {
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var val = resolvePath(site, el.getAttribute("data-i18n"));
        if (typeof val === "string") el.textContent = val;
      });
      document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        var val = resolvePath(site, el.getAttribute("data-i18n-aria"));
        if (typeof val === "string") el.setAttribute("aria-label", val);
      });
    }

    root.setAttribute("lang", lang);
    document.title = proj.title + " — " + (lang === "en" ? "Rafael Farzaliyev" : "Rəfael Fərzəliyev");

    var metaDesc = document.getElementById("meta-description");
    if (metaDesc) metaDesc.setAttribute("content", proj.subtitle);

    var backLinkText = document.getElementById("back-link-text");
    if (backLinkText) backLinkText.textContent = ui.backToProjects;

    var eyebrowEl = document.getElementById("proj-eyebrow");
    var titleEl = document.getElementById("proj-title");
    var subtitleEl = document.getElementById("proj-subtitle");
    if (eyebrowEl) eyebrowEl.textContent = proj.eyebrow;
    if (titleEl) titleEl.textContent = proj.title;
    if (subtitleEl) subtitleEl.textContent = proj.subtitle;

    var heroImgEl = document.getElementById("proj-hero-img");
    if (heroImgEl && isSafeUrl(proj.image)) {
      heroImgEl.setAttribute("src", proj.image);
      heroImgEl.setAttribute("alt", proj.title);
    }

    var specsEl = document.getElementById("proj-specs");
    if (specsEl) {
      specsEl.innerHTML = (proj.specs || []).map(function (s) {
        return (
          '<div class="spec-item">' +
            '<span class="spec-label">' + escapeHtml(s.label) + '</span>' +
            '<span class="spec-value">' + escapeHtml(s.value) + '</span>' +
          '</div>'
        );
      }).join("");
    }

    var overviewTitleEl = document.getElementById("overview-title");
    var overviewBodyEl = document.getElementById("proj-overview");
    if (overviewTitleEl) overviewTitleEl.textContent = ui.overviewTitle;
    if (overviewBodyEl) {
      overviewBodyEl.innerHTML = (proj.overview || []).map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      }).join("");
    }

    var featuresTitleEl = document.getElementById("features-title");
    var featuresGridEl = document.getElementById("proj-features");
    if (featuresTitleEl) featuresTitleEl.textContent = ui.featuresTitle;
    if (featuresGridEl) {
      featuresGridEl.innerHTML = (proj.features || []).map(function (f, idx) {
        var num = (idx + 1 < 10 ? "0" : "") + (idx + 1);
        return (
          '<article class="detail-feature-card">' +
            '<span class="detail-num">' + num + '</span>' +
            '<h3>' + escapeHtml(f.title) + '</h3>' +
            '<p>' + escapeHtml(f.desc) + '</p>' +
          '</article>'
        );
      }).join("");
    }

    var archTitleEl = document.getElementById("arch-title");
    var archListEl = document.getElementById("proj-arch");
    if (archTitleEl) archTitleEl.textContent = ui.architectureTitle;
    if (archListEl) {
      archListEl.innerHTML = (proj.architecture || []).map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      }).join("");
    }

    var limTitleEl = document.getElementById("lim-title");
    var limListEl = document.getElementById("proj-lim");
    if (limTitleEl) limTitleEl.textContent = ui.limitationsTitle;
    if (limListEl) {
      limListEl.innerHTML = (proj.limitations || []).map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
      }).join("");
    }

    var stackTitleEl = document.getElementById("stack-title");
    var stackEl = document.getElementById("proj-stack");
    if (stackTitleEl) stackTitleEl.textContent = ui.stackTitle;
    if (stackEl) {
      stackEl.innerHTML = (proj.stack || []).map(function (t) {
        return "<span>" + escapeHtml(t) + "</span>";
      }).join("");
    }

    var pagerEl = document.getElementById("proj-pager");
    if (pagerEl) {
      var prevProj = proj.prev && detailsRoot.projects[proj.prev];
      var nextProj = proj.next && detailsRoot.projects[proj.next];
      var prevHtml = prevProj
        ? '<a class="pager-link pager-prev" href="./' + escapeAttr(prevProj.slug) + '.html">' +
            '<span class="pager-dir">&larr; ' + escapeHtml(ui.prevProject) + '</span>' +
            '<span class="pager-title">' + escapeHtml(prevProj.title) + '</span>' +
          '</a>'
        : "<span></span>";
      var nextHtml = nextProj
        ? '<a class="pager-link pager-next" href="./' + escapeAttr(nextProj.slug) + '.html">' +
            '<span class="pager-dir">' + escapeHtml(ui.nextProject) + ' &rarr;</span>' +
            '<span class="pager-title">' + escapeHtml(nextProj.title) + '</span>' +
          '</a>'
        : "<span></span>";
      pagerEl.innerHTML = prevHtml + nextHtml;
    }

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function getPreferredLanguage() {
    try {
      var stored = localStorage.getItem(LANG_KEY);
      if (stored === "az" || stored === "en") return stored;
    } catch (e) { /* ignore */ }
    return "az";
  }

  applyLanguage(getPreferredLanguage());

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      applyLanguage(lang);
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    });
  });

  /* ---------------- Mobile Navigation ---------------- */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var siteHeader = document.querySelector(".site-header");

  function closeMobileNav() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) {
        closeMobileNav();
        menuToggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (mobileNav.classList.contains("open") && siteHeader && !siteHeader.contains(e.target)) {
        closeMobileNav();
      }
    });
  }

  /* ---------------- Scroll Progress & Header ---------------- */
  var scrollProgress = document.getElementById("scroll-progress");
  var ticking = false;
  function updateScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var docH = root.scrollHeight - window.innerHeight;
    if (scrollProgress && docH > 0) {
      scrollProgress.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / docH)) + ")";
    }
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 16);
    }
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
