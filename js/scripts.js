(() => {
  'use strict';

  // ── Настройки ──
  const CONFIG = {
    bpDesktop: 1000, // lg: десктопная раскладка баннера
    bpHeader: 1200, // midlg: шапка ПК, выше — мобильные панели закрываются
    // ЗАКАЗЧИК: автопрокрутка баннера. false — только по стрелке/полоскам
    autoplay: { delay: 6000 },
    slideSpeed: 500, // States: crossfade 500ms
    menuDur: 300, // States: панель меню 300ms
    dropDur: 250, // States: выпадающие списки 250ms
  };

  const TEXT = {
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    slide: 'Слайд',
    prevSlide: 'Предыдущий слайд',
    nextSlide: 'Следующий слайд',
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('[data-header]');
  const overlay = document.querySelector('[data-overlay]');

  // Показ/скрытие с анимацией: hidden снимается, на следующем кадре — is-open
  function show(el) {
    clearTimeout(el._hideTimer);
    el.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-open')));
  }

  function hide(el, dur) {
    el.classList.remove('is-open');
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => (el.hidden = true), reduceMotion ? 0 : dur);
  }

  // ── Высота шапки → --header-h (от неё начинаются меню и затемнение) ──
  function initHeaderHeight() {
    if (!header) return;
    const set = () => document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
    set();
    if ('ResizeObserver' in window) new ResizeObserver(set).observe(header);
    else window.addEventListener('resize', set);
  }

  // Блокировка прокрутки страницы под открытой панелью (без overflow:hidden на body — нет рывка)
  const scrollLock = {
    panel: null,
    onTouch(e) {
      if (!scrollLock.panel || !scrollLock.panel.contains(e.target)) e.preventDefault();
    },
    on(panel) {
      this.panel = panel;
      document.addEventListener('touchmove', this.onTouch, { passive: false });
      document.addEventListener('wheel', this.onTouch, { passive: false });
    },
    off() {
      this.panel = null;
      document.removeEventListener('touchmove', this.onTouch);
      document.removeEventListener('wheel', this.onTouch);
    },
  };

  // Общий реестр открытых панелей шапки: открытие одной закрывает другую
  const panels = { closeAll: [] };
  const closeOthers = (except) => panels.closeAll.forEach((fn) => fn !== except && fn());

  // ── Выпадающие списки телефона и почты (mobile) ──
  function initDropdowns() {
    const toggles = document.querySelectorAll('[data-drop-toggle]');
    if (!toggles.length) return;
    let current = null;

    const close = (returnFocus) => {
      if (!current) return;
      const { toggle, drop } = current;
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
      hide(drop, CONFIG.dropDur);
      if (overlay) hide(overlay, CONFIG.dropDur);
      scrollLock.off();
      if (returnFocus) toggle.focus();
      current = null;
    };
    panels.closeAll.push(close);

    const open = (toggle, drop) => {
      closeOthers(close);
      close();
      current = { toggle, drop };
      toggle.classList.add('is-active');
      toggle.setAttribute('aria-expanded', 'true');
      show(drop);
      if (overlay) show(overlay);
      scrollLock.on(drop);
    };

    toggles.forEach((toggle) => {
      const drop = document.getElementById(toggle.dataset.dropToggle);
      if (!drop) return;
      toggle.addEventListener('click', () => (current && current.drop === drop ? close() : open(toggle, drop)));
    });

    if (overlay) overlay.addEventListener('click', () => close());
    document.addEventListener('keydown', (e) => e.key === 'Escape' && close(true));
    document.addEventListener('click', (e) => {
      if (current && !current.drop.contains(e.target) && !current.toggle.contains(e.target)) close();
    });
    window.addEventListener('resize', () => window.innerWidth >= CONFIG.bpHeader && close());
  }

  // ── Мобильное меню ──
  function initMenu() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-menu]');
    if (!toggle || !menu) return;
    let isOpen = false;

    const close = (returnFocus) => {
      if (!isOpen) return;
      isOpen = false;
      header.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', TEXT.menuOpen);
      hide(menu, CONFIG.menuDur);
      scrollLock.off();
      if (returnFocus) toggle.focus();
    };
    panels.closeAll.push(close);

    const open = () => {
      closeOthers(close);
      isOpen = true;
      header.classList.add('is-menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', TEXT.menuClose);
      show(menu);
      menu.scrollTop = 0;
      scrollLock.on(menu);
    };

    toggle.addEventListener('click', () => (isOpen ? close() : open()));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && close(true));
    // Переход по пункту меню (якорь) — меню закрывается
    menu.addEventListener('click', (e) => e.target.closest('a[href^="#"]') && close());
    window.addEventListener('resize', () => window.innerWidth >= CONFIG.bpHeader && close());
  }

  // ── Выбор языка (ПК) ──
  function initLang() {
    const lang = document.querySelector('[data-lang]');
    if (!lang) return;
    const toggle = lang.querySelector('[data-lang-toggle]');
    const list = document.getElementById(toggle.getAttribute('aria-controls'));
    if (!list) return;

    const setOpen = (state, returnFocus) => {
      if (state === lang.classList.contains('is-open')) return;
      toggle.setAttribute('aria-expanded', String(state));
      if (state) {
        list.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => lang.classList.add('is-open')));
      } else {
        lang.classList.remove('is-open');
        setTimeout(
          () => !lang.classList.contains('is-open') && (list.hidden = true),
          reduceMotion ? 0 : CONFIG.dropDur,
        );
        if (returnFocus) toggle.focus();
      }
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', (e) => !lang.contains(e.target) && setOpen(false));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false, true));
  }

  // ── Слайдер баннера (Swiper, fade) ──
  function initBannerSlider() {
    const el = document.querySelector('[data-banner-slider]');
    if (!el) return;
    const wrap = el.closest('.banner__wrap');
    const next = wrap && wrap.querySelector('[data-banner-next]');
    const prev = wrap && wrap.querySelector('[data-banner-prev]');
    const dots = document.querySelector('[data-banner-dots]');
    const slides = el.querySelectorAll('.swiper-slide');

    // Без Swiper (CDN недоступен) или один слайд — статичный баннер без управления
    if (typeof window.Swiper !== 'function' || slides.length < 2) {
      el.classList.add('is-static');
      if (next) next.hidden = true;
      if (prev) prev.hidden = true;
      if (dots) dots.hidden = true;
      return;
    }

    const swiper = new window.Swiper(el, {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: reduceMotion ? 0 : CONFIG.slideSpeed,
      rewind: true,
      autoHeight: false,
      autoplay: CONFIG.autoplay && !reduceMotion ? { ...CONFIG.autoplay, pauseOnMouseEnter: true } : false,
      navigation: next || prev ? { nextEl: next, prevEl: prev } : false,
      pagination: dots
        ? {
            el: dots,
            clickable: true,
            bulletElement: 'button',
            bulletClass: 'dots__item',
            bulletActiveClass: 'is-active',
            renderBullet: (i, cls) =>
              `<button class="${cls}" type="button" aria-label="${TEXT.slide} ${i + 1}"></button>`,
          }
        : false,
      a11y: {
        enabled: true,
        slideRole: 'group',
        prevSlideMessage: TEXT.prevSlide,
        nextSlideMessage: TEXT.nextSlide,
        paginationBulletMessage: `${TEXT.slide} {{index}}`,
      },
      on: {
        // Анимации текста включаются только после первой смены — при загрузке ничего не мигает
        slideChange: () => el.classList.add('has-changed'),
      },
    });

    // Скрытые (неактивные) слайды не попадают в табуляцию
    const syncInert = () =>
      swiper.slides.forEach((s, i) => {
        s.inert = i !== swiper.activeIndex;
      });
    syncInert();
    swiper.on('slideChange', syncInert);

    // «Назад» на первом слайде не показываем: листать назад с начала некуда
    const syncPrev = () => {
      if (!prev) return;
      const isFirst = swiper.activeIndex === 0;
      prev.classList.toggle('is-hidden', isFirst);
      // фокус со скрывающейся стрелки — на «вперёд», чтобы не пропал с клавиатуры
      if (isFirst && document.activeElement === prev && next) next.focus();
    };
    syncPrev();
    swiper.on('slideChange', syncPrev);
  }

  // ── Плавный скролл к якорю (кнопка «вниз») ──
  function initScrollTo() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-scroll-to]');
      if (!btn) return;
      const target = document.querySelector(btn.dataset.scrollTo);
      if (!target) return;
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        (header ? header.offsetHeight : 0) * (window.innerWidth < CONFIG.bpHeader ? 1 : 0);
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  // ── Появление блоков при прокрутке ──
  function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    const showItem = (el) => {
      el.style.transitionDelay = `${el.dataset.revealDelay || 0}ms`;
      el.classList.add('is-visible');
    };
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(showItem);
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          showItem(entry.target);
          io.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );
    items.forEach((el) => io.observe(el));
  }

  // Модули независимы: ошибка в одном не ломает остальные
  [initHeaderHeight, initDropdowns, initMenu, initLang, initBannerSlider, initScrollTo, initReveal].forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error(`[vimari] ${fn.name}:`, err);
    }
  });
})();
