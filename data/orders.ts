// ЗАГЛУШКА: заказы пользователя. BACKEND: список заказов из API, постранично.
export type OrderStatus = 'processing' | 'done' | 'cancelled';

export type Order = { id: string; date: string; status: OrderStatus; sum: number };

export const ORDERS: Order[] = [
  { id: '5202', date: '05.12.2026', status: 'processing', sum: 2480 },
  { id: '5193', date: '28.11.2026', status: 'done', sum: 1350 },
  { id: '5138', date: '14.11.2026', status: 'done', sum: 3920 },
  { id: '5137', date: '14.11.2026', status: 'cancelled', sum: 890 },
  { id: '5122', date: '02.11.2026', status: 'done', sum: 1640 },
  { id: '5046', date: '18.10.2026', status: 'done', sum: 4210 },
  { id: '5041', date: '15.10.2026', status: 'done', sum: 760 },
  { id: '5040', date: '15.10.2026', status: 'done', sum: 2300 },
  { id: '4459', date: '03.08.2026', status: 'done', sum: 1180 },
  { id: '4381', date: '21.07.2026', status: 'done', sum: 3050 },
];

// ЗАГЛУШКА: состав и оплата — одинаковые у всех заказов (как в CALÉ). BACKEND: подробности заказа по id
export const ORDER_DETAILS = {
  items: [
    {
      img: 'medicube-cream',
      brand: 'MEDICUBE',
      name: 'Капсульний крем-сяйво з глутатіоном',
      qty: 1,
      price: 1011.5,
    },
  ],
  discount: 0,
  delivery: 'Самовивіз у Києві (безкоштовно)',
  payment: 'Передплата на рахунок',
};
