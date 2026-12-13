import { Icon } from '@/components/icons/Icon';

/** Ряд категорий: на ПК — строка (лишние прячет lib/site/header.ts → initNavFit), на мобильном — лента */
export function NavCats() {
  return (
    <>
      <nav
        className="nav-cats no-scrollbar -mx-xxs flex items-center gap-xs overflow-x-auto px-xxs lg:justify-between lg:gap-midsm"
        aria-label="Категорії"
      >
        {/* СОСТОЯНИЕ: is-active у «Акції та знижки» — кремовая плашка текущей страницы. Ставит бэкенд на странице акций: <a class="nav-promo is-active"> */}
        <a href="#" className="nav-promo">
          <Icon name="fire-percent" className="h-[16px] w-[16px] xxxl:h-[20px] xxxl:w-[20px]" />
          Акції та знижки
        </a>
        <button
          type="button"
          className="chip chip--fill flex-1 justify-center lg:hidden"
          data-drawer-open="products"
          aria-controls="drawer-products"
          aria-expanded="false"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect x=".75" y=".75" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <rect x="8.25" y=".75" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <rect x=".75" y="8.25" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <rect x="8.25" y="8.25" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          Продукція
        </button>
        <ul className="lg:contents max-lg:hidden">
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Догляд за обличчям
            </a>
          </li>
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Догляд за волоссям
            </a>
          </li>
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Догляд за тілом
            </a>
          </li>
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Декоративна косметика
            </a>
          </li>
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Парфумерія
            </a>
          </li>
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Аксесуари
            </a>
          </li>
          <li className="shrink-0">
            <a href="#" className="nav-link">
              Б&apos;юті-гаджети
            </a>
          </li>
        </ul>
        {/* ЗАКАЗЧИК: если категории не помещаются в ряд (1000–1459px), JS (initNavFit) прячет последние, а эта кнопка
             открывает боковую панель «Продукція» со всеми категориями */}
        <button
          type="button"
          className="nav-link nav-all"
          data-drawer-open="products"
          aria-controls="drawer-products"
          aria-expanded="false"
          data-nav-all=""
          hidden
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
            <rect x=".75" y=".75" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <rect x="8.25" y=".75" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <rect x=".75" y="8.25" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <rect x="8.25" y="8.25" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          Показати усі
        </button>
        <a href="#" className="nav-link flex shrink-0 items-center gap-xs max-lg:hidden">
          <Icon name="gift" className="h-[18px] w-[18px] xxxl:h-[20px] xxxl:w-[20px]" />
          Подарункові набори
        </a>
      </nav>
    </>
  );
}
