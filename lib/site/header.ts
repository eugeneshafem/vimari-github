// Шапка: ряд категорий (initNavFit) и сворачивание при прокрутке (initHeader). Перенесено из js/scripts.js CALÉ.
import { SETTINGS } from '@/config/settings';
import { $, $$ } from './dom';

/**
 * Ряд категорий в шапке на ПК. ЗАКАЗЧИК: если все категории не помещаются в один ряд (1000–1459px),
 * последние прячутся, а «Показати усі» открывает боковую панель «Продукція» со всеми категориями.
 * «Акції та знижки» и «Подарункові набори» видны всегда. Запускается до initHeader: от ряда зависит высота шапки.
 */
export function initNavFit(signal: AbortSignal) {
  const nav = $('.nav-cats');
  const more = nav && $('[data-nav-all]', nav);
  if (!nav || !more) return;
  const items = $$('ul > li', nav);
  const desktop = window.matchMedia(`(min-width: ${SETTINGS.breakpointLg}px)`);
  const overflows = () => nav.scrollWidth > nav.clientWidth + 1;
  const fit = () => {
    items.forEach((li) => (li.hidden = false));
    more.hidden = true;
    if (!desktop.matches || !overflows()) return;
    more.hidden = false;
    for (let i = items.length - 1; i >= 0 && overflows(); i--) items[i].hidden = true;
  };
  let lastWidth = window.innerWidth;
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      fit();
    },
    { signal },
  );
  document.fonts?.ready.then(() => !signal.aborted && fit());
  fit();
}

/**
 * Шапка зафиксирована. При скролле вниз остаются только категории (.is-compact),
 * при скролле вверх шапка полная. После промо-плашки шапка белая и плашка уезжает (.is-scrolled).
 * Всё движение — transform на --promo-h и --header-hide (см. .header в globals.css), без анимации высоты и top.
 */
export function initHeader(signal: AbortSignal) {
  const header = $('[data-header]');
  if (!header) return;
  const headerTop = $('.header__top', header);
  const spacer = $('[data-header-spacer]');
  const promo = $('[data-promo]');
  let lastY = window.scrollY;
  const setCompact = (state: boolean) => header.classList.toggle('is-compact', state);

  // высота развёрнутой шапки — для распорки под ней (замер без анимаций)
  const measureFullHeight = () => {
    const states = ['is-compact', 'is-scrolled'].filter((c) => header.classList.contains(c));
    header.classList.add('no-transition');
    header.classList.remove(...states);
    const height = header.offsetHeight;
    header.classList.add(...states);
    void header.offsetHeight; // применяем стили до возврата анимаций, иначе шапка «прыгнет»
    header.classList.remove('no-transition');
    return height;
  };
  const syncHide = () => {
    if (!headerTop) return;
    const hide = headerTop.offsetTop + headerTop.offsetHeight - SETTINGS.header.hideGap;
    header.style.setProperty('--header-hide', `${Math.max(0, hide)}px`);
  };
  const syncSpacer = () => {
    if (spacer) spacer.style.height = `${measureFullHeight()}px`;
    syncHide();
  };
  const promoHeight = () => promo?.offsetHeight || 0;
  const syncPromo = () => header.style.setProperty('--promo-h', `${promoHeight()}px`);

  let settleUntil = 0;
  // пока открыта панель или поиск, прокрутка шапку не сворачивает
  const isBusy = () =>
    document.body.classList.contains('is-locked') ||
    !!$('[data-search].is-open') || // только поиск в шапке: открытый список в «Мої підписки» шапку не держит
    !!$('[data-added-popup].is-active') ||
    !!document.activeElement?.matches('[data-search-input]') ||
    performance.now() < settleUntil;

  const onScroll = () => {
    const y = window.scrollY;
    const delta = y - lastY;
    if (isBusy()) {
      lastY = y;
      return;
    }
    header.classList.toggle('is-scrolled', y > promoHeight());
    const { expandAtTop, scrollDelta } = SETTINGS.header;
    if (y < expandAtTop) setCompact(false);
    else if (delta > scrollDelta) setCompact(true);
    else if (delta < -scrollDelta) setCompact(false);
    if (Math.abs(delta) > scrollDelta) lastY = y;
  };
  const syncLayout = () => {
    syncPromo();
    syncSpacer();
  };

  window.addEventListener('scroll', onScroll, { passive: true, signal });
  let lastWidth = window.innerWidth;
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      syncLayout();
    },
    { signal },
  );
  window.addEventListener('load', syncLayout, { signal });
  document.fonts?.ready.then(() => !signal.aborted && syncLayout());
  document.addEventListener('header:expand', () => setCompact(false), { signal });
  document.addEventListener(
    'search:settle',
    () => {
      settleUntil = performance.now() + SETTINGS.header.searchSettle;
      setTimeout(onScroll, SETTINGS.header.searchSettle + 50); // после паузы — состояние по фактической прокрутке
    },
    { signal },
  );
  syncLayout();
  onScroll();
}
