/* ═══════════════════════════════════
   KNL PROJECT — Global JS v3
═══════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── MOBILE MENU ── */
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── ACTIVE NAV LINK ── */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── SCROLL REVEAL ── */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  /* ── CUSTOM CURSOR ── */
  if (!('ontouchstart' in window)) {
    const dot = document.createElement('div');
    dot.id = 'cursor-dot';
    dot.style.cssText = `
      position:fixed;width:7px;height:7px;border-radius:50%;
      background:var(--blue);pointer-events:none;z-index:9998;
      transform:translate(-50%,-50%);transition:opacity 0.3s,transform 0.15s;
      mix-blend-mode:multiply;opacity:0;
    `;
    const ring = document.createElement('div');
    ring.id = 'cursor-ring';
    ring.style.cssText = `
      position:fixed;width:34px;height:34px;border-radius:50%;
      border:1.5px solid var(--blue-light);pointer-events:none;z-index:9997;
      transform:translate(-50%,-50%);
      transition:opacity 0.3s,width 0.25s,height 0.25s,border-color 0.25s;
      opacity:0;
    `;
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.opacity = '1'; ring.style.opacity = '1';
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });

    (function animRing() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animRing);
    })();

    document.querySelectorAll('a, button, .svc-card, .pkg-card, .project-card, .value-card, .how-card, .addon-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width = '50px'; ring.style.height = '50px';
        ring.style.borderColor = 'var(--blue)';
        dot.style.transform = 'translate(-50%,-50%) scale(1.7)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width = '34px'; ring.style.height = '34px';
        ring.style.borderColor = 'var(--blue-light)';
        dot.style.transform = 'translate(-50%,-50%) scale(1)';
      });
    });
  }

});
