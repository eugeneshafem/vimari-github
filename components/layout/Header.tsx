import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { Drawers } from './header/Drawers';
import { HeaderActions } from './header/HeaderActions';
import { HeaderPromo } from './header/HeaderPromo';
import { NavCats } from './header/NavCats';
import { SearchForm } from './header/SearchForm';

const SPACER_SCRIPT =
  "(function(){var h=document.querySelector('[data-header]');var s=document.querySelector('[data-header-spacer]');if(h&&s)s.style.height=h.offsetHeight+'px';})();";

/** Шапка сайта (одна на все страницы, подключена в app/layout.tsx). Части — в components/layout/header/ */
export function Header() {
  return (
    <>
      {/* ═══ Шапка: начало ═══ */}
      <header className="header fixed inset-x-0 top-0 z-100" data-header="">
        {/* Промо-плашка внутри фиксированной шапки: при скролле уезжает вместе с ней (transform), без пересчёта на каждом кадре */}
        <HeaderPromo />
        <div className="header__wrap container">
          <div className="header__card card-shadow relative bg-white px-sm pb-midsm pt-midsm lg:rounded-35 lg:px-md lg:pb-sm lg:pt-midsm xxxl:px-[30px] xxxl:pb-[14px] xxxl:pt-[11px]">
            {/* Верхний ряд: сворачивается при скролле вниз (.header.is-compact) */}
            <div className="header__top">
              <div className="header__top-inner">
                <div className="flex items-center gap-sm">
                  {/* Слева: бургер-меню, «Продукція», поиск */}
                  {/* По макету боковые группы выровнены по центру буквы «А» логотипа (акцент над É поднимает центр картинки): сдвиг ≈10% высоты логотипа */}
                  <div className="flex flex-1 items-center gap-sm lg:relative lg:z-3 lg:translate-y-[4.5px] lg:gap-md xxxl:translate-y-[5.5px]">
                    <button
                      type="button"
                      className="flex items-center gap-midsm font-secondary text-15 font-light transition-colors hover:text-berry xxxl:text-16"
                      data-drawer-open="menu"
                      aria-controls="drawer-menu"
                      aria-expanded="false"
                    >
                      <Icon name="menu" className="h-[16px] w-[22px] lg:h-[19px] lg:w-[26px]" />
                      <span className="max-lg:sr-only">Меню</span>
                    </button>
                    {/* Пользователь уже в кабинете: иконка ведёт на «Мої замовлення» (/). BACKEND: гостю — поп-ап входа, как в CALÉ */}
                    <Link href="/" className="flex lg:hidden" aria-label="Особистий кабінет">
                      <Icon name="user" className="h-[20px] w-[18px]" />
                    </Link>
                    <span className="h-[28px] w-[1px] bg-line max-lg:hidden" aria-hidden="true"></span>
                    <div className="flex-1 max-lg:hidden">
                      <SearchForm variant="pc" />
                    </div>
                  </div>
                  {/* Логотип */}
                  <Link href="/" className="shrink-0" aria-label="CALÉ - на головну">
                    <Image
                      src="/images/logo.svg"
                      width="133"
                      height="44"
                      alt="CALÉ"
                      className="h-[28px] w-auto lg:h-[44px] xxxl:h-[54px]"
                    />
                  </Link>
                  {/* Справа: язык, вход, список бажань, корзина. BACKEND: счётчики data-wish-count и data-cart-count */}
                  <HeaderActions />
                </div>

                {/* Поиск на мобильном */}
                <div className="mt-midsm lg:hidden">
                  <SearchForm variant="mob" />
                </div>
              </div>
            </div>

            {/* Меню категорий: на ПК — строка, на мобильном — горизонтальная лента. BACKEND: ссылки на категории */}
            <NavCats />
          </div>
        </div>
      </header>
      {/* ═══ Шапка: конец ═══ */}
      {/* Распорка под фиксированной шапкой. Высоту ставит скрипт сразу при загрузке HTML (до библиотек):
          иначе первые ~0.8 с контент стоит под шапкой и потом прыгает вниз. Дальше её уточняет lib/site/header.ts.
          Скрипт отдаётся строкой внутри <div>: браузер выполняет его при разборе страницы, а React не видит
          тег <script> (иначе предупреждение). suppressHydrationWarning — высота, поставленная скриптом, не ошибка. */}
      <div aria-hidden="true" data-header-spacer="" suppressHydrationWarning></div>
      <div hidden dangerouslySetInnerHTML={{ __html: `<script>${SPACER_SCRIPT}</script>` }} />
      {/* затемнение страницы под шапкой, пока открыт поиск (body.search-open) */}
      <div className="search-overlay" aria-hidden="true" data-search-overlay=""></div>

      <Drawers />
    </>
  );
}
