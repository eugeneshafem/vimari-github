// Слайдеры Swiper: промо-плашка в шапке и Instagram в футере. Перенесено из js/scripts.js CALÉ (initSliders).
// Стрелки [data-prev]/[data-next] и точки [data-dots] ищутся в ближайшей .relative вокруг слайдера.
import Swiper from 'swiper';
import { A11y, Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { SwiperOptions } from 'swiper/types';
import { SETTINGS } from '@/config/settings';
import { TEXT } from '@/config/texts';
import { $, type Cleanup } from './dom';

const create = (el: HTMLElement | null, options: SwiperOptions = {}) => {
  if (!el || el.classList.contains('swiper-initialized')) return null;
  const wrap =
    el.closest<HTMLElement>('[data-slider-box]') || el.closest<HTMLElement>('.relative') || el.parentElement!;
  return new Swiper(el, {
    modules: [Navigation, Pagination, Autoplay, A11y],
    speed: 600,
    watchOverflow: true,
    navigation: { prevEl: $('[data-prev]', wrap), nextEl: $('[data-next]', wrap) },
    pagination: { el: $('[data-dots]', wrap) || $('[data-dots]', el), clickable: true },
    a11y: TEXT.slider,
    ...options,
  });
};

export function initSliders(): Cleanup {
  const promo = create($('[data-slider="promo"]'), {
    loop: true,
    autoplay: { delay: SETTINGS.promoAutoplay, disableOnInteraction: false },
    navigation: { prevEl: '[data-promo-prev]', nextEl: '[data-promo-next]' },
    pagination: false,
    allowTouchMove: true,
  });
  // Меняя здесь — поменять и --spv в globals.css («Слайдеры до запуска Swiper»).
  // spaceBetween — в каждом брейкпоинте: Swiper не наследует его от предыдущего, откатывает к базовому.
  const insta = create($('[data-slider="insta"]'), {
    slidesPerView: 2.38, // по макету на 375: пост 139px, третий выглядывает
    spaceBetween: 8,
    breakpoints: {
      576: { slidesPerView: 3.4, spaceBetween: 12 },
      1000: { slidesPerView: 5, spaceBetween: 16 },
      1300: { slidesPerView: 5, spaceBetween: 16 }, // по макету 10.12 на 1920: пост 275×380, 5 в ряд
    },
  });
  return () => {
    promo?.destroy(true, true);
    insta?.destroy(true, true);
  };
}
