import type { Metadata } from 'next';
import { AccountLayout } from '@/components/account/AccountLayout';
import { Icon } from '@/components/icons/Icon';
import { EmptyState } from '@/components/ui/EmptyState';

// «Список бажань», когда он пуст (макет 822:842)
export const metadata: Metadata = { title: 'Список бажань' };

export default function WishlistEmptyPage() {
  return (
    <AccountLayout active="wishlist">
      <h2 className="acc-title">Список бажань</h2>
      <EmptyState icon="acc-wishlist" title="Список бажань порожній">
        Натисніть{' '}
        <Icon
          name="heart"
          className="mx-[2px] inline-block h-[14px] w-[16px] align-[-2px] text-plum lg:h-[15px] lg:w-[17px]"
        />
        <span className="sr-only">сердечко</span> на картці товару, щоб зберегти його тут.
      </EmptyState>
    </AccountLayout>
  );
}
