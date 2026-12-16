/* Rəfael Fərzəliyev — Portfolio interactions
   - Theme toggle (persisted in localStorage, zero-FOUC via theme-init.js)
   - Language toggle AZ/EN, driven by assets/js/content.js (persisted in localStorage)
   - Mobile navigation (Escape + outside-click close)
   - Scroll-reveal for sections
   - Accurate scroll-spy active nav-link highlighting
   - Scroll progress bar, elevated header, back-to-top, and contact copy toast
   No backend, no external runtime dependencies — safe for static hosting. */

(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var THEME_KEY = "rf-portfolio-theme";
  var LANG_KEY = "rf-portfolio-lang";

  /* ---------------- Portrait fallback ---------------- */
  var portraitImg = document.getElementById("portrait-img");
  if (portraitImg) {
    portraitImg.addEventListener("error", function () {
      portraitImg.style.display = "none";
    });
  }

  /* ---------------- Small path-lookup helper ---------------- */
  function resolvePath(obj, path) {
    var parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
    var current = obj;
    for (var i = 0; i < parts.length; i++) {
      if (current == null) return undefined;
      current = current[parts[i]];
    }
    return current;
  }

  /* ---------------- Theme toggle ---------------- */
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

  /* ---------------- Language toggle & Dynamic rendering ---------------- */
  var langButtons = document.querySelectorAll(".lang-btn");
  var i18nEls = document.querySelectorAll("[data-i18n]");
  var i18nAriaEls = document.querySelectorAll("[data-i18n-aria]");
  var i18nHrefEls = document.querySelectorAll("[data-i18n-href]");
  var metaDescription = document.getElementById("meta-description");
  var ogTitle = document.getElementById("og-title");
  var ogDescription = document.getElementById("og-description");
  var currentLang = "az";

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

  function renderInto(containerId, items, templateFn) {
    var el = document.getElementById(containerId);
    if (!el) return;
    items = items || [];
    el.innerHTML = items.map(templateFn).join("");
  }

  function renderAboutStats(content) {
    var stats = content.about && content.about.stats;
    renderInto("about-stats", stats, function (stat) {
      return (
        '<div class="stat-card">' +
          '<span class="label">' + escapeHtml(stat.label) + '</span>' +
          '<span class="value">' + escapeHtml(stat.value) + '</span>' +
        '</div>'
      );
    });
  }

  function renderTimeline(containerId, items) {
    renderInto(containerId, items, function (item) {
      var bullets = (item.bullets || []).map(function (b) {
        return "<li>" + escapeHtml(b) + "</li>";
      }).join("");
      return (
        '<div class="timeline-item">' +
          '<span class="period">' + escapeHtml(item.period) + '</span>' +
          '<h3>' + escapeHtml(item.title) + '</h3>' +
          '<span class="org">' + escapeHtml(item.org) + '</span>' +
          '<ul>' + bullets + '</ul>' +
        '</div>'
      );
    });
  }

  function renderSkillCategories(content) {
    var categories = content.skills && content.skills.categories;
    renderInto("skills-categories", categories, function (cat) {
      var items = (cat.items || []).map(function (i) {
        return "<li>" + escapeHtml(i) + "</li>";
      }).join("");
      return (
        '<div class="skill-card">' +
          '<h3>' + escapeHtml(cat.title) + '</h3>' +
          '<ul>' + items + '</ul>' +
        '</div>'
      );
    });
  }

  var CERT_OPEN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';

  function renderCertifications(content) {
    var items = content.certifications && content.certifications.items;
    renderInto("cert-list", items, function (item) {
      var rawHref = item.link ? item.link : (item.file ? "assets/certificates/" + item.file : "");
      var href = isSafeUrl(rawHref) ? rawHref : "";
      var tag = href ? "a" : "div";
      var openAttrs = href ? ' href="' + escapeAttr(href) + '" target="_blank" rel="noopener noreferrer"' : "";
      var openLabel = (content.certifications && content.certifications.open) || "";
      var openHint = href
        ? '<span class="cert-open">' + CERT_OPEN_ICON + '<span>' + escapeHtml(openLabel) + '</span></span>'
        : "";
      return (
        "<" + tag + ' class="cert-card"' + openAttrs + ">" +
          '<div class="cert-seal" aria-hidden="true">' + escapeHtml(item.seal) + '</div>' +
          '<div>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
            '<span class="issuer">' + escapeHtml(item.issuer) + '</span>' +
            '<p>' + escapeHtml(item.description) + '</p>' +
            openHint +
          '</div>' +
        "</" + tag + ">"
      );
    });
  }

  function renderLanguages(content) {
    var langs = content.skills && content.skills.languages;
    renderInto("lang-list", langs, function (lang) {
      return (
        '<li class="lang-bar-row">' +
          '<span>' + escapeHtml(lang.name) + '</span>' +
          '<span class="lang-level">' + escapeHtml(lang.level) + '</span>' +
        '</li>'
      );
    });
  }

  function renderProjects(content) {
    var items = content.projects && content.projects.items;
    renderInto("project-list", items, function (proj) {
      var tags = (proj.tags || []).map(function (t) {
        return "<span>" + escapeHtml(t) + "</span>";
      }).join("");
      var bullets = (proj.bullets || []).map(function (b) {
        return "<li>" + escapeHtml(b) + "</li>";
      }).join("");
      var isInternalPage = Boolean(proj.page);
      var rawHref = proj.page ? proj.page : (proj.link ? proj.link : (proj.file ? "assets/projects/" + proj.file : ""));
      var href = isSafeUrl(rawHref) ? rawHref : "";
      var tag = href ? "a" : "div";
      var openAttrs = "";
      if (href) {
        openAttrs = isInternalPage
          ? ' href="' + escapeAttr(href) + '"'
          : ' href="' + escapeAttr(href) + '" target="_blank" rel="noopener noreferrer"';
      }
      var openLabel = (content.projects && content.projects.open) || "";
      var openHint = href
        ? '<span class="project-open">' + CERT_OPEN_ICON + '<span>' + escapeHtml(openLabel) + '</span></span>'
        : "";
      var imgSrc = (proj.image && isSafeUrl(proj.image)) ? proj.image : "";
      var thumbHtml = imgSrc
        ? '<div class="project-thumb"><img src="' + escapeAttr(imgSrc) + '" alt="' + escapeAttr(proj.itemTitle) + '" loading="lazy"></div>'
        : "";
      var cardClass = "project-card" + (imgSrc ? " project-card--has-thumb" : " project-card--wide");
      return (
        "<" + tag + ' class="' + cardClass + '"' + openAttrs + ">" +
          thumbHtml +
          '<div class="project-body">' +
            '<span class="clause">' + escapeHtml(proj.tagline) + '</span>' +
            '<h3>' + escapeHtml(proj.itemTitle) + '</h3>' +
            '<p>' + escapeHtml(proj.description) + '</p>' +
            '<div class="project-tags">' + tags + '</div>' +
            '<ul>' + bullets + '</ul>' +
            openHint +
          '</div>' +
        "</" + tag + ">"
      );
    });
  }

  var CONTACT_ICONS = {
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L7.9 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z"/>',
    linkedin: '<path d="M6.5 8.5v9M6.5 5.5v.01M11 17.5v-5c0-1.7 1-3 3-3s3 1.3 3 3v5M11 12.5v5"/>',
    telegram: '<path d="M21 4 3 11.2l6 2.2M21 4l-3 16-6-4.6M21 4 9.6 15.3M9 13.4V18l2.6-2.6"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.4"/><circle cx="16.6" cy="7.4" r="0.6" fill="currentColor" stroke="none"/>',
    whatsapp: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
    facebook: '<path d="M14 21v-7h2.5l.5-3H14V9c0-1 .3-1.7 1.7-1.7H17V4.6C16.7 4.6 15.7 4.5 14.6 4.5 12.2 4.5 10.5 6 10.5 8.7V11H8v3h2.5v7Z"/>',
    github: '<path d="M12 3a9 9 0 0 0-2.8 17.6c.4.1.6-.2.6-.4v-1.6c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.7.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.4 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.5 0c1.7-1.1 2.5-.9 2.5-.9.5 1.3.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.7v2.4c0 .2.2.5.6.4A9 9 0 0 0 12 3Z"/>',
    website: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.2 2.3 3.4 5.2 3.4 8.5s-1.2 6.2-3.4 8.5c-2.2-2.3-3.4-5.2-3.4-8.5S9.8 5.8 12 3.5Z"/>',
    x: '<path d="M5 5l14 14M19 5 5 19"/>',
    "default": '<path d="M9 15l6-6M9.5 6.5h5A3.5 3.5 0 0 1 18 10a3.5 3.5 0 0 1-3.5 3.5H13M14.5 17.5h-5A3.5 3.5 0 0 1 6 14a3.5 3.5 0 0 1 3.5-3.5H11"/>'
  };

  var COPY_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

  function renderContactMethods(content) {
    var methods = content.contact && content.contact.methods;
    renderInto("contact-methods", methods, function (m) {
      var glyph = CONTACT_ICONS[m.icon] || CONTACT_ICONS["default"];
      var href = isSafeUrl(m.href) ? m.href : "#";
      var external = /^https?:\/\//i.test(href);
      var target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      var canCopy = m.icon === "email" || m.icon === "phone";
      var copyBtn = canCopy
        ? '<button type="button" class="contact-copy-btn" data-copy="' + escapeAttr(m.value) + '" aria-label="' + escapeAttr(m.label + ": " + m.value) + '">' + COPY_ICON + '</button>'
        : "";
      return (
        '<div class="contact-row">' +
          '<a class="contact-link" href="' + escapeAttr(href) + '"' + target + '>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' + glyph + '</svg>' +
            '<span><span class="clabel">' + escapeHtml(m.label) + '</span><span>' + escapeHtml(m.value) + '</span></span>' +
          '</a>' +
          copyBtn +
        '</div>'
      );
    });
  }

  /* ---------------- Toast helper ---------------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
      setTimeout(function () {
        if (!toastEl.classList.contains("is-visible")) toastEl.hidden = true;
      }, 220);
    }, 2000);
  }

  var contactMethodsEl = document.getElementById("contact-methods");
  if (contactMethodsEl) {
    contactMethodsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".contact-copy-btn");
      if (!btn) return;
      var value = btn.getAttribute("data-copy");
      if (!value) return;
      var content = window.SITE_CONTENT && window.SITE_CONTENT[currentLang];
      var msg = (content && content.copySuccess) ? content.copySuccess + ": " + value : value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          showToast(msg);
        }).catch(function () {
          showToast(value);
        });
      } else {
        showToast(value);
      }
    });
  }

  function applyLanguage(lang) {
    var content = window.SITE_CONTENT && window.SITE_CONTENT[lang];
    if (!content) return;
    currentLang = lang;

    i18nEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = resolvePath(content, key);
      if (typeof value === "string") el.textContent = value;
    });

    renderAboutStats(content);
    renderTimeline("experience-timeline", content.experience && content.experience.items);
    renderTimeline("education-timeline", content.education && content.education.items);
    renderSkillCategories(content);
    renderLanguages(content);
    renderCertifications(content);
    renderProjects(content);
    renderContactMethods(content);

    i18nAriaEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var value = resolvePath(content, key);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    i18nHrefEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-href");
      var value = resolvePath(content, key);
      if (typeof value === "string") el.setAttribute("href", value);
    });

    root.setAttribute("lang", lang);
    if (content.meta) {
      document.title = content.meta.title;
      if (metaDescription) metaDescription.setAttribute("content", content.meta.description);
      if (ogTitle) ogTitle.setAttribute("content", content.meta.title);
      if (ogDescription) ogDescription.setAttribute("content", content.meta.description);
    }

    langButtons.forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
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

  /* ---------------- Mobile navigation ---------------- */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var siteHeader = document.getElementById("site-header");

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

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- Scroll-spy, Progress Bar, Header & Back-to-Top ---------------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = document.querySelectorAll(".nav-links a, .mobile-nav a");
  var scrollProgress = document.getElementById("scroll-progress");
  var backToTop = document.getElementById("back-to-top");
  var ticking = false;

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", match);
    });
  }

  function updateOnScroll() {
    ticking = false;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var docHeight = root.scrollHeight - window.innerHeight;

    if (scrollProgress && docHeight > 0) {
      var pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgress.style.transform = "scaleX(" + (pct / 100) + ")";
    }

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 16);
    }

    if (backToTop) {
      var showTop = scrollY > 420;
      if (showTop) {
        backToTop.hidden = false;
        requestAnimationFrame(function () { backToTop.classList.add("is-visible"); });
      } else {
        backToTop.classList.remove("is-visible");
      }
    }

    if (sections.length) {
      var activeId = "";
      var marker = 130;
      if (scrollY + window.innerHeight >= root.scrollHeight - 40) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (var i = 0; i < sections.length; i++) {
          var rect = sections[i].getBoundingClientRect();
          if (rect.top <= marker && rect.bottom > marker) {
            activeId = sections[i].id;
            break;
          }
          if (rect.top <= marker) {
            activeId = sections[i].id;
          }
        }
      }
      if (activeId) setActiveLink(activeId);
    }
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });

  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- Footer year ---------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
