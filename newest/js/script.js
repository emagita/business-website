// ===================== EMAGITA — shared behaviour =====================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Nav scroll state ---------- */
  const nav = document.querySelector('.site-nav');
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn = document.querySelector('.mobile-nav-close');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => mobileNav.classList.add('open'));
    closeBtn && closeBtn.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 6) * 60}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Contact form -> WhatsApp redirect ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    // Pre-select a service if the page was linked with ?service=xxx
    const params = new URLSearchParams(window.location.search);
    const svc = params.get('service');
    const svcSelect = document.getElementById('service');
    if (svc && svcSelect) {
      const match = Array.from(svcSelect.options).find(o => o.value === svc);
      if (match) svcSelect.value = svc;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value.trim() || '';
      const contact = document.getElementById('contact-method')?.value.trim() || '';
      const service = svcSelect ? (svcSelect.options[svcSelect.selectedIndex]?.text || '') : '';
      const message = document.getElementById('message')?.value.trim() || '';

      const WHATSAPP_NUMBER = '94715152434'; // +94 71 515 2434, digits only

      let text = `Hi Emagita 👋, I'd like to get in touch.\n\n`;
      if (name) text += `*Name:* ${name}\n`;
      if (service) text += `*Interested in:* ${service}\n`;
      if (contact) text += `*Reach me at:* ${contact}\n`;
      if (message) text += `*Message:* ${message}\n`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    });
  }
});
