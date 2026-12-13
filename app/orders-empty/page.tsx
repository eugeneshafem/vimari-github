import type { Metadata } from 'next';
import { AccountLayout } from '@/components/account/AccountLayout';
import { EmptyState } from '@/components/ui/EmptyState';

// «Мої замовлення», когда заказов нет (макет 822:2 / моб. 822:506)
export const metadata: Metadata = { title: 'Мої замовлення' };

export default function OrdersEmptyPage() {
  return (
    <AccountLayout active="orders">
      <h2 className="acc-title">Замовлення</h2>
      <EmptyState icon="acc-orders" title="Замовлень поки немає">
        Тут зʼявляться всі ваші замовлення та їхні статуси.
      </EmptyState>
    </AccountLayout>
  );
}
