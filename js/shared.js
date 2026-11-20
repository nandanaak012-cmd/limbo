// shared.js — Nav, Footer, Scroll reveal, Mobile nav
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navLinks = [
    { href: 'index.html',    label: 'Home' },
    { href: 'services.html', label: 'Services' },
    { href: 'gallery.html',  label: 'Gallery' },
    { href: 'tyre-calc.html', label: 'Tyre Calc' },
    { href: 'enquire.html',  label: 'Enquire' },
    { href: 'book.html',     label: 'Book Now', cta: true },
  ];

  // Detect base path: works both locally (file://) and on GitHub Pages (/limbo/)
  function getBasePath() {
    const loc = window.location;
    if (loc.protocol === 'file:') {
      // Local file: derive path from the current file's directory
      const parts = loc.pathname.split('/');
      parts.pop(); // remove filename
      return parts.join('/') + '/';
    }
    // Web server: find the folder containing index.html
    const path = loc.pathname;
    const lastSlash = path.lastIndexOf('/');
    return loc.origin + path.substring(0, lastSlash + 1);
  }

  const BASE = getBasePath();

  // Logo — uses dynamic base path so it works locally and on GitHub Pages
  const LOGO_HTML = `<a href="${BASE}index.html" class="nav-logo">
    <img src="${BASE}limbo1 (1).png" alt="Limbo Performance" class="nav-logo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'"/>
    <span class="nav-logo-text" style="display:none">LIMBO <span>PERFORMANCE</span></span>
  </a>`;

  function buildNav() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    nav.innerHTML = `
      ${LOGO_HTML}
      <ul class="nav-links" id="navLinks">
        ${navLinks.map(l => `
          <li><a href="${BASE}${l.href}"
            class="${l.cta ? 'nav-cta' : ''}${currentPage === l.href ? ' active-link' : ''}"
          >${l.label}</a></li>
        `).join('')}
      </ul>
      <button class="hamburger" onclick="toggleMobileNav()" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    `;
  }

  function buildMobileNav() {
    const el = document.getElementById('mobile-nav');
    if (!el) return;
    el.innerHTML = `
      <button class="close-btn" onclick="toggleMobileNav()">✕</button>
      ${navLinks.map(l => `<a href="${BASE}${l.href}" onclick="toggleMobileNav()">${l.label}</a>`).join('')}
    `;
  }

  function buildFooter() {
    const el = document.getElementById('main-footer');
    if (!el) return;
    el.innerHTML = `
      <div class="footer-top">
        <div class="footer-brand">
          ${LOGO_HTML.replace('class="nav-logo"', 'class="nav-logo"')}
          <p>Premium automotive customization in Bengaluru — Limbo Performance. Crafting automotive artistry since 2012, one paint job, one wrap, one tyre at a time.</p>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="${BASE}services.html">Custom Painting</a></li>
            <li><a href="${BASE}services.html">Vinyl Wrapping</a></li>
            <li><a href="${BASE}services.html">Accessories</a></li>
            <li><a href="${BASE}services.html">Tyre Upsizing</a></li>
            <li><a href="${BASE}services.html">Detailing</a></li>
            <li><a href="${BASE}services.html">Bike Customization</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="${BASE}gallery.html">Portfolio</a></li>
            <li><a href="${BASE}tyre-calc.html">Tyre Calculator</a></li>
            <li><a href="${BASE}book.html">Book a Service</a></li>
            <li><a href="${BASE}enquire.html">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">YouTube</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">WhatsApp Channel</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2024 Limbo Performance. All rights reserved.</span>
        <span>
          <a href="tel:+918590969243" style="color:inherit;text-decoration:none;">+91 8590969243</a>
          &nbsp;·&nbsp; Hennur-Bagalur Road, Bengaluru — 562149
        </span>
      </div>
    `;
  }

  window.toggleMobileNav = function () {
    document.getElementById('mobile-nav').classList.toggle('open');
  };

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
  }

  function initNavScroll() {
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('main-nav');
      if (nav) nav.style.boxShadow = scrollY > 40 ? '0 4px 40px rgba(0,0,0,0.5)' : 'none';
    });
  }

  window.showToast = function (msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg || '✓ Done!';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3500);
  };

  document.addEventListener('DOMContentLoaded', () => {
    buildNav();
    buildMobileNav();
    buildFooter();
    initReveal();
    initNavScroll();
  });
})();