// Карточка товара: «Купити» → «У кошику», плашка «Товар додано до кошика» в шапке, выбор объёма.
// Перенесено из initCart CALÉ без поп-апа корзины: в кабинете его нет, вместо него — плашка (разметка из CALÉ).
// BACKEND: добавление в корзину — запрос к API; счётчик и сумма — из ответа сервера.
import { SETTINGS } from '@/config/settings';
import { TEXT } from '@/config/texts';
import { formatPrice } from '@/lib/formatPrice';
import { $, $$, type Cleanup } from './dom';

const CHECK =
  '<svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden="true"><path d="M1 5l3.5 3.5L11 1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Украинское склонение: plural(3, ['товар', 'товари', 'товарів']) → 'товари' */
const plural = (n: number, forms: readonly string[]) => {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
};

const setBuyState = (btn: HTMLElement, inCart: boolean) => {
  btn.classList.toggle('is-added', inCart);
  btn.innerHTML = inCart ? `${CHECK}${TEXT.inCart}` : TEXT.buy;
};

export function initCart(signal: AbortSignal): Cleanup {
  const added = $('[data-added-popup]');
  const counter = $('[data-cart-count]');
  let timer: ReturnType<typeof setTimeout> | undefined;
  // ЗАГЛУШКА: сумма корзины до добавления (в шапке 3 товара). BACKEND: корзина с сервера
  let total = Number(added?.dataset.total) || 4420;

  const closeAdded = () => {
    added?.classList.remove('is-active');
    clearTimeout(timer);
  };
  const showAdded = (d: DOMStringMap) => {
    if (!added) return;
    const img = $<HTMLImageElement>('[data-added-img]', added);
    if (img && d.img) img.src = d.img;
    const set = (sel: string, text: string) => {
      const el = $(sel, added);
      if (el) el.textContent = text;
    };
    const count = Number(counter?.textContent) || 0;
    set('[data-added-brand]', d.brand || '');
    set('[data-added-name]', (d.name || '') + (d.volumeValue ? `, ${d.volumeValue}` : ''));
    set('[data-added-price]', formatPrice(Number(d.price)));
    set('[data-added-count]', `${count} ${plural(count, TEXT.goods)}`);
    set('[data-added-total]', formatPrice(total));
    document.dispatchEvent(new Event('header:expand')); // плашка висит под иконкой корзины — шапка должна быть видна
    added.classList.add('is-active');
    clearTimeout(timer);
    timer = setTimeout(closeAdded, SETTINGS.addedPopup.duration);
  };

  document.addEventListener(
    'click',
    (e) => {
      const btn = (e.target as Element).closest?.<HTMLElement>('[data-buy]');
      const card = btn?.closest<HTMLElement>('[data-product]');
      if (!btn || !card) return;
      if (btn.classList.contains('is-added')) return; // BACKEND: переход в корзину
      setBuyState(btn, true);
      if (counter) counter.textContent = String((Number(counter.textContent) || 0) + 1);
      total += Number(card.dataset.price) || 0;
      showAdded(card.dataset);
    },
    { signal },
  );
  if (added) {
    $$('[data-added-close]').forEach((b) => b.addEventListener('click', closeAdded, { signal }));
    added.addEventListener('mouseenter', () => clearTimeout(timer), { signal });
    added.addEventListener('mouseleave', () => (timer = setTimeout(closeAdded, SETTINGS.addedPopup.afterHover)), {
      signal,
    });
    document.addEventListener('keydown', (e) => e.key === 'Escape' && closeAdded(), { signal });
  }

  /* Выбор объёма в карточке: меняет цену и возвращает кнопку в «Купити» */
  $$('[data-volume]').forEach((select) => {
    const toggle = $('.volume-select__toggle', select);
    const card = select.closest<HTMLElement>('[data-product]');
    if (!toggle || !card) return;
    const setOpen = (state: boolean) => {
      select.classList.toggle('is-open', state);
      toggle.setAttribute('aria-expanded', String(state));
    };
    toggle.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        setOpen(!select.classList.contains('is-open'));
      },
      { signal },
    );
    $$('.volume-select__option', select).forEach((opt) =>
      opt.addEventListener(
        'click',
        () => {
          $$('.volume-select__option', select).forEach((o) => o.setAttribute('aria-selected', String(o === opt)));
          const label = $('[data-volume-label]', select);
          if (label) label.textContent = opt.dataset.value || '';
          card.dataset.price = opt.dataset.price;
          card.dataset.volumeValue = opt.dataset.value;
          const view = $('[data-price-view]', card);
          if (view) view.textContent = formatPrice(Number(opt.dataset.price));
          const buy = $('[data-buy]', card);
          if (buy) setBuyState(buy, false);
          setOpen(false);
        },
        { signal },
      ),
    );
    document.addEventListener('click', () => setOpen(false), { signal });
    document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false), { signal });
  });
  return closeAdded;
}
