import Link from 'next/link';
import { GooFill } from '@/components/ui/GooFill';
import { Status } from '@/components/ui/Status';
import type { Order } from '@/data/orders';
import { formatPrice } from '@/lib/formatPrice';

/** Строка заказа: до 1200px — карточка (№ + статус / дата + сумма / кнопка), шире — строка таблицы */
export function OrderRow({ order }: { order: Order }) {
  return (
    <li className="order-row">
      <span className="order-row__num">№{order.id}</span>
      <span className="order-row__date">
        <span className="sr-only">Дата: </span>
        {order.date}
      </span>
      <span className="order-row__status">
        <Status type={order.status} />
      </span>
      <span className="order-row__sum">
        <span className="sr-only">Сума: </span>
        {formatPrice(order.sum)}
      </span>
      <Link
        href={`/orders/${order.id}`}
        className="button-line button-goo order-row__btn"
        aria-label={`Переглянути замовлення №${order.id}`}
      >
        <GooFill />
        Переглянути
      </Link>
    </li>
  );
}
