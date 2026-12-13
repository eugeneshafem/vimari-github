// Боковые панели (бургер-меню, «Продукція»), выбор языка, выпадающие <details data-dropdown>.
// Перенесено из js/scripts.js CALÉ (initDrawers, initLanguage, initDropdowns).
import { SETTINGS } from '@/config/settings';
import { $, $$, lockScroll } from './dom';

/**
 * Открытие: кнопка [data-drawer-open="имя"] → панель [data-drawer="имя"].
 * Подкатегории: [data-sub-open="Название"] открывает [data-panel-sub] внутри панели.
 */
export function initDrawers(signal: AbortSignal) {
  const overlay = $('[data-overlay]');
  if (!$('[data-drawer]')) return;
  let opened: HTMLElement | null = null;
  let trigger: HTMLElement | null = null;
  const close = () => {
    if (!opened) return;
    opened.classList.remove('is-open');
    opened.setAttribute('aria-hidden', 'true');
    opened.setAttribute('inert', '');
    $$('[data-panel-sub]', opened).forEach((p) => p.classList.remove('is-active'));
    $$(`[data-drawer-open="${opened.dataset.drawer}"]`).forEach((b) => b.setAttribute('aria-expanded', 'false'));
    overlay?.classList.remove('is-active');
    lockScroll(false);
    trigger?.focus(); // фокус возвращается на кнопку, которой открыли
    opened = null;
  };
  const open = (name: string, btn: HTMLElement) => {
    close();
    const drawer = $(`[data-drawer="${name}"]`);
    if (!drawer) return;
    drawer.removeAttribute('inert');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    overlay?.classList.add('is-active');
    lockScroll(true);
    opened = drawer;
    trigger = btn;
    setTimeout(() => $('button, a', drawer)?.focus(), SETTINGS.focusDelay);
  };
  $$('[data-drawer-open]').forEach((btn) =>
    btn.addEventListener('click', () => open(btn.dataset.drawerOpen || '', btn), { signal }),
  );
  $$('[data-drawer-close]').forEach((btn) => btn.addEventListener('click', close, { signal }));
  overlay?.addEventListener('click', close, { signal });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close(), { signal });
  // переход по ссылке из панели (Next.js без перезагрузки) — панель закрывается
  $$('[data-drawer] a').forEach((a) => a.addEventListener('click', close, { signal }));
  $$('[data-sub-open]').forEach((btn) =>
    btn.addEventListener(
      'click',
      () => {
        const drawer = btn.closest('[data-drawer]');
        const sub = drawer && $('[data-panel-sub]', drawer);
        if (!sub) return;
        const title = $('[data-sub-title]', sub);
        if (title) title.textContent = btn.dataset.subOpen || '';
        sub.classList.add('is-active');
        setTimeout(() => $('[data-sub-back]', sub)?.focus(), SETTINGS.focusDelay);
      },
      { signal },
    ),
  );
  $$('[data-sub-back]').forEach((btn) =>
    btn.addEventListener('click', () => btn.closest('[data-panel-sub]')?.classList.remove('is-active'), { signal }),
  );
  return close; // при смене страницы панель закрывается
}

/**
 * Выбор языка: выпадающий список в шапке ([data-lang]) и кнопки в бургер-меню.
 * BACKEND: сейчас меняется только подпись; переход на версию сайта на другом языке подключает бэкенд.
 */
export function initLanguage(signal: AbortSignal) {
  const lang = $('[data-lang]');
  const list = lang && $('[data-lang-list]', lang);
  const btn = lang && $('[data-lang-btn]', lang);
  if (list && btn) {
    const setOpen = (state: boolean) => {
      list.classList.toggle('invisible', !state);
      list.classList.toggle('opacity-0', !state);
      btn.setAttribute('aria-expanded', String(state));
      $('.icon', btn)?.classList.toggle('rotate-180', state);
    };
    btn.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        setOpen(btn.getAttribute('aria-expanded') !== 'true');
      },
      { signal },
    );
    document.addEventListener('click', () => setOpen(false), { signal });
    document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false), { signal });
  }
  $$('[data-lang-set]').forEach((b) =>
    b.addEventListener(
      'click',
      () => {
        const value = b.dataset.langSet || '';
        $$('[data-lang-current]').forEach((el) => {
          el.textContent = value;
        });
        $$('[data-lang-set]').forEach((x) => {
          const on = x.dataset.langSet === value;
          if (x.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', String(on));
          else x.classList.toggle('font-bold', on);
        });
      },
      { signal },
    ),
  );
}

/** Выпадающие списки на <details data-dropdown> (разделы кабинета на мобильном): закрываются кликом мимо и Escape */
export function initDropdowns(signal: AbortSignal) {
  const all = $$<HTMLDetailsElement>('details[data-dropdown]');
  if (!all.length) return;
  document.addEventListener(
    'click',
    (e) => {
      all.forEach((d) => {
        if (d.open && !d.contains(e.target as Node)) d.open = false;
      });
    },
    { signal },
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Escape') return;
      all.forEach((d) => {
        if (d.open) {
          d.open = false;
          $('summary', d)?.focus();
        }
      });
    },
    { signal },
  );
}
