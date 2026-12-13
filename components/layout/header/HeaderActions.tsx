import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';

/** Правая часть шапки: язык, кабинет, список бажань, корзина (+ плашка «Товар додано») */
export function HeaderActions() {
  return (
    <>
      <div className="flex flex-1 items-center justify-end gap-sm font-secondary text-14 font-light lg:relative lg:z-3 lg:translate-y-[4.5px] lg:gap-md xxl:text-15 xxxl:translate-y-[5.5px] xxxl:text-16">
        <div className="relative max-lg:hidden" data-lang="">
          <button
            type="button"
            className="flex items-center gap-xxs transition-colors hover:text-berry"
            aria-haspopup="true"
            aria-expanded="false"
            data-lang-btn=""
          >
            <span data-lang-current="">UA</span>
            <Icon name="chevron-sm" className="h-[12px] w-[12px] rotate-90 transition-transform" />
          </button>
          <ul
            className="card-shadow invisible absolute left-1/2 top-[calc(100%+8px)] z-5 -translate-x-1/2 overflow-hidden rounded-12 bg-white py-xxs opacity-0 transition-all"
            data-lang-list=""
          >
            <li>
              <button
                type="button"
                className="block w-full px-sm py-xxs text-left font-bold transition-colors hover:bg-blush"
                data-lang-set="UA"
              >
                UA
              </button>
            </li>
            <li>
              <button
                type="button"
                className="block w-full px-sm py-xxs text-left transition-colors hover:bg-blush"
                data-lang-set="RU"
              >
                RU
              </button>
            </li>
          </ul>
        </div>
        <Link href="/" className="flex items-center gap-xs transition-colors hover:text-berry max-lg:hidden">
          <Icon name="user" className="h-[22px] w-[19px] xxxl:h-[29px] xxxl:w-[25px]" />
          <span className="sr-only whitespace-nowrap xl:not-sr-only">Особистий кабінет</span>
        </Link>
        <Link
          href="/wishlist"
          className="flex items-center gap-xs transition-colors hover:text-berry"
          aria-label="Список бажань"
        >
          <span className="relative flex">
            <Icon name="heart" className="h-[18px] w-[21px] lg:h-[21px] lg:w-[24px] xxxl:h-[28px] xxxl:w-[32px]" />
            <span className="badge-count" data-wish-count="">
              1
            </span>
          </span>
          <span className="hidden whitespace-nowrap xl:inline">Список бажань</span>
        </Link>
        <div className="relative">
          {/* ЗАКАЗЧИК 10.12: иконка корзины ведёт на страницу корзины; поп-ап корзины открывается только после «Купити» */}
          <a href="#" className="relative flex transition-colors hover:text-berry" aria-label="Кошик">
            <Icon name="bag" className="h-[22px] w-[22px] lg:h-[28px] lg:w-[28px] xxxl:h-[32px] xxxl:w-[32px]" />
            <span className="badge-count" data-cart-count="">
              3
            </span>
          </a>
          {/* Плашка «Товар додано до кошика»: показывает JS после «Купити» (initCart) */}
          <div className="added-popup font-primary" role="status" aria-live="polite" data-added-popup="">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-xs text-14 font-bold">
                <Icon name="check-circle" className="h-[16px] w-[16px] text-success" />
                Товар додано до кошика
              </p>
              <button
                type="button"
                className="text-black/60 transition-colors hover:text-plum"
                aria-label="Закрити"
                data-added-close=""
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="mt-sm flex items-center gap-midsm border-y border-line py-midsm">
              <span className="card-shadow flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-8 bg-white">
                <Image
                  src="/images/products/hourglass-brush.webp"
                  width="580"
                  height="540"
                  alt=""
                  className="h-[48px] w-auto object-contain"
                  data-added-img=""
                  unoptimized
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-10 font-bold tracking-[0.12em]" data-added-brand=""></span>
                <span className="block truncate text-13" data-added-name=""></span>
              </span>
              <span className="whitespace-nowrap text-14 font-bold" data-added-price=""></span>
            </div>
            <p className="mt-midsm flex justify-between text-13 font-light">
              <span>
                У кошику <span data-added-count=""></span>
              </span>
              <b className="font-bold" data-added-total=""></b>
            </p>
            <div className="mt-sm flex flex-col gap-xs">
              <a href="#" className="button-cta w-full">
                Перейти до кошика
              </a>
              <button type="button" className="button-cta button-cta--cream w-full" data-added-close="">
                Продовжити покупки
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
