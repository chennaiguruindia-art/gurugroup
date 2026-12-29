// Counter variables (used by counter.js)
let section_counter = document.querySelector('#section_counter');
let counters = document.querySelectorAll('.counter');

function initActiveNav() {
  const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();

  document.querySelectorAll('.navbar-main .nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase().split('?')[0];
    link.classList.remove('active');

    if (path.endsWith('/index.html') || path.endsWith('/') && !path.includes('/services/') && !path.includes('/contact/') && !path.includes('/clients/') && !path.includes('/gallery/') && !path.includes('/who-we-are/') && !path.includes('/career/')) {
      if (href === 'index.html' || href.endsWith('/index.html')) link.classList.add('active');
    } else if (path.includes('/who-we-are/') && href.includes('aboutus')) {
      link.classList.add('active');
    } else if (path.includes('/services/') && href.includes('services.html') && link.classList.contains('nav-mega-trigger')) {
      link.classList.add('active');
    } else if (path.includes('/clients/') && href.includes('clients')) {
      link.classList.add('active');
    } else if (path.includes('/gallery/') && href.includes('gallery') && !href.includes('icon')) {
      link.classList.add('active');
    } else if (path.includes('/contact/') && href.includes('contact')) {
      link.classList.add('active');
    } else if (path.includes('/career/') && href.includes('career')) {
      link.classList.add('active');
    }
  });
}

function initMegaMenu() {
  const megaItems = document.querySelectorAll('.nav-mega-item');
  const backdrop = document.getElementById('megaBackdrop');
  if (!megaItems.length) return;
  // initNavbar runs on both DOMContentLoaded and navbar:ready — avoid double-binding
  // (double-bound click toggles would open-then-instantly-close the menu).
  if (backdrop && backdrop.dataset.megaBound === 'true') return;
  if (backdrop) backdrop.dataset.megaBound = 'true';

  const isDesktop = () => window.matchMedia('(min-width: 992px)').matches;

  function closeAllMegas() {
    megaItems.forEach(item => {
      item.classList.remove('mega-open');
      const t = item.querySelector('.nav-mega-trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
    document.body.classList.remove('mega-menu-open');
  }

  megaItems.forEach(megaItem => {
    const trigger = megaItem.querySelector('.nav-mega-trigger');
    const panel = megaItem.querySelector('.mega-menu-panel');
    if (!panel) return;

    let closeTimer;

    function openThis() {
      clearTimeout(closeTimer);
      // Close other mega menus first
      megaItems.forEach(other => {
        if (other !== megaItem) {
          other.classList.remove('mega-open');
          const ot = other.querySelector('.nav-mega-trigger');
          if (ot) ot.setAttribute('aria-expanded', 'false');
        }
      });
      megaItem.classList.add('mega-open');
      document.body.classList.add('mega-menu-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
    }

    function closeThis() {
      megaItem.classList.remove('mega-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      // Check if any mega is still open
      const anyOpen = document.querySelector('.nav-mega-item.mega-open');
      if (!anyOpen) document.body.classList.remove('mega-menu-open');
    }

    function scheduleClose() {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(closeThis, 250);
    }

    megaItem.addEventListener('mouseenter', () => {
      if (isDesktop()) openThis();
    });

    megaItem.addEventListener('mouseleave', () => {
      if (isDesktop()) scheduleClose();
    });

    panel.addEventListener('mouseenter', () => {
      if (isDesktop()) openThis();
    });

    panel.addEventListener('mouseleave', () => {
      if (isDesktop()) scheduleClose();
    });

    if (trigger) {
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');

      trigger.addEventListener('click', (e) => {
        if (!isDesktop()) {
          e.preventDefault();
          megaItem.classList.contains('mega-open') ? closeThis() : openThis();
        } else {
          // Desktop: first click opens the menu (instead of navigating away),
          // second click follows the link. Inner links stay clickable because
          // the panel now paints above the backdrop.
          if (!megaItem.classList.contains('mega-open')) {
            e.preventDefault();
            openThis();
          }
        }
      });

      trigger.addEventListener('focus', () => {
        if (isDesktop()) openThis();
      });
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeAllMegas);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllMegas();
  });

  window.addEventListener('resize', () => {
    if (!isDesktop()) document.body.classList.remove('mega-menu-open');
  });
}

function initMobileNav() {
  function closeNavbarCollapse() {
    const collapse = document.getElementById('mainNav');
    if (collapse && window.innerWidth < 992) {
      const bsCollapse = bootstrap.Collapse.getInstance(collapse);
      if (bsCollapse) bsCollapse.hide();
    }
  }

  document.querySelectorAll('.navbar-main .nav-link').forEach(link => {
    link.addEventListener('click', closeNavbarCollapse);
  });

  document.querySelectorAll('.mega-menu-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992) {
        const megaItem = link.closest('.nav-mega-item');
        if (megaItem) megaItem.classList.remove('mega-open');
      }
    });
  });
}

function initNavbar() {
  initActiveNav();
  initMegaMenu();
  initMobileNav();
}

document.addEventListener('DOMContentLoaded', initNavbar);
document.addEventListener('navbar:ready', initNavbar);

// Shared floating WhatsApp widget for all pages
function initWhatsAppWidget() {
  if (document.querySelector('.whatsapp_chatbot_container')) return;

  const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
  const inSubfolder = /\/(services|contact|clients|gallery|who-we-are|career)\//.test(path);
  const assets = inSubfolder ? '../assets/' : 'assets/';

  const wrapper = document.createElement('div');
  wrapper.className = 'whatsapp_chatbot_container';
  wrapper.innerHTML =
    `<div class="whatsapp_chatbox" style="display:none;">` +
    `<div class="whatsapp_header" style="background:#053f33;">` +
    `<div class="whatsapp_profile_img"><img src="${assets}wa_logo.webp" width="100%" alt="Guru WhatsApp"></div>` +
    `<div class="whatsapp_profile_name"><p>Guru Integrated Services</p></div>` +
    `<div class="wa_close"><i class="fa-solid fa-chevron-down"></i></div>` +
    `</div>` +
    `<div class="whatsapp_body">` +
    `<div class="text_box"><p>Hi! How can we assist you today?</p><span>Online</span></div>` +
    `<div class="whatsapp_send">` +
    `<input type="text" id="whatsapp_input" placeholder="Type a message...">` +
    `<button id="wa_send" type="button" style="background:#053f33;" aria-label="Send message"><img src="${assets}wa_send.webp" width="15" alt="Send"></button>` +
    `</div></div></div>` +
    `<div class="whatsapp_logo" aria-label="Open WhatsApp chat">` +
    `<i class="fa-brands fa-whatsapp" style="font-size:30px;color:#ffffff;"></i>` +
    `</div>`;

  document.body.appendChild(wrapper);

  const box = wrapper.querySelector('.whatsapp_chatbox');
  const toggle = wrapper.querySelector('.whatsapp_logo');
  const close = wrapper.querySelector('.wa_close');
  const input = wrapper.querySelector('#whatsapp_input');
  const send = wrapper.querySelector('#wa_send');

  function toggleBox() {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }

  toggle.addEventListener('click', toggleBox);
  close.addEventListener('click', toggleBox);
  send.addEventListener('click', () => {
    const msg = encodeURIComponent((input.value || '').trim());
    window.open('https://wa.me/+919176512434?text=' + msg, '_blank');
    input.value = '';
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') send.click();
  });
}

document.addEventListener('DOMContentLoaded', initWhatsAppWidget);
