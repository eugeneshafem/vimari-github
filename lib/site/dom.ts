// Общие утилиты модулей lib/site/: поиск элементов, фильтр списков поиска, блокировка прокрутки.
import { SETTINGS } from '@/config/settings';

export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];

export const mqLg = () => window.matchMedia(`(min-width: ${SETTINGS.breakpointLg}px)`);

/** Блокирует прокрутку страницы, пока открыта боковая панель */
export const lockScroll = (state: boolean) => document.body.classList.toggle('is-locked', state);

/** Функция отмены (слайдер, наблюдатель): модули возвращают её, SiteScripts вызывает при смене страницы */
export type Cleanup = () => void;

/** Фильтр выпадающего списка поиска: все слова запроса должны найтись в бренде или названии.
    Ничего не нашли — «Нічого не знайдено», заголовок и «Дивитись усі» прячутся. */
const normalize = (t: string) => t.toLowerCase().replace(/['’ʼ`]/g, '');
export const filterSearch = (form: HTMLElement, query: string) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  let found = 0;
  $$('.search__item', form).forEach((it) => {
    const ok = words.every((w) => normalize(it.textContent || '').includes(w));
    if (it.parentElement) it.parentElement.hidden = !ok;
    if (ok) found += 1;
  });
  const none = found === 0;
  const empty = $('.search__empty', form);
  if (empty) empty.hidden = !none;
  $$('.search__label, .search__list, .search__foot', form).forEach((el) => {
    el.hidden = none;
  });
};
