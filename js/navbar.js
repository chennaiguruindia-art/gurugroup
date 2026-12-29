/**
 * Shared site navbar – injects consistent corporate biophilic markup
 * with mega-menu paths per page and scroll-aware header behavior.
 */
(function () {
  function getPaths() {
    const path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    const inServices = path.includes("/services/");
    const inSubfolder =
      /\/(services|contact|clients|gallery|who-we-are|career|where-we-do)\//.test(path) ||
      path.includes("/services/services.html");

    const root = inSubfolder ? "../" : "";
    const svc = inServices ? "services.html" : root + "services/services.html";
    const assets = inSubfolder ? "../assets/" : "assets/";

    return { root, svc, assets, isHome: !inSubfolder };
  }

  function serviceLink(svc, view, label, icon, desc, iconClass) {
    return (
      `<a class="mega-menu-link" href="${svc}?view=${view}" data-section=".${view}" data-label="${label}">` +
      `<div class="mega-icon ${iconClass}"><img src="${icon}" alt="${label}"></div>` +
      `<div><strong>${label}</strong><span>${desc}</span></div></a>`
    );
  }

  function buildNavbar() {
    const { root, svc, assets, isHome } = getPaths();

    const services = [
      ["horticulture-section", "HortiDot", assets + "gallery/icon/hartidot.webp", "Biophilic Design, Landscaping & Plant Care", "horti"],
      ["evdot-section", "EVDot", assets + "gallery/icon/evdot.webp", "Smart EV Charging Infrastructure", "evdot"],
      ["sol-section", "SolarDot", assets + "gallery/icon/solardot.webp", "Rooftop Solar EPC & Clean Energy", "solar"],
      ["pest-section", "Pest Control", assets + "gallery/icon/pest_control.webp", "Hygienic, Odourless Pest Management", "pest"],
      ["tools-section", "Tools", assets + "gallery/icon/tools.webp", "Professional Garden & Outdoor Equipment", "tools"],
    ]
      .map(([view, label, icon, desc, cls]) => serviceLink(svc, view, label, icon, desc, cls))
      .join("");

    const navClass = "navbar navbar-expand-lg fixed-top navbar-main navbar-home";

    return (
      `<div class="mega-menu-backdrop" id="megaBackdrop" aria-hidden="true"></div>` +
      `<nav class="${navClass}" id="siteNav">` +
      `<div class="container-fluid nav-container">` +
      `<a class="navbar-brand" href="${root}index.html">` +
      `<img class="navbar-brand-logo" alt="Guru Integrated Services" src="${assets}Logo.webp">` +
      `</a>` +
      `<button class="navbar-toggler border-0 nav-toggler-corp" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">` +
      `<i class="fa-solid fa-bars"></i></button>` +
      `<div class="collapse navbar-collapse" id="mainNav">` +
      `<ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">` +
      `<li class="nav-item nav-mega-item" id="aboutMegaItem">` +
      `<a class="nav-link nav-mega-trigger" href="${root}who-we-are/aboutus.html">Who We Are <i class="fa-solid fa-chevron-down mega-chevron"></i></a>` +
      `<div class="mega-menu-panel mega-menu-panel-about" role="menu" aria-label="Who We Are">` +
      `<div class="mega-menu-inner">` +
      `<div class="mega-menu-header">About — Guru Integrated Services</div>` +
      `<div class="mega-menu-grid mega-menu-grid-about">` +
      `<a class="mega-menu-link" href="${root}who-we-are/aboutus.html">` +
      `<div class="mega-icon about-icon"><i class="fa-solid fa-building fa-lg"></i></div>` +
      `<div><strong>About Us</strong><span>Our vision, mission &amp; 23+ years of excellence</span></div></a>` +
      `<a class="mega-menu-link" href="${root}gallery/gallery.html">` +
      `<div class="mega-icon gallery-icon"><i class="fa-solid fa-images fa-lg"></i></div>` +
      `<div><strong>Gallery</strong><span>Explore our landscape &amp; design showcase</span></div></a>` +
      `<a class="mega-menu-link" href="${root}career/career.html">` +
      `<div class="mega-icon career-icon"><i class="fa-solid fa-briefcase fa-lg"></i></div>` +
      `<div><strong>Careers</strong><span>Join our growing pan-India team</span></div></a>` +
      `</div>` +
      `</div></div></li>` +
      `<li class="nav-item nav-mega-item" id="servicesMegaItem">` +
      `<a class="nav-link nav-mega-trigger" href="${svc}">What We Do <i class="fa-solid fa-chevron-down mega-chevron"></i></a>` +
      `<div class="mega-menu-panel" role="menu" aria-label="What We Do">` +
      `<div class="mega-menu-inner">` +
      `<div class="mega-menu-header">What We Do — Guru Group</div>` +
      `<div class="mega-menu-grid">${services}</div>` +
      `<div class="mega-menu-footer">` +
      `<a href="${svc}" class="mega-menu-all"><i class="fa-solid fa-arrow-right"></i> View All Services</a>` +
      `</div></div></div></li>` +
      `<li class="nav-item"><a class="nav-link" href="${root}where-we-do/where-we-do.html">Where We Are</a></li>` +
      `<li class="nav-item"><a class="nav-link" href="${root}clients/clients.html">Clients</a></li>` +
      `</ul>` +
      `<div class="navbar-cta-wrap">` +
      `<a href="${root}contact/contact.html" class="btn-leaf-nav">Contact Us</a>` +
      `</div>` +
      `</div></div></nav>`
    );
  }

  function initScrollHeader() {
    const nav = document.getElementById("siteNav");
    if (!nav) return;

    let lastScroll = 0;
    const isHome = nav.classList.contains("navbar-home");

    function update() {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (y > 50) {
        nav.classList.add("nav-scrolled");
      } else {
        nav.classList.remove("nav-scrolled");
      }
      nav.classList.remove("scrolling-down");
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function inject() {
    const el = document.getElementById("site-navbar");
    if (!el) return;
    el.outerHTML = buildNavbar();
    initScrollHeader();
    document.dispatchEvent(new CustomEvent("navbar:ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();
