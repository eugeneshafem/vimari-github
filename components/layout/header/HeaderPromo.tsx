import { Icon } from '@/components/icons/Icon';

/** Промо-плашка над шапкой: слайдер сообщений (Swiper, lib/site/sliders.ts) */
export function HeaderPromo() {
  return (
    <>
      <div data-promo="" className="relative bg-plum font-secondary text-10 text-white sm:text-11 lg:text-14">
        <div className="container">
          <div className="mx-auto flex max-w-[764px] items-center justify-between gap-xxs py-[7px] lg:gap-sm lg:py-[10px]">
            <button
              type="button"
              className="shrink-0 p-xxs opacity-80 transition-opacity hover:opacity-100"
              data-promo-prev=""
              aria-label="Попереднє повідомлення"
            >
              <Icon name="chevron-sm" className="h-[14px] w-[14px] rotate-180 text-white" />
            </button>
            <div className="swiper min-w-0 flex-1 lg:max-w-[600px]" data-slider="promo">
              <div className="swiper-wrapper">
                <div className="swiper-slide !flex !h-auto items-center justify-center">
                  <div className="flex items-center justify-center gap-midsm text-center leading-130">
                    <Icon name="truck" className="hidden h-[20px] w-[20px] sm:inline-block" />
                    <span>Безкоштовна доставка від 3&nbsp;000&nbsp;грн по&nbsp;всій Україні</span>
                  </div>
                </div>
                <div className="swiper-slide !flex !h-auto items-center justify-center">
                  <div className="flex items-center justify-center gap-midsm text-center leading-130">
                    <Icon name="truck" className="hidden h-[20px] w-[20px] sm:inline-block" />
                    <span>Святкова подарункова упаковка до&nbsp;кожного замовлення</span>
                  </div>
                </div>
                <div className="swiper-slide !flex !h-auto items-center justify-center">
                  <div className="flex items-center justify-center gap-midsm text-center leading-130">
                    <Icon name="truck" className="hidden h-[20px] w-[20px] sm:inline-block" />
                    <span>Лише оригінальна продукція від офіційних постачальників</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="shrink-0 p-xxs opacity-80 transition-opacity hover:opacity-100"
              data-promo-next=""
              aria-label="Наступне повідомлення"
            >
              <Icon name="chevron-sm" className="h-[14px] w-[14px] text-white" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
