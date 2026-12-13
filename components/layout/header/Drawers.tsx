import { Icon } from '@/components/icons/Icon';

/** Боковые панели: бургер-меню и «Продукція» + затемнение. Поведение — lib/site/drawers.ts */
export function Drawers() {
  return (
    <>
      {/* ═══ Боковые панели: бургер-меню и «Продукція»: начало ═══ */}
      <div className="overlay" data-overlay=""></div>

      <aside className="drawer" id="drawer-menu" aria-label="Меню" data-drawer="menu" aria-hidden="true" inert>
        <div className="drawer__panel" data-panel-main="">
          <button type="button" className="drawer__x drawer__x--corner" aria-label="Закрити меню" data-drawer-close="">
            <svg
              viewBox="0 0 14 14"
              fill="none"
              className="icon h-[14px] w-[14px] lg:h-[20px] lg:w-[20px]"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M2 2L12 12M12 2L2 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </button>
          <div className="drawer__group">
            <p className="drawer__title">
              <Icon name="fire-percent" className="h-[20px] w-[20px]" />
              Знижки та акції
            </p>
            <ul>
              <li>
                <a href="#" className="drawer__link">
                  Знижки
                </a>
              </li>
              <li>
                <a href="#" className="drawer__link">
                  Спеціальні пропозиції
                </a>
              </li>
            </ul>
          </div>
          <div className="drawer__group">
            <p className="drawer__title">Бренди</p>
            <ul>
              <li>
                <a href="#" className="drawer__link">
                  Всі бренди
                </a>
              </li>
              <li>
                <a href="#" className="drawer__link">
                  Новинки
                </a>
              </li>
              <li>
                <a href="#" className="drawer__link">
                  Бестселери
                </a>
              </li>
            </ul>
          </div>
          <div className="drawer__group">
            <p className="drawer__title">Категорії</p>
            <ul>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Доглядова косметика для обличчя">
                  Доглядова косметика для обличчя{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Догляд за волоссям">
                  Догляд за волоссям{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Догляд за тілом">
                  Догляд за тілом{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Декоративна косметика">
                  Декоративна косметика{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Парфумерія">
                  Парфумерія{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Аксесуари">
                  Аксесуари{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
              <li>
                <button type="button" className="drawer__link" data-sub-open="Б'юті-гаджети">
                  Б&apos;юті-гаджети{' '}
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="icon h-[16px] w-[16px] shrink-0 text-plum"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            </ul>
          </div>
          <div className="drawer__group">
            <ul>
              <li>
                <a href="#" className="drawer__link">
                  Про нас
                </a>
              </li>
              <li>
                <a href="#" className="drawer__link">
                  Блог
                </a>
              </li>
            </ul>
          </div>
          <div className="lang-switch" role="group" aria-label="Мова сайту">
            <button type="button" aria-pressed="false" data-lang-set="RU">
              RU
            </button>
            <span className="h-[22px] w-px bg-line" aria-hidden="true"></span>
            <button type="button" aria-pressed="true" data-lang-set="UA">
              UA
            </button>
          </div>
        </div>
        <div className="drawer__panel drawer__panel--sub" data-panel-sub="">
          <div className="drawer__topbar">
            <button type="button" className="drawer__back" data-sub-back="">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="icon h-[16px] w-[16px]"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M10 3L5 8L10 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Назад
            </button>
            <button type="button" className="drawer__x" aria-label="Закрити меню" data-drawer-close="">
              <svg
                viewBox="0 0 14 14"
                fill="none"
                className="icon h-[14px] w-[14px] lg:h-[20px] lg:w-[20px]"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 2L12 12M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </button>
          </div>
          <div className="flex flex-col items-start gap-[10px] px-midmd pt-[18px]">
            <p className="font-secondary text-16 font-bold leading-[22px] text-plum" data-sub-title="">
              Доглядова косметика для обличчя
            </p>
            <a href="#" className="link-all lg:text-12">
              Дивитись усі товари
            </a>
          </div>
          <ul className="px-midmd pb-[18px] pt-[26px]">
            <li>
              <a href="#" className="drawer__link">
                Догляд за обличчям{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Догляд за очима{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Догляд за губами{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                SPF та автозасмага{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Точкові засоби{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Набори{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Для нього{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </aside>

      <aside
        className="drawer"
        id="drawer-products"
        aria-label="Продукція"
        data-drawer="products"
        aria-hidden="true"
        inert
      >
        <div className="drawer__panel" data-panel-main="">
          <div className="drawer__topbar">
            <p className="font-secondary text-16 font-bold uppercase text-plum">Продукція</p>
            <button type="button" className="drawer__x" aria-label="Закрити" data-drawer-close="">
              <svg
                viewBox="0 0 14 14"
                fill="none"
                className="icon h-[14px] w-[14px] lg:h-[20px] lg:w-[20px]"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 2L12 12M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </button>
          </div>
          <div className="flex flex-col items-start px-midmd pt-[18px]">
            <a href="#" className="link-all lg:text-12">
              Дивитись усі товари
            </a>
          </div>
          <ul className="px-midmd pt-[26px]">
            <li>
              <button type="button" className="drawer__link" data-sub-open="Доглядова косметика для обличчя">
                Доглядова косметика для обличчя{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
            <li>
              <button type="button" className="drawer__link" data-sub-open="Догляд за волоссям">
                Догляд за волоссям{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
            <li>
              <button type="button" className="drawer__link" data-sub-open="Догляд за тілом">
                Догляд за тілом{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
            <li>
              <button type="button" className="drawer__link" data-sub-open="Декоративна косметика">
                Декоративна косметика{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
            <li>
              <button type="button" className="drawer__link" data-sub-open="Парфумерія">
                Парфумерія{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
            <li>
              <button type="button" className="drawer__link" data-sub-open="Аксесуари">
                Аксесуари{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
            <li>
              <button type="button" className="drawer__link" data-sub-open="Б'юті-гаджети">
                Б&apos;юті-гаджети{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
          </ul>
          <div className="px-midmd">
            <a href="#" className="drawer__link">
              <Icon name="gift" className="h-[18px] w-[18px]" />
              <span className="mr-auto pl-xs">Подарункові набори</span>
            </a>
          </div>
        </div>
        <div className="drawer__panel drawer__panel--sub" data-panel-sub="">
          <div className="drawer__topbar">
            <button type="button" className="drawer__back" data-sub-back="">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="icon h-[16px] w-[16px]"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M10 3L5 8L10 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Назад
            </button>
            <button type="button" className="drawer__x" aria-label="Закрити" data-drawer-close="">
              <svg
                viewBox="0 0 14 14"
                fill="none"
                className="icon h-[14px] w-[14px] lg:h-[20px] lg:w-[20px]"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 2L12 12M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </button>
          </div>
          <div className="flex flex-col items-start gap-[10px] px-midmd pt-[18px]">
            <p className="font-secondary text-16 font-bold leading-[22px] text-plum" data-sub-title="">
              Доглядова косметика для обличчя
            </p>
            <a href="#" className="link-all lg:text-12">
              Дивитись усі товари
            </a>
          </div>
          <ul className="px-midmd pb-[18px] pt-[26px]">
            <li>
              <a href="#" className="drawer__link">
                Догляд за обличчям{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Догляд за очима{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Догляд за губами{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                SPF та автозасмага{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Точкові засоби{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Набори{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="#" className="drawer__link">
                Для нього{' '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="icon h-[16px] w-[16px] shrink-0 text-plum"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 3L11 8L6 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </aside>

      {/* ═══ Боковые панели: бургер-меню и «Продукція»: конец ═══ */}
    </>
  );
}
