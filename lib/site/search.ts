// Поиск в шапке (initSearch) и поиск товара в «Мої підписки» (initSubscriptions). Перенесено из js/scripts.js CALÉ.
import { SETTINGS } from '@/config/settings';
import { TEXT } from '@/config/texts';
import { $, $$, filterSearch } from './dom';
import { notify } from './notify';

/**
 * Поиск в шапке (ПК и мобильный). Ввод открывает выпадающий список (.is-open),
 * страница под шапкой затемняется (body.search-open).
 * Сейчас фильтруется статичный список (ЗАГЛУШКА, data/search.ts) — filterSearch.
 * BACKEND: вместо фильтра — запрос к каталогу по input; пустой ответ → показать .search__empty.
 */
export function initSearch(signal: AbortSignal) {
  const forms = $$<HTMLFormElement>('[data-search]');
  if (!forms.length) return;
  const syncOverlay = () => {
    const open = !!$('[data-search].is-open'); // только поиск в шапке (у поиска подписки своя логика)
    if (!open && document.body.classList.contains('search-open')) document.dispatchEvent(new Event('search:settle'));
    document.body.classList.toggle('search-open', open);
  };
  const closeForm = (form: HTMLElement) => {
    form.classList.remove('is-open');
    syncOverlay();
  };
  // Пока открыт поиск на мобильном, страница под ним не листается: жесты и колесо вне списка результатов гасим,
  // а в самом списке — только если ему нечего прокручивать (дальше прокрутку держит overscroll-behavior: contain).
  const stopPageScroll = (e: Event) => {
    if (!document.body.classList.contains('search-open') || window.innerWidth >= SETTINGS.breakpointLg) return;
    const list = (e.target as Element | null)?.closest?.('.search__list');
    if (!list || list.scrollHeight <= list.clientHeight) e.preventDefault();
  };
  document.addEventListener('touchmove', stopPageScroll, { passive: false, signal });
  document.addEventListener('wheel', stopPageScroll, { passive: false, signal });

  forms.forEach((form) => {
    const input = $<HTMLInputElement>('[data-search-input]', form);
    if (!input) return;
    const clear = $('[data-search-clear]', form);
    const submit = $('[data-search-submit]', form);
    const update = () => {
      const hasValue = input.value.trim().length > 0;
      form.classList.toggle('has-value', hasValue);
      form.classList.toggle('is-open', hasValue);
      filterSearch(form, input.value);
      submit?.classList.toggle('hidden', !hasValue);
      syncOverlay();
    };
    input.addEventListener('input', update, { signal });
    input.addEventListener('focus', update, { signal });
    input.addEventListener('blur', () => document.dispatchEvent(new Event('search:settle')), { signal }); // клавиатура уезжает
    clear?.addEventListener(
      'click',
      () => {
        input.value = '';
        update();
        input.focus();
      },
      { signal },
    );
    form.addEventListener('submit', (e) => e.preventDefault(), { signal }); // BACKEND: переход на страницу результатов
    document.addEventListener('click', (e) => !form.contains(e.target as Node) && closeForm(form), { signal });

    // Мобильный поиск: список по высоте видимой части окна (visualViewport — с учётом экранной клавиатуры)
    const list = $('.search__list', form);
    if (form.classList.contains('search--mob') && list) {
      const vv = window.visualViewport;
      const fit = () => {
        if (!form.classList.contains('is-open')) return;
        const foot = $('.search__foot', form)?.offsetHeight || 0;
        const visible = vv ? vv.height + vv.offsetTop : window.innerHeight;
        const space = visible - list.getBoundingClientRect().top - foot - 16;
        // не выше SETTINGS.searchListMax: как в макете, видно ~4,5 позиции — обрезанная подсказывает, что список листается
        list.style.maxHeight = `${Math.max(160, Math.round(Math.min(space, SETTINGS.searchListMax)))}px`;
      };
      input.addEventListener('input', () => requestAnimationFrame(fit), { signal });
      input.addEventListener('focus', () => requestAnimationFrame(fit), { signal });
      vv?.addEventListener('resize', fit, { signal });
      // начали листать результаты — прячем клавиатуру, чтобы списку досталось всё место
      list.addEventListener('touchmove', () => document.activeElement === input && input.blur(), {
        passive: true,
        signal,
      });
    }
    input.addEventListener('keydown', (e) => e.key === 'Escape' && closeForm(form), { signal });
  });
  return () => {
    forms.forEach((f) => f.classList.remove('is-open'));
    document.body.classList.remove('search-open');
  };
}

/**
 * «Мої підписки»: поиск товара (выпадающий список как у поиска в шапке, фильтр по названию),
 * «Оформити підписку -10%» → фирменное уведомление; «Скасувати підписку» / «Оформити знову» переключают карточку.
 * BACKEND: поиск — запрос к каталогу; оформление и отмена — запросы к API подписок.
 */
export function initSubscriptions(signal: AbortSignal) {
  const form = $<HTMLFormElement>('[data-sub-search]');
  const input = form && $<HTMLInputElement>('input', form);
  if (!form || !input) return;
  let picked: string | null = null;
  const open = (state: boolean) => form.classList.toggle('is-open', state);
  input.addEventListener('focus', () => open(true), { signal });
  input.addEventListener(
    'input',
    () => {
      picked = null;
      filterSearch(form, input.value);
      open(true);
    },
    { signal },
  );
  $$('.search__item', form).forEach((it) =>
    it.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        picked = $('[data-sub-name]', it)?.textContent || null;
        input.value = picked || '';
        open(false);
      },
      { signal },
    ),
  );
  document.addEventListener('click', (e) => !form.contains(e.target as Node) && open(false), { signal });
  form.addEventListener(
    'submit',
    (e) => {
      e.preventDefault();
      if (!picked) {
        input.focus();
        open(true);
        return;
      }
      notify(TEXT.subDone, `${picked} · -10%`);
      input.value = '';
      picked = null;
      filterSearch(form, '');
    },
    { signal },
  );
  $$('[data-sub-card]').forEach((card) => {
    const btn = $('[data-sub-toggle]', card);
    btn?.addEventListener(
      'click',
      () => {
        const cancel = !card.classList.contains('is-cancelled');
        card.classList.toggle('is-cancelled', cancel);
        const st = $('[data-sub-status]', card);
        if (st) {
          st.className = `status ${cancel ? 'status--off' : 'status--active'}`;
          st.textContent = cancel ? TEXT.subCancelled : TEXT.subActive;
        }
        const label = $('[data-sub-label]', btn) ?? btn; // подпись отдельно: слой заливки .goo внутри кнопки не трогаем
        label.textContent = cancel ? TEXT.subRenew : TEXT.subCancel;
        if (!cancel) notify(TEXT.subDone, `${$('[data-sub-title]', card)?.textContent} · -10%`);
      },
      { signal },
    );
  });
}
