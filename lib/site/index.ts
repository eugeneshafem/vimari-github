// Запуск поведения сайта (бывший js/scripts.js CALÉ, разбит на модули). Вызывает components/layout/SiteScripts.tsx
// при открытии и при каждой смене страницы; signal снимает все обработчики, функции Cleanup — слайдеры и наблюдатели.
import { initCart } from './cart';
import type { Cleanup } from './dom';
import { initForms, initPasswordToggle } from './forms';
import { initHeader, initNavFit } from './header';
import { initDrawers, initDropdowns, initLanguage } from './menu';
import { initAos, initFooterAccordion, initScrollTop, initWishlist } from './misc';
import { initSearch, initSubscriptions } from './search';
import { initSliders } from './sliders';

type Module = (signal: AbortSignal) => Cleanup | void | undefined;

const MODULES: Module[] = [
  initAos,
  initNavFit,
  initHeader,
  initSliders,
  initDrawers,
  initLanguage,
  initSearch,
  initWishlist,
  initCart,
  initDropdowns,
  initSubscriptions,
  initPasswordToggle,
  initFooterAccordion,
  initScrollTop,
  initForms,
];

export function initSite(signal: AbortSignal): Cleanup[] {
  const cleanups: Cleanup[] = [];
  // Ошибка в одном модуле не останавливает остальные: она пишется в консоль с именем модуля
  MODULES.forEach((init) => {
    try {
      const c = init(signal);
      if (c) cleanups.push(c);
    } catch (err) {
      console.error(`[${init.name}]`, err);
    }
  });
  return cleanups;
}
