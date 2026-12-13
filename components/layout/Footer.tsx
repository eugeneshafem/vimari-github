import { Icon } from '@/components/icons/Icon';
import { FooterBottom } from './footer/FooterBottom';
import { FooterInsta } from './footer/FooterInsta';
import { FooterMain } from './footer/FooterMain';
import { FooterNewsletter } from './footer/FooterNewsletter';

/** Футер сайта (один на все страницы, подключён в app/layout.tsx). Части — в components/layout/footer/ */
export function Footer() {
  return (
    <>
      <footer className="relative rounded-t-32 bg-plum text-white lg:rounded-t-75">
        <button
          type="button"
          className="fill fill--rose absolute right-[max(2.5%,16px)] top-0 z-3 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum shadow-[0_6px_16px_rgba(0,0,0,0.18)] lg:hidden"
          aria-label="Нагору"
          data-scroll-top=""
        >
          <Icon name="arrow" className="h-[16px] w-[12px] -rotate-90" />
        </button>

        {/* Instagram. ЗАГЛУШКА: посты — статичные картинки. BACKEND: последние посты ленты */}
        <FooterInsta />

        {/* Подписка на новости */}
        <FooterNewsletter />

        {/* Основная часть футера: контакты, меню, обратный звонок */}
        <FooterMain />

        {/* Нижняя полоса: оплата | копирайт, документы, «Розроблено», «наверх» (по макету) */}
        <FooterBottom />
      </footer>
    </>
  );
}
