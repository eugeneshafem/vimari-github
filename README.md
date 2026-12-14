# CALÉ: личный кабинет на Next.js

Страницы личного кабинета CALÉ (заказы, подписки, личные данные, список бажань) на Next.js 16 (App Router) + TypeScript + Tailwind CSS 3. Внешний вид, отступы, иконки, эффекты и решения заказчика перенесены из HTML-версии CALÉ (`CALE тест/`), она собрана по тем же фреймам Figma `5FC7NCkA5TppaxTePwlh2j`. Сайт: https://vimari-block.vercel.app/

## Как запустить и проверить
| Что | Команда |
|---|---|
| Поставить зависимости (один раз) | `npm install` |
| Запустить для разработки | `npm run dev` → http://localhost:3000 |
| Собрать | `npm run build` |
| Проверить всё | `npm run check` (нужен `npx playwright install chromium`) |

## Страницы
Корень сайта (`/`) — «Мої замовлення»: пользователь попадает туда сразу. Логотип, «Головна» в крошках и «Особистий кабінет» в шапке ведут на `/`.

| Адрес | Файл | Макет (ПК / моб.) |
|---|---|---|
| [/](https://vimari-block.vercel.app/): мои заказы | `app/page.tsx` | 815:4589 / 815:5454 |
| [/orders-empty](https://vimari-block.vercel.app/orders-empty): заказов нет | `app/orders-empty/page.tsx` | 822:2 / 822:506 |
| [/orders/5202](https://vimari-block.vercel.app/orders/5202): заказ (есть у каждого из 10 заказов) | `app/orders/[id]/page.tsx` | 815:6138 / 815:6913 |
| [/subscriptions](https://vimari-block.vercel.app/subscriptions): мои подписки, список при вводе, зелёное уведомление | `app/subscriptions/page.tsx` | 815:5083 / 815:5780; список 815:12322 / 815:12709; уведомление 815:6077 |
| [/profile](https://vimari-block.vercel.app/profile): личные данные | `app/profile/page.tsx` | 815:6517 / 815:7208 |
| [/wishlist](https://vimari-block.vercel.app/wishlist): список бажань с товарами | `app/wishlist/page.tsx` | карточка товара CALÉ |
| [/wishlist-empty](https://vimari-block.vercel.app/wishlist-empty): список бажань пуст | `app/wishlist-empty/page.tsx` | 822:842 |

## Структура
```
app/                       страницы (page.tsx), layout.tsx (шапка + футер), globals.css (стили CALÉ), fonts/ (RF Dewi)
components/layout/         Header, Footer, SiteScripts (подключает поведение)
components/layout/header/  HeaderPromo, SearchForm, HeaderActions, NavCats, Drawers
components/layout/footer/  FooterInsta, FooterNewsletter, FooterMain, FooterBottom
components/account/        AccountLayout (крошки + меню + карточка раздела), AccountLinks, OrderRow, SubCard
components/cards/          ProductCard
components/ui/             PageHead, Status, Pagination, EmptyState, FormField, SearchResults
components/icons/          Icon + icon-data.ts (39 иконок CALÉ)
lib/site/                  поведение (бывший js/scripts.js): header, menu, search, forms, cart, sliders, misc, notify
lib/                       fonts.ts, cn.ts, formatPrice.ts
config/settings.ts         настройки (бывший CONFIG)
config/texts.ts            тексты для пользователя (бывший TEXT)
data/                      ЗАГЛУШКА: заказы, подписки, товары, результаты поиска, посты Instagram
public/images/             картинки (WebP, SVG); public/favicons/: иконки сайта
tailwind.config.ts         токены CALÉ (без изменений)
```

## Брейкпоинты
`sm` 576 · `md` 768 · **`lg` 1000: граница мобильный/ПК** · `midlg` 1200 (заказы из карточек → в таблицу) · `xl` 1300 · `xxl` 1460 · `xxxl` 1600 · `xxxxl` 1700.

## Компоненты
| Компонент | Где используется | Пропсы |
|---|---|---|
| `Header`, `Footer` | `app/layout.tsx`, все страницы | — |
| `AccountLayout` | все страницы кабинета | `active` (раздел меню), `crumbs?`, `children` |
| `OrderRow` | `/` | `order` |
| `SubCard` | `/subscriptions` | `sub` |
| `ProductCard` | `/wishlist` | `product`, `wished?` |
| `EmptyState` | `/orders-empty`, `/wishlist-empty` | `icon`, `title`, `children` |
| `Status` | заказы, подписки | `type`: processing / done / cancelled / active / off |
| `FormField` | `/profile` | `id`, `label`, `required?`, `error`, `type?`, `pass?` … |
| `Icon` | везде | `name`, `className` |
| `GooFill` | «Переглянути», «Скасувати підписку» (с классом `.button-goo`) | — |

## Поведение
Разметка серверная. `components/layout/SiteScripts.tsx` после загрузки запускает модули `lib/site/` и перезапускает их при переходе на другую страницу (старые обработчики снимаются).

| Модуль | Что делает |
|---|---|
| `header.ts` | шапка сворачивается при прокрутке вниз, ряд категорий прячет лишние (1000–1459) |
| `menu.ts` | бургер и «Продукція», язык, список разделов кабинета на мобильном |
| `search.ts` | поиск в шапке (фильтр, затемнение) и поиск товара в «Мої підписки» + отмена / продление подписки |
| `forms.ts` | проверка форм, телефон с флагом и маской (intl-tel-input), «глазик» у пароля |
| `cart.ts` | «Купити» → «У кошику», плашка «Товар додано», выбор объёма |
| `sliders.ts` | промо-плашка и Instagram (Swiper) |
| `misc.ts` | появление при прокрутке, сердечко + счётчик, аккордеон футера, «наверх» (GSAP) |
| `notify.ts` | короткие уведомления и фирменное уведомление UI-кита (зелёное / красное) |

## Настройки (`SETTINGS`)
| Ключ | Что |
|---|---|
| `breakpointLg` | 1000, граница мобильный/ПК |
| `header.*` | когда шапка сворачивается и разворачивается |
| `promoAutoplay` | смена сообщений в промо-плашке, мс |
| `toastDuration`, `noticeDuration` | сколько висят уведомления, мс |
| `addedPopup` | сколько висит плашка «Товар додано», мс |
| `passwordMin` | минимальная длина нового пароля |
| `scrollTop` | длительность прокрутки «наверх» |

## Для бэкенда
- Точки подключения: поиск `BACKEND:`; временные данные: `ЗАГЛУШКА:` и папка `data/`.
- Переменных окружения нет.

## Решения заказчика
Все решения CALÉ (README CALÉ, «Решения заказчика» и «Стандарт размеров») перенесены вместе со стилями; в коде — метка `ЗАКАЗЧИК:`. Для кабинета важны:
- Статус заказа: в обработке — кремовый, выполнен — зелёный (Success из UI-кита), отменён — розовый (10.12).
- На 1000–1199 список заказов — карточками (таблице тесно).
- Обводки фокуса нет нигде; наведение плавное, без мерцания (заливка слоем `::before`).
- Стрелки слайдеров меньше макета: ПК 40, с 1460 — 48.
- «Переглянути» и «Скасувати підписку» при наведении заливаются «жидко» (пятна сливаются, как на видео-образце заказчика 14.12): класс `.button-goo` + `components/ui/GooFill.tsx`. Чтобы так же сделать другую кнопку — добавить ей `.button-goo` и `<GooFill />` внутрь.

## Деплой
Репозиторий `vimari-github/` (GitHub eugeneshafem/vimari-github), Vercel собирает `next build`. Коммит и push делает Stop-хук (`.claude/hooks/autocommit.sh`) после зелёного `npm run check`.

## История изменений
- **14.12** — жидкая заливка при наведении у «Переглянути» и «Скасувати підписку»; затем — плавнее, особенно в конце.
- **13.12** — кабинет CALÉ перенесён на Next.js: шапка и футер (по частям), «Мої замовлення» (главная), пустые заказы, заказ, подписки с уведомлением, личные данные, список бажань (с товарами и пустой).

## Известные ограничения
- Поп-апов CALÉ (корзина, вход, отзыв) в проекте нет: «Купити» показывает плашку «Товар додано» из шапки, корзина и «Повторити замовлення» ведут на `#`.
- Каталога нет: категории, товары, «Перейти до каталогу» — заглушки (`#` или `/`).
- Пагинация заказов — разметка (`?page=N` открывает ту же страницу).
- Не проверено на реальных iPhone / Safari: только Chromium (Playwright).
