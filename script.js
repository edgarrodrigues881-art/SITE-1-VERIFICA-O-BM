/* ============================================================
   HVLM Sapatos — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ── ANO ATUAL NO RODAPÉ ──────────────────────────────────── */
  const anoEl = document.getElementById('ano-atual');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* ── HEADER: SCROLL BEHAVIOR ──────────────────────────────── */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run on load
  }

  /* ── MENU MOBILE ─────────────────────────────────────────── */
  const toggle = document.getElementById('nav-toggle');
  const nav    = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Fechar ao clicar em link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Fechar ao pressionar Esc
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  /* ── REVEAL ON SCROLL (IntersectionObserver) ──────────────── */
  const revealEls = document.querySelectorAll(
    '.band-item, .sobre-stat, .produto-card, .beneficio-card, .contato-card--wpp, .contato-info-item, .footer-inner > *'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Stagger delay for grid children
            const siblings = entry.target.parentElement
              ? [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'))
              : [];
            const idx = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = `${Math.min(idx * 0.08, 0.4)}s`;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── SMOOTH SCROLL PARA ÂNCORAS INTERNAS ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = header ? header.offsetHeight : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── ACTIVE NAV LINK ON SCROLL ────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
              link.style.color = link.getAttribute('href') === `#${id}`
                ? 'var(--gold-light)'
                : '';
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach(s => sectionObserver.observe(s));
  }

  /* ── TOOLTIP / PULSE NO BOTÃO FLUTUANTE ───────────────────── */
  const floatBtn = document.querySelector('.wpp-float');
  if (floatBtn) {
    // Pequena pulsação extra de atenção após 4 segundos
    setTimeout(() => {
      floatBtn.style.transform = 'scale(1.12)';
      floatBtn.style.boxShadow = '0 12px 36px rgba(37,211,102,.65)';
      setTimeout(() => {
        floatBtn.style.transform = '';
        floatBtn.style.boxShadow = '';
      }, 400);
    }, 4000);
  }

})();
