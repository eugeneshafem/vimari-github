// ЗАГЛУШКА: результаты поиска — статичный список, JS фильтрует его по введённому (lib/site/search.ts).
// BACKEND: подставлять результаты по запросу.

export type SearchItem = { img: string; brand: string; name: string };

export const SEARCH_ITEMS: SearchItem[] = [
  { img: 'hourglass-palette', brand: 'HOURGLASS', name: 'Палетка для обличчя з ефектом сяйва' },
  { img: 'hourglass-brush', brand: 'HOURGLASS', name: "Двосторонній пензлик для пудри та рум'ян" },
  { img: 'medicube-cream', brand: 'MEDICUBE', name: 'Капсульний крем для обличчя з глутатіоном' },
  { img: 'kevinmurphy-blowdry', brand: 'KEVIN.MURPHY', name: 'Бальзам з термозахистом для волосся' },
  { img: 'medicube-booster', brand: 'MEDICUBE', name: 'Косметологічний пристрій для догляду за шкірою' },
  { img: 'hourglass-palette', brand: 'HOURGLASS', name: 'Пудра-бронзер для обличчя' },
  { img: 'hourglass-brush', brand: 'HOURGLASS', name: 'Пензлик для хайлайтера' },
  { img: 'medicube-cream', brand: 'MEDICUBE', name: 'Зволожувальний крем для сяйва шкіри' },
  { img: 'kevinmurphy-blowdry', brand: 'KEVIN.MURPHY', name: 'Кондиціонер для живлення волосся' },
  { img: 'medicube-booster', brand: 'MEDICUBE', name: 'Мікрострумовий масажер для обличчя' },
  { img: 'hourglass-palette', brand: 'HOURGLASS', name: 'Фіксувальна пудра для обличчя' },
  { img: 'hourglass-brush', brand: 'HOURGLASS', name: 'Пензлик для тональної основи' },
  { img: 'medicube-cream', brand: 'MEDICUBE', name: 'Нічний крем для відновлення шкіри' },
  { img: 'kevinmurphy-blowdry', brand: 'KEVIN.MURPHY', name: 'Незмивний догляд для відновлення волосся' },
];
