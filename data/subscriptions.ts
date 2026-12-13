// ЗАГЛУШКА: подписки пользователя и товары для поиска. BACKEND: из API подписок и каталога.
import type { SearchItem } from './search';

export type Subscription = { img: string; brand: string; name: string; active: boolean; until: string };

export const SUBSCRIPTIONS: Subscription[] = [
  {
    img: 'medicube-booster',
    brand: 'MEDICUBE',
    name: 'Апарат для догляду Бустер Про X2',
    active: true,
    until: '12.06.2027',
  },
  {
    img: 'medicube-cream',
    brand: 'MEDICUBE',
    name: 'Капсульний крем-сяйво з глутатіоном',
    active: false,
    until: '12.06.2027',
  },
];

export const SUB_SEARCH: SearchItem[] = [
  { img: 'medicube-booster', brand: 'MEDICUBE', name: 'Апарат для догляду Бустер Про X2' },
  { img: 'medicube-cream', brand: 'MEDICUBE', name: 'Капсульний крем-сяйво з глутатіоном' },
  { img: 'hourglass-palette', brand: 'HOURGLASS', name: 'Палетка Сяйво Love 2026' },
  { img: 'hourglass-brush', brand: 'HOURGLASS', name: "Пензлик Сяйво для пудри та рум'ян" },
  { img: 'kevinmurphy-blowdry', brand: 'KEVIN.MURPHY', name: 'Бальзам-ополіскувач для укладання феном' },
];
