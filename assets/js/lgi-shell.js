/* Law Guide India — Shared Masthead, Footer, Breadcrumbs, Language Switch, Reading List & Speech */
(function () {
  "use strict";

  const SITE_NAME = "Law Guide India";
  const REPO_URL = "https://github.com/AbhishekPatel9305/Law-Guide-India";
  const LANG_KEY = "lgi-ui-lang";
  const SAVE_KEY = "lgi-reading-list-v1";

  const I18N = {
    en: {
      utilityNote: "Independent public legal education platform · Not a government website",
      emergency: "Emergency: 112",
      searchBtn: "Search",
      navExplore: "Explore Laws",
      navLearn: "Learn",
      navResources: "Resources",
      navAbout: "About",
      tagline: "LAW, MADE UNDERSTANDABLE",
      disclaimerTitle: "Educational Information Only.",
      disclaimerBody:
        "Law Guide India is an independent legal-awareness and public education platform, not a government website, law firm, or legal aid authority. Content does not constitute legal advice or create an advocate-client relationship. Laws, rules, commencement dates, and procedures change and vary by jurisdiction and facts. Always verify the current enacted text and consult a qualified advocate or Legal Services Authority for advice on a specific matter."
    },
    hi: {
      utilityNote: "स्वतंत्र सार्वजनिक विधिक शिक्षा मंच · यह सरकारी वेबसाइट नहीं है",
      emergency: "आपातकालीन: 112",
      searchBtn: "खोजें",
      navExplore: "कानून देखें",
      navLearn: "सीखें",
      navResources: "संसाधन",
      navAbout: "परिचय",
      tagline: "कानून, सरल भाषा में",
      disclaimerTitle: "केवल शैक्षिक जानकारी।",
      disclaimerBody:
        "Law Guide India एक स्वतंत्र विधिक जागरूकता और शिक्षा मंच है — यह सरकारी वेबसाइट, लॉ फ़र्म या विधिक सहायता प्राधिकरण नहीं है। यहाँ दी गई सामग्री विधिक सलाह नहीं है। कानून, नियम और प्रक्रियाएँ समय व राज्य के अनुसार बदलती रहती हैं। किसी भी कानूनी मामले में आधिकारिक अधिनियम अवश्य जाँचें और योग्य अधिवक्ता या विधिक सेवा प्राधिकरण से सलाह लें।"
    }
  };

  function currentPage() {
    const p = location.pathname.split("/").pop();
    return p && p.length ? p : "index.html";
  }

  function getLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "hi" || q === "en") {
      try { localStorage.setItem(LANG_KEY, q); } catch (e) {}
      return q;
    }
    try { return localStorage.getItem(LANG_KEY) === "hi" ? "hi" : "en"; } catch (e) { return "en"; }
  }

  function setLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLang(lang);
    document.dispatchEvent(new CustomEvent("lgi:langchange", { detail: { lang } }));
  }

  function applyLang(lang) {
    const t = I18N[lang] || I18N.en;
    document.documentElement.setAttribute("data-ui-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.querySelectorAll(".lang-switch button").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  const NAV_GROUPS = [
    {
      labelKey: "navExplore",
      label: "Explore Laws",
      pages: ["acts.html", "act-reader.html", "constitution.html", "state-laws.html"],
      items: [
        ["acts.html", "Acts & Sections Library", "75 Central, State & UT Acts indexed"],
        ["constitution.html", "Constitution & Rights", "Preamble, Articles, Duties & DPSP"],
        ["state-laws.html", "State & UT Laws", "All 28 States and 8 Union Territories"],
        ["index.html#topics", "Browse by Legal Subject", "16 core areas of Indian law"]
      ]
    },
    {
      labelKey: "navLearn",
      label: "Learn",
      pages: ["guides.html", "legal-pathway.html", "case-law.html", "glossary.html"],
      items: [
        ["guides.html", "Legal Guides & Procedures", "Step-by-step plain-language articles"],
        ["legal-pathway.html", "Legal Pathway Finder", "Offline problem-to-pathway navigator"],
        ["case-law.html", "Landmark Case Law", "Verified Supreme Court judgments"],
        ["glossary.html", "Legal Glossary", "42 terms explained with examples"]
      ]
    },
    {
      labelKey: "navResources",
      label: "Resources",
      pages: ["documents.html", "legal-help.html", "legal-navigator.html", "languages.html"],
      items: [
        ["documents.html", "Documents & Templates", "8 editable starter drafts & checklists"],
        ["legal-help.html", "Legal Aid & Institutions", "NALSA, courts, helplines & commissions"],
        ["legal-navigator.html", "Issue Navigator", "Quick routing by problem type"],
        ["languages.html", "Languages", "English, Hindi & 22 Scheduled Languages"]
      ]
    }
  ];

  function renderHeader() {
    const host = document.getElementById("lgi-header");
    if (!host) return;
    const page = currentPage();
    const lang = getLang();
    const t = I18N[lang];

    const groupsHtml = NAV_GROUPS.map((g, i) => {
      const active = g.pages.includes(page) ? ' data-active="true"' : "";
      const links = g.items
        .map(([href, title, desc]) =>
          `<a href="${href}"${page === href ? ' aria-current="page"' : ""}>${title}<span>${desc}</span></a>`
        )
        .join("");
      return `<div class="nav-group" data-group="${i}">
        <button type="button" class="nav-drop-btn" aria-expanded="false"${active} data-i18n="${g.labelKey}">${g.label}</button>
        <div class="nav-menu" role="menu">${links}</div>
      </div>`;
    }).join("");

    host.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <div class="utility-bar">
        <div class="container utility-inner">
          <span class="utility-note" data-i18n="utilityNote">${t.utilityNote}</span>
          <div class="utility-actions">
            <a href="tel:112" data-i18n="emergency">${t.emergency}</a>
            <div class="lang-switch" role="group" aria-label="Interface language">
              <button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
              <button type="button" data-lang="hi" aria-pressed="${lang === "hi"}">हिं</button>
            </div>
          </div>
        </div>
      </div>
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="Law Guide India home">
            <img src="logo.png" class="brand-mark" alt="" width="34" height="34">
            <span class="brand-text">
              <strong>Law Guide <em>India</em></strong>
              <small data-i18n="tagline">${t.tagline}</small>
            </span>
          </a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="lgi-nav">Menu</button>
          <nav class="nav-primary" id="lgi-nav" aria-label="Main navigation">
            ${groupsHtml}
            <a class="nav-link" href="about.html"${page === "about.html" ? ' aria-current="page"' : ""} data-i18n="navAbout">${t.navAbout}</a>
            <a class="nav-search-btn" href="search.html"${page === "search.html" ? ' aria-current="page"' : ""}>⌕ <span data-i18n="searchBtn">${t.searchBtn}</span></a>
          </nav>
        </div>
      </header>`;

    // Wire language switcher
    host.querySelectorAll(".lang-switch button").forEach(btn => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    // Wire mobile nav toggle
    const toggle = host.querySelector(".nav-toggle");
    const nav = host.querySelector("#lgi-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "Close" : "Menu";
      });
    }

    // Wire accessible dropdown toggles
    host.querySelectorAll(".nav-group").forEach(group => {
      const btn = group.querySelector(".nav-drop-btn");
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const isOpen = group.dataset.open === "true";
        host.querySelectorAll(".nav-group").forEach(g => {
          g.dataset.open = "false";
          g.querySelector(".nav-drop-btn").setAttribute("aria-expanded", "false");
        });
        group.dataset.open = String(!isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    });
    document.addEventListener("click", () => {
      host.querySelectorAll(".nav-group").forEach(g => {
        g.dataset.open = "false";
        g.querySelector(".nav-drop-btn").setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderFooter() {
    const host = document.getElementById("lgi-footer");
    if (!host) return;
    const lang = getLang();
    const t = I18N[lang];
    const year = new Date().getFullYear();

    host.innerHTML = `
      <aside class="disclaimer-band" aria-label="Legal disclaimer">
        <div class="container">
          <strong data-i18n="disclaimerTitle">${t.disclaimerTitle}</strong>
          <span data-i18n="disclaimerBody">${t.disclaimerBody}</span>
        </div>
      </aside>
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <strong>Law Guide <em>India</em></strong>
              <p>An independent public legal-education platform making Indian law readable, structured, and verifiable — directly on one site.</p>
              <p style="margin-top:10px;font-size:0.82rem;">Primary sources consulted: <a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener">India Code</a> · <a href="https://legislative.gov.in/" target="_blank" rel="noopener">Legislative Dept</a> · <a href="https://www.sci.gov.in/" target="_blank" rel="noopener">Supreme Court</a></p>
            </div>
            <div class="footer-col">
              <h4>Knowledge Library</h4>
              <ul>
                <li><a href="acts.html">Acts &amp; Sections Library</a></li>
                <li><a href="constitution.html">Constitution &amp; Rights</a></li>
                <li><a href="guides.html">Legal Guides &amp; Procedures</a></li>
                <li><a href="case-law.html">Landmark Case Law</a></li>
                <li><a href="glossary.html">Legal Glossary</a></li>
                <li><a href="state-laws.html">State &amp; UT Laws</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Citizen Tools</h4>
              <ul>
                <li><a href="search.html">Unified Legal Search</a></li>
                <li><a href="legal-pathway.html">Legal Pathway Finder</a></li>
                <li><a href="documents.html">Documents &amp; Templates</a></li>
                <li><a href="legal-help.html">Legal Aid &amp; Institutions</a></li>
                <li><a href="legal-navigator.html">Issue Navigator</a></li>
                <li><a href="languages.html">Languages (EN / HI / 22)</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Governance &amp; Policies</h4>
              <ul>
                <li><a href="about.html">About Us</a></li>
                <li><a href="about.html#editorial-policy">Editorial Policy</a></li>
                <li><a href="about.html#verification-policy">Source Verification Policy</a></li>
                <li><a href="about.html#accessibility">Accessibility Statement</a></li>
                <li><a href="privacy.html">Privacy Policy &amp; Terms</a></li>
                <li><a href="privacy.html#disclaimer">Legal Disclaimer</a></li>
                <li><a href="contact.html">Contact &amp; Corrections</a></li>
                <li><a href="sitemap.xml">XML Sitemap</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${year} ${SITE_NAME} · Independent educational initiative · No advocate-client relationship</span>
            <span><a href="${REPO_URL}" target="_blank" rel="noopener">Open Repository (GitHub)</a> · <a href="#lgi-header">Back to top ↑</a></span>
          </div>
        </div>
      </footer>`;
  }

  function renderReadingWidget() {
    if (document.querySelector(".reading-widget")) return;
    const readList = () => {
      try { return JSON.parse(localStorage.getItem(SAVE_KEY) || "[]"); } catch (e) { return []; }
    };
    const writeList = items => {
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(items)); } catch (e) {}
    };

    const wrap = document.createElement("aside");
    wrap.className = "reading-widget no-print";
    wrap.setAttribute("aria-label", "Saved reading list");
    wrap.innerHTML = `
      <button type="button" class="reading-toggle" aria-expanded="false">Saved list <b class="reading-count">0</b></button>
      <div class="reading-panel" hidden>
        <div class="reading-panel-head">
          <strong>Saved on this device</strong>
          <button type="button" class="reading-close" aria-label="Close saved list">×</button>
        </div>
        <div class="reading-items"></div>
        <p class="muted small reading-empty">Save any Act, guide, case, or glossary term for later reading. Stored only in your browser.</p>
      </div>`;
    document.body.appendChild(wrap);

    const toggle = wrap.querySelector(".reading-toggle");
    const panel = wrap.querySelector(".reading-panel");
    const itemsBox = wrap.querySelector(".reading-items");
    const countEl = wrap.querySelector(".reading-count");
    const emptyEl = wrap.querySelector(".reading-empty");

    function render() {
      const items = readList();
      countEl.textContent = String(items.length);
      itemsBox.innerHTML = "";
      items.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "reading-row";
        const a = document.createElement("a");
        a.href = item.href;
        a.textContent = item.title;
        const rm = document.createElement("button");
        rm.type = "button";
        rm.textContent = "×";
        rm.setAttribute("aria-label", "Remove " + item.title);
        rm.addEventListener("click", () => {
          const next = readList();
          next.splice(idx, 1);
          writeList(next);
          render();
        });
        row.append(a, rm);
        itemsBox.append(row);
      });
      emptyEl.hidden = items.length > 0;
    }

    toggle.addEventListener("click", () => {
      const open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
    wrap.querySelector(".reading-close").addEventListener("click", () => {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    });

    window.LGI = window.LGI || {};
    window.LGI.saveReadingItem = (title, href) => {
      const items = readList();
      if (!items.some(x => x.title === title && x.href === href)) {
        items.push({ title, href });
        writeList(items);
        render();
      }
      return true;
    };
    window.LGI.speak = text => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = getLang() === "hi" ? "hi-IN" : "en-IN";
      window.speechSynthesis.speak(u);
    };
    window.LGI.esc = s =>
      String(s ?? "").replace(/[&<>"']/g, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
      );
    window.LGI.getLang = getLang;
    window.LGI.setLang = setLang;
    render();
  }

  function init() {
    renderHeader();
    renderFooter();
    renderReadingWidget();
    applyLang(getLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
