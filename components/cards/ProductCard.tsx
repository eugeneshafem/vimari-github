import Image from 'next/image';
import { Icon } from '@/components/icons/Icon';
import { TEXT } from '@/config/texts';
import type { Product } from '@/data/products';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/formatPrice';

const BADGE = { hit: 'product-card__badge--hit', new: 'product-card__badge--new' } as const;

type ProductCardProps = {
  product: Product;
  /** товар уже в списке бажань — сердечко закрашено */
  wished?: boolean;
};

/**
 * Карточка товара (из CALÉ). Сердечко — lib/site/misc.ts (initWishlist), «Купити» и объём — lib/site/cart.ts.
 * data-* у <article> — данные для плашки «Товар додано». ЗАГЛУШКА: ссылки на товар — «#».
 */
export function ProductCard({ product: p, wished = false }: ProductCardProps) {
  return (
    <article
      className="product-card group/card"
      data-product=""
      data-id={p.id}
      data-brand={p.brand}
      data-name={p.short}
      data-price={p.price}
      data-old={p.old}
      data-img={`/images/products/${p.img}.webp`}
      data-volume-value={p.volume}
    >
      <div className="absolute inset-x-[10px] top-[10px] z-2 flex items-start justify-between lg:inset-x-[12px] lg:top-[12px]">
        <div className="flex flex-col items-start gap-[6px] lg:gap-xs">
          {p.badges.map((b) => (
            <span key={b.label} className={cn('product-card__badge', b.type && BADGE[b.type])}>
              {b.label}
            </span>
          ))}
        </div>
        <button
          type="button"
          className={cn('wish-btn -mr-xxs -mt-xxs', wished && 'is-active')}
          aria-label={wished ? TEXT.wishRemove : TEXT.wishAdd}
          aria-pressed={wished}
        >
          <svg width="26" height="23" viewBox="0 0 26 23" fill="none" aria-hidden="true">
            <path
              className="icon-fill"
              fill="currentColor"
              d="M13 21.5S2 15 1.3 8.2C.8 4.3 3.4 1.3 6.9 1.3c2.5 0 4.6 1.4 6.1 3.6 1.5-2.2 3.6-3.6 6.1-3.6 3.5 0 6.1 3 5.6 6.9C24 15 13 21.5 13 21.5Z"
            />
            <path
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              d="M13 21.5S2 15 1.3 8.2C.8 4.3 3.4 1.3 6.9 1.3c2.5 0 4.6 1.4 6.1 3.6 1.5-2.2 3.6-3.6 6.1-3.6 3.5 0 6.1 3 5.6 6.9C24 15 13 21.5 13 21.5Z"
            />
          </svg>
        </button>
      </div>
      {/* Фото товара: при наведении (только ПК, ЗАКАЗЧИК) показывается второе */}
      <a
        href="#"
        className="relative mx-auto mb-[16px] mt-[21px] block h-[152px] w-[85%] overflow-hidden lg:mb-[20px] lg:mt-[26px] lg:h-[190px]"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={`/images/products/${p.img}.webp`}
          width="580"
          height="540"
          alt={`${p.brand} ${p.name}`}
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-500 lg:group-hover/card:opacity-0"
          loading="lazy"
          data-photo=""
        />
        <Image
          src={`/images/products/${p.hoverImg}.webp`}
          width="580"
          height="540"
          alt=""
          className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 lg:group-hover/card:opacity-100 max-lg:hidden"
          loading="lazy"
          data-photo-hover=""
        />
      </a>
      <p className="text-[9px] font-semibold uppercase leading-120 tracking-[0.12em] lg:text-11">{p.brand}</p>
      <h3 className="mt-[5px] text-12 font-semibold leading-130 lg:mt-[6px] lg:text-15">
        <a href="#" className="transition-colors hover:text-plum">
          {p.name}
        </a>
      </h3>
      <p className="mt-[5px] text-10 font-light leading-130 lg:mt-[6px] lg:text-13">{p.desc}</p>
      <div className="buy-area mt-auto pt-midsm">
        {p.mono && (
          // Рассрочка monobank: чёрная плашка-пилюля, логотип белый (чёрный рисунок перекрашен фильтром)
          <div className="mb-xs flex items-center gap-xs">
            <span className="flex shrink-0 rounded-20 bg-black px-[8px] py-[3px]">
              <Image
                src="/images/icons/monobank.webp"
                width="60"
                height="14"
                alt="monobank"
                className="h-[12px] w-auto brightness-0 invert lg:h-[14px]"
                loading="lazy"
              />
            </span>
            <span className="text-10 font-semibold lg:text-12">{p.mono.replace(' ', ' ')}</span>
          </div>
        )}
        {p.volumes && (
          <div className="volume-select mb-xs" data-volume="">
            <button type="button" className="volume-select__toggle" aria-haspopup="listbox" aria-expanded="false">
              <span>
                <span className="opacity-60">Об&apos;єм:</span>{' '}
                <b className="font-bold" data-volume-label="">
                  {p.volume}
                </b>
              </span>
              <Icon name="chevron-down" className="volume-select__chevron h-[7px] w-[10px] transition-transform" />
            </button>
            <div className="volume-select__list" role="listbox">
              {p.volumes.map((v) => (
                <button
                  key={v.value}
                  type="button"
                  className="volume-select__option"
                  role="option"
                  aria-selected={v.value === p.volume}
                  data-value={v.value}
                  data-price={v.price}
                >
                  <span>{v.value}</span>
                  <span>{formatPrice(v.price)}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {/* ЗАКАЗЧИК: цена и «Купити» — всегда в одну строку (.buy-row в globals.css) */}
        <div className="buy-row flex items-end justify-between gap-xs">
          <div className="shrink-0">
            {p.old && (
              <span
                className="block text-10 font-light leading-120 line-through opacity-60 lg:text-12"
                data-old-view=""
              >
                {formatPrice(p.old)}
              </span>
            )}
            <span className="block whitespace-nowrap text-15 font-semibold leading-120 lg:text-19" data-price-view="">
              {formatPrice(p.price)}
            </span>
          </div>
          <button type="button" className="button-cta button-cta--sm buy-btn shrink-0" data-buy="">
            {TEXT.buy}
          </button>
        </div>
      </div>
    </article>
  );
}
