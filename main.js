/* =========================================================
   main.js — motion & interaction
   GSAP (ScrollTrigger, SplitText, CustomEase) + Lenis
   ========================================================= */
(() => {
  'use strict';

  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const desktop = () => matchMedia('(min-width: 761px)').matches;
  const curLang = () => (html.lang === 'en' ? 'en' : 'tr');
  const t = (k) => (window.I18N && window.I18N[curLang()] && window.I18N[curLang()][k]) || '';

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------- live clock (Europe/Istanbul) ---------- */
  const clocks = $$('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const tickClock = () => {
    const s = fmt.format(new Date());
    clocks.forEach((el) => (el.textContent = s));
  };
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- layout helpers ---------- */
  const nameEl = $('.hero__name');
  const nameInner = $('.hero__name-inner');
  function fitName() {
    if (!nameEl || !nameInner) return;
    nameEl.style.fontSize = '100px';
    const w = nameInner.getBoundingClientRect().width;
    const avail = nameEl.clientWidth;
    if (w > 0 && avail > 0) {
      nameEl.style.fontSize = ((100 * avail) / w) * 0.996 + 'px';
    }
  }
  function setFooterH() {
    html.style.setProperty('--fh', window.innerHeight + 'px');
  }
  function syncThemeMeta() {
    const meta = $('meta[name="theme-color"]');
    if (!meta) return;
    const dark = html.classList.contains('theme-dark') || html.classList.contains('in-footer');
    meta.setAttribute('content', dark ? '#111110' : '#EEECE7');
  }

  /* ---------- copy email ---------- */
  const copyBtn = $('#copyMail');
  let copyTimer = null;
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'sahinsanli123@gmail.com';
      let ok = false;
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) {}
        ta.remove();
      }
      if (!ok) return;
      const span = copyBtn.querySelector('span');
      if (span) span.textContent = t('copiedMail') || 'Copied ✓';
      copyBtn.classList.add('is-copied');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        if (span) span.textContent = t('copyMail') || 'Copy';
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* ---------- nav scroll state & progress bar ---------- */
  const nav = $('#nav');
  const scrollBar = $('#scrollBar');
  const menuBtn = $('.nav__menu');
  const menu = $('#menu');
  let lenis = null;
  let lastY = 0;

  function onScrollChrome() {
    const y = Math.max(0, window.scrollY || window.pageYOffset || 0);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollBar) {
      const p = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      scrollBar.style.transform = `scaleX(${p})`;
    }
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 36);
      if (!menu.classList.contains('is-open')) {
        if (y > lastY + 5 && y > 180) nav.classList.add('is-hidden');
        else if (y < lastY - 4 || y <= 80) nav.classList.remove('is-hidden');
      }
    }
    lastY = y;
  }
  addEventListener('scroll', onScrollChrome, { passive: true });
  onScrollChrome();

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    html.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open && nav) nav.classList.remove('is-hidden');
    if (lenis) open ? lenis.stop() : lenis.start();
    else document.body.style.overflow = open ? 'hidden' : '';
  }
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
  });

  /* =======================================================
     Fallback: libraries missing -> static & fully usable
     ======================================================= */
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText) {
    const loader = $('.loader');
    if (loader) loader.remove();
    $$('[data-lang]').forEach((b) =>
      b.addEventListener('click', () => window.applyLang && window.applyLang(b.dataset.lang))
    );
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    $('.to-top').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
    fitName();
    addEventListener('resize', fitName);
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create('expo', '0.16, 1, 0.3, 1');
  CustomEase.create('io', '0.77, 0, 0.175, 1');
  gsap.defaults({ ease: 'expo' });

  const ioEase = (x) =>
    x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;

  /* ---------- smooth scroll ---------- */
  if (!reduce) {
    lenis = new Lenis({ duration: 1.15, easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  scrollTo(0, 0);

  function goTo(target, duration = 1.65) {
    if (lenis) lenis.scrollTo(target, { duration, easing: ioEase, force: true });
    else if (target === 0) scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      const wasOpen = menu.classList.contains('is-open');
      if (wasOpen) setMenu(false);
      setTimeout(() => goTo(target), wasOpen ? 340 : 0);
    })
  );
  $('.to-top').addEventListener('click', () => goTo(0, 2.0));

  /* =======================================================
     CURSOR + FLOATING PROJECT PREVIEW (fine pointers only)
     ======================================================= */
  if (fine && !reduce) {
    html.classList.add('has-cursor');
    const cursor = $('.cursor');
    const label = $('.cursor__label');
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const cx = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' });
    const cy = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' });

    const preview = $('.preview');
    const strip = $('.preview__strip');
    const list = $('.work__list');
    gsap.set(preview, { xPercent: -50, yPercent: -50, x: innerWidth * 0.6, y: innerHeight * 0.5 });
    const px = gsap.quickTo(preview, 'x', { duration: 0.65, ease: 'power3' });
    const py = gsap.quickTo(preview, 'y', { duration: 0.65, ease: 'power3' });
    const pr = gsap.quickTo(preview, 'rotation', { duration: 0.85, ease: 'power3' });

    let hasMoved = false;
    let pointerX = innerWidth * 0.5;
    let pointerY = innerHeight * 0.5;
    let lastX = 0;
    let rotReset;

    function computePreviewTarget(clientX, clientY) {
      const pw = preview.offsetWidth || 300;
      const ph = preview.offsetHeight || 375;
      const gap = 74; // clears 44px cursor radius cleanly
      const placeLeft = clientX > innerWidth * 0.56;
      const rawX = placeLeft ? clientX - pw * 0.5 - gap : clientX + pw * 0.5 + gap;
      const x = gsap.utils.clamp(pw * 0.5 + 24, innerWidth - pw * 0.5 - 24, rawX);
      const y = gsap.utils.clamp(ph * 0.5 + 72, innerHeight - ph * 0.5 - 24, clientY - 12);
      return { x, y };
    }

    addEventListener('pointermove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        const initPos = computePreviewTarget(e.clientX, e.clientY);
        gsap.set(preview, { x: initPos.x, y: initPos.y });
        lastX = e.clientX;
      } else {
        cx(e.clientX);
        cy(e.clientY);
        const pos = computePreviewTarget(e.clientX, e.clientY);
        px(pos.x);
        py(pos.y);
      }
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      pr(gsap.utils.clamp(-10, 10, dx * 0.42));
      clearTimeout(rotReset);
      rotReset = setTimeout(() => pr(0), 90);
      cursor.classList.remove('is-out');
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => cursor.classList.add('is-out'));

    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest('[data-cursor], a, button');
      cursor.classList.remove('is-hover', 'is-view', 'is-hide');
      if (!el) return;
      const type = el.getAttribute('data-cursor') || 'hover';
      if (type === 'view') {
        label.textContent = (t('cursorView') || 'View') + ' ↗';
        cursor.classList.add('is-view');
      } else if (type === 'hide') {
        cursor.classList.add('is-hide');
      } else {
        cursor.classList.add('is-hover');
      }
    });

    let previewOn = false;
    $$('.work-row').forEach((row) => {
      row.addEventListener('pointerenter', (e) => {
        const i = +row.dataset.index;
        if (!previewOn) {
          previewOn = true;
          const pos = computePreviewTarget(e.clientX || pointerX, e.clientY || pointerY);
          gsap.set(preview, { x: pos.x, y: pos.y });
          gsap.set(strip, { yPercent: -100 * i });
          gsap.to(preview, { scale: 1, opacity: 1, duration: 0.65, overwrite: 'auto' });
        } else {
          gsap.to(strip, { yPercent: -100 * i, duration: 0.8, overwrite: true });
        }
      });
    });
    list.addEventListener('pointerleave', () => {
      previewOn = false;
      gsap.to(preview, { scale: 0.45, opacity: 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
    });

    /* magnetic elements */
    $$('[data-magnetic]').forEach((el) => {
      const inner = el.firstElementChild;
      const opts = { duration: 0.85, ease: 'power3' };
      const xTo = gsap.quickTo(el, 'x', opts);
      const yTo = gsap.quickTo(el, 'y', opts);
      const ixTo = gsap.quickTo(inner, 'x', opts);
      const iyTo = gsap.quickTo(inner, 'y', opts);
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        xTo(x * 0.36);
        yTo(y * 0.36);
        ixTo(x * 0.16);
        iyTo(y * 0.16);
      });
      el.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
        ixTo(0);
        iyTo(0);
      });
    });
  }

  /* =======================================================
     SCROLL-DRIVEN MOTION (rebuilt on language change)
     ======================================================= */
  let ctx = null;

  function initScroll() {
    html.classList.remove('theme-dark', 'in-footer');
    syncThemeMeta();

    ctx = gsap.context(() => {
      /* theme triggers (always active, even in reduced motion) */
      ScrollTrigger.create({
        trigger: '#work',
        start: 'top 58%',
        end: 'bottom 42%',
        onToggle: (self) => {
          html.classList.toggle('theme-dark', self.isActive);
          syncThemeMeta();
        },
      });

      ScrollTrigger.create({
        trigger: '.footer-wrap',
        start: 'top 64px',
        end: 'bottom bottom',
        onToggle: (self) => {
          html.classList.toggle('in-footer', self.isActive);
          syncThemeMeta();
        },
      });

      if (reduce) return;

      /* hero exit parallax */
      gsap.to('.hero__name', {
        yPercent: 34,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(['.hero__mid', '.hero__top'], {
        y: -72,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: '58% top', scrub: true },
      });

      /* masked line reveals */
      $$('[data-split]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          linesClass: 'ln',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 112,
              duration: 1.35,
              stagger: 0.08,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }),
        });
      });

      gsap.from('.big-title__count', {
        opacity: 0,
        y: 18,
        duration: 1.1,
        delay: 0.25,
        scrollTrigger: { trigger: '.work .big-title', start: 'top 86%', once: true },
      });

      /* statement: words illuminate smoothly while scrolling */
      const st = $('.statement');
      if (st) {
        SplitText.create(st, {
          type: 'words',
          wordsClass: 'w',
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.14 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.06,
                scrollTrigger: { trigger: st, start: 'top 84%', end: 'bottom 52%', scrub: 0.5 },
              }
            ),
        });
      }

      /* generic fade-up */
      gsap.set('[data-reveal]', { y: 40, opacity: 0 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 92%',
        once: true,
        onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 1.25, stagger: 0.08, overwrite: true }),
      });

      /* hairlines draw in */
      gsap.set('.rule', { scaleX: 0 });
      ScrollTrigger.batch('.rule', {
        start: 'top 96%',
        once: true,
        onEnter: (b) => gsap.to(b, { scaleX: 1, duration: 1.5, stagger: 0.06 }),
      });

      /* counters */
      $$('[data-count]').forEach((el) => {
        const end = +el.dataset.count;
        const o = { v: 0 };
        el.textContent = '0';
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = Math.round(o.v)),
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });

      /* work rows (inner spans handle hover, outer elements handle scroll-in cleanly) */
      $$('.work-row').forEach((row) => {
        gsap.from(row.querySelectorAll('.work-row__num, .work-row__title, .work-row__info, .work-row__year, .work-row__arrow'), {
          y: 44,
          opacity: 0,
          duration: 1.2,
          stagger: 0.055,
          scrollTrigger: { trigger: row, start: 'top 90%', once: true },
        });
      });
      gsap.from('.work__more', {
        y: 18,
        opacity: 0,
        duration: 1.1,
        scrollTrigger: { trigger: '.work__more', start: 'top 95%', once: true },
      });

      /* capabilities */
      $$('.cap').forEach((cap, i) => {
        gsap.from(cap.querySelectorAll('.cap__idx, .cap__title, .cap__list li'), {
          y: 28,
          opacity: 0,
          duration: 1.15,
          stagger: 0.045,
          delay: desktop() ? i * 0.07 : 0,
          scrollTrigger: { trigger: cap, start: 'top 89%', once: true },
        });
      });

      /* experience rows */
      $$('.exp-row').forEach((row) => {
        gsap.from(row.querySelectorAll('.exp-row__when, .exp-row__role, .exp-row__org, .exp-row__desc'), {
          y: 34,
          opacity: 0,
          duration: 1.15,
          stagger: 0.055,
          scrollTrigger: { trigger: row, start: 'top 90%', once: true },
        });
      });

      /* footer: parallax reveal + title */
      if (desktop()) {
        gsap.fromTo(
          '.footer__inner',
          { yPercent: -28 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: '.footer-wrap', start: 'top bottom', end: 'bottom bottom', scrub: true },
          }
        );
      }

      SplitText.create('.footer__line', {
        type: 'lines',
        linesClass: 'ln',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 112,
            duration: 1.35,
            stagger: 0.09,
            scrollTrigger: {
              trigger: '.footer-wrap',
              start: desktop() ? 'top 62%' : 'top 82%',
              toggleActions: desktop() ? 'play none none reverse' : 'play none none none',
            },
          }),
      });

      gsap.from('.footer__cta > *', {
        y: 34,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.footer-wrap',
          start: desktop() ? 'top 48%' : 'top 76%',
          toggleActions: desktop() ? 'play none none reverse' : 'play none none none',
        },
      });
    });
  }

  /* =======================================================
     LANGUAGE SWITCH (curtain transition)
     ======================================================= */
  const curtain = $('.curtain');
  const curtainLabel = $('.curtain__label');
  let busy = true; // locked until intro finishes

  function switchLang(next) {
    if (busy || next === curLang()) return;
    busy = true;
    if (lenis) lenis.stop();
    curtainLabel.textContent = next.toUpperCase();

    const swap = () => {
      if (ctx) ctx.revert();
      window.applyLang(next);
      fitName();
      setFooterH();
      initScroll();
      ScrollTrigger.refresh();
      onScrollChrome();
    };

    if (reduce) {
      swap();
      busy = false;
      if (lenis) lenis.start();
      return;
    }

    gsap.timeline({ defaults: { ease: 'io' } })
      .set(curtain, { display: 'flex' })
      .fromTo(curtain, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.72 })
      .fromTo(curtainLabel, { yPercent: 110 }, { yPercent: 0, duration: 0.65, ease: 'expo' }, '-=0.28')
      .add(swap)
      .to(curtainLabel, { yPercent: -110, duration: 0.48, ease: 'power3.in' }, '+=0.14')
      .to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: 0.82 }, '-=0.14')
      .set(curtain, { display: 'none' })
      .add(() => {
        busy = false;
        if (lenis) lenis.start();
      });
  }

  $$('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => {
      if (menu.classList.contains('is-open')) setMenu(false);
      switchLang(b.dataset.lang);
    })
  );

  /* =======================================================
     LOADER + HERO INTRO
     ======================================================= */
  function buildIntro() {
    const tl = gsap.timeline();
    const nameSplit = SplitText.create(nameInner, { type: 'chars', charsClass: 'ch', mask: 'chars' });
    const introSplit = SplitText.create('.hero__intro', { type: 'lines', linesClass: 'ln', mask: 'lines' });
    fitName();

    tl.from(nameSplit.chars, { yPercent: 118, duration: 1.5, stagger: 0.05 })
      .from(introSplit.lines, { yPercent: 112, duration: 1.25, stagger: 0.085 }, 0.25)
      .from('.hero__meta .m > *', { yPercent: 115, duration: 1.05, stagger: 0.035 }, 0.35)
      .from('.hero__rule', { scaleX: 0, duration: 1.4, ease: 'expo' }, 0.38)
      .from('.nav > *', { y: -16, opacity: 0, duration: 0.95, stagger: 0.045 }, 0.42)
      .from('.hero__scroll', { opacity: 0, x: -18, duration: 0.95 }, 0.82)
      .add(() => {
        introSplit.revert();
        nameSplit.revert();
        fitName();
        busy = false;
      });
    return tl;
  }

  async function boot() {
    const loader = $('.loader');
    const countEl = $('#loaderCount');
    await Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 2500)),
    ]);

    fitName();
    setFooterH();
    initScroll();

    if (reduce) {
      gsap.to(loader, { opacity: 0, duration: 0.3, onComplete: () => loader.remove() });
      busy = false;
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem('seen') === '1';
      sessionStorage.setItem('seen', '1');
    } catch (e) {}
    const dur = seen ? 0.75 : 1.75;
    const c = { v: 0 };

    gsap.timeline()
      .to(c, {
        v: 100,
        duration: dur,
        ease: 'power3.inOut',
        onUpdate: () => (countEl.textContent = String(Math.round(c.v)).padStart(3, '0')),
      })
      .to('.loader__bar span', { scaleX: 1, duration: dur, ease: 'power3.inOut' }, 0)
      .to('.loader__inner', { yPercent: -6, opacity: 0, duration: 0.55, ease: 'power2.in' }, '+=0.1')
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'io' }, '-=0.28')
      .add(() => {
        if (lenis) lenis.start();
      }, '-=0.3')
      .add(buildIntro(), '-=0.68')
      .add(() => loader.remove());
  }

  /* ---------- resize ---------- */
  let rz;
  let lastW = innerWidth;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      fitName();
      setFooterH();
      if (innerWidth !== lastW) {
        lastW = innerWidth;
        ScrollTrigger.refresh();
      }
    }, 150);
  });

  boot();
})();
