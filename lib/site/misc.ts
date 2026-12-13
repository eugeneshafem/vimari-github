// Мелкие модули: появление при прокрутке, сердечко «Список бажань», аккордеон футера, «наверх».
// Перенесено из js/scripts.js CALÉ (initAos, initWishlist, initFooterAccordion, initScrollTop).
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SETTINGS } from '@/config/settings';
import { TEXT } from '@/config/texts';
import { $, $$, mqLg, type Cleanup } from './dom';
import { toast } from './notify';

/** Появление блоков при прокрутке: [data-aos] получает .aos-animate */
export function initAos(): Cleanup | undefined {
  const items = $$('[data-aos]:not(.aos-animate)');
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('aos-animate');
        io.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  items.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/**
 * Список бажань: сердечко .wish-btn в карточке, счётчик [data-wish-count] в шапке.
 * BACKEND: сохранять выбор на сервере; сейчас живёт до перезагрузки страницы.
 */
export function initWishlist(signal: AbortSignal) {
  document.addEventListener(
    'click',
    (e) => {
      const btn = (e.target as Element).closest?.('.wish-btn');
      if (!btn) return;
      const counter = $('[data-wish-count]');
      const active = btn.classList.toggle('is-active');
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? TEXT.wishRemove : TEXT.wishAdd);
      if (counter) {
        const n = Math.max(0, (Number(counter.textContent) || 0) + (active ? 1 : -1));
        counter.textContent = String(n);
        counter.classList.toggle('hidden', n === 0);
      }
      toast(active ? TEXT.wishAdded : TEXT.wishRemoved);
    },
    { signal },
  );
}

/** Аккордеон «Каталог» / «Покупцям» в футере — только на мобильном */
export function initFooterAccordion(signal: AbortSignal) {
  $$('[data-f-acc]').forEach((acc) => {
    const btn = $('[data-f-acc-btn]', acc);
    const body = $('.f-acc__body', acc);
    btn?.addEventListener(
      'click',
      () => {
        if (mqLg().matches || !body) return;
        const open = !acc.classList.contains('is-open');
        acc.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        body.style.maxHeight = open ? `${body.scrollHeight}px` : '';
      },
      { signal },
    );
  });
}

/** Кнопка «наверх» в футере: GSAP ScrollTo — разгон и торможение, длительность зависит от расстояния (0.8–1.6 с) */
export function initScrollTop(signal: AbortSignal) {
  gsap.registerPlugin(ScrollToPlugin);
  $$('[data-scroll-top]').forEach((b) =>
    b.addEventListener(
      'click',
      () => {
        const { min, max, perPx } = SETTINGS.scrollTop;
        // autoKill выключен: на телефонах он сразу обрывал прокрутку из-за инерции страницы
        gsap.to(window, {
          duration: Math.min(max, Math.max(min, window.scrollY * perPx)),
          scrollTo: { y: 0, autoKill: false },
          ease: 'power3.inOut',
          overwrite: true,
        });
      },
      { signal },
    ),
  );
}
