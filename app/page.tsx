import type { Metadata } from 'next';
import { AccountLayout } from '@/components/account/AccountLayout';
import { OrderRow } from '@/components/account/OrderRow';
import { Pagination } from '@/components/ui/Pagination';
import { ORDERS } from '@/data/orders';

// Главная проекта (/) — «Мої замовлення»: сюда пользователь попадает сразу (макет 815:4589 / моб. 815:5454)
export const metadata: Metadata = {
  title: 'Мої замовлення',
  description: 'Мої замовлення в CALÉ: статуси, суми та подробиці кожного замовлення.',
};

export default function OrdersPage() {
  return (
    <AccountLayout active="orders">
      <h2 className="acc-title">Замовлення</h2>
      <div>
        <div className="orders-head" aria-hidden="true">
          <span>Замовлення</span>
          <span>Дата</span>
          <span>Статус</span>
          <span>Сума</span>
        </div>
        <ul className="flex flex-col gap-sm midlg:gap-0">
          {ORDERS.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </ul>
      </div>
      <div className="mt-xs lg:mt-0">
        <Pagination current={1} total={3} />
      </div>
    </AccountLayout>
  );
}
