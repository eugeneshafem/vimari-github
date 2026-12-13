// ЗАГЛУШКА: товары в списке бажань (как в CALÉ). BACKEND: из каталога / списка бажань пользователя.
export type Badge = { label: string; type?: 'hit' | 'new' };

export type Product = {
  id: string;
  brand: string;
  /** короткое название — в корзине и плашке «Товар додано» */
  short: string;
  /** полное название — в карточке */
  name: string;
  desc: string;
  img: string;
  /** второе фото при наведении (ПК). ЗАГЛУШКА: фото другого товара */
  hoverImg: string;
  price: number;
  old?: number;
  badges: Badge[];
  /** рассрочка monobank: «від 2 055грн/міс» */
  mono?: string;
  volumes?: { value: string; price: number }[];
  /** выбранный объём по умолчанию */
  volume?: string;
};

export const WISHLIST: Product[] = [
  {
    id: 'booster',
    brand: 'MEDICUBE',
    short: 'Апарат для догляду Бустер Про X2',
    name: 'Апарат для догляду за шкірою Бустер Про X2',
    desc: 'Багатофункціональний косметологічний пристрій для комплексного догляду за шкірою',
    img: 'medicube-booster',
    hoverImg: 'kevinmurphy-blowdry',
    price: 12325,
    old: 14500,
    badges: [{ label: '-15%' }, { label: 'Хіт', type: 'hit' }],
    mono: 'від 2 055грн/міс',
  },
  {
    id: 'palette',
    brand: 'HOURGLASS',
    short: 'Палетка Сяйво Love 2026',
    name: 'Палетка Сяйво зі святкової колекції Love 2026',
    desc: 'Палетка для обличчя',
    img: 'hourglass-palette',
    hoverImg: 'medicube-cream',
    price: 6500,
    old: 14500,
    badges: [{ label: 'New', type: 'new' }],
  },
  {
    id: 'cream',
    brand: 'MEDICUBE',
    short: 'Капсульний крем-сяйво з глутатіоном',
    name: 'Капсульний крем-сяйво з глутатіоном',
    desc: 'Крем-капсульний для обличчя з глутатіоном',
    img: 'medicube-cream',
    hoverImg: 'medicube-booster',
    price: 1011,
    old: 1190,
    badges: [{ label: '-15%' }],
  },
  {
    id: 'rinse',
    brand: 'KEVIN.MURPHY',
    short: 'Бальзам-ополіскувач для укладання феном',
    name: 'Бальзам-ополіскувач для укладання феном',
    desc: 'Бальзам з термозахистом для живлення та відновлення волосся',
    img: 'kevinmurphy-blowdry',
    hoverImg: 'hourglass-brush',
    price: 2300,
    badges: [{ label: 'Тільки в Cale' }],
    volumes: [
      { value: '40 мл', price: 565 },
      { value: '250 мл', price: 2300 },
    ],
    volume: '250 мл',
  },
  {
    id: 'brush',
    brand: 'HOURGLASS',
    short: "Пензлик Сяйво для пудри та рум'ян",
    name: "Пензлик Сяйво для пудри та рум'ян, Love 2026",
    desc: 'Двосторонній пензлик для макіяжу',
    img: 'hourglass-brush',
    hoverImg: 'hourglass-palette',
    price: 3100,
    old: 14500,
    badges: [{ label: 'Хіт', type: 'hit' }],
  },
];
