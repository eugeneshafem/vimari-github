import type { Metadata } from 'next';
import { AccountLayout } from '@/components/account/AccountLayout';
import { ProductCard } from '@/components/cards/ProductCard';
import { WISHLIST } from '@/data/products';

// «Список бажань» с товарами — карточка товара из CALÉ. Пустой список — /wishlist-empty (макет 822:842)
export const metadata: Metadata = { title: 'Список бажань', description: 'Список бажань CALÉ: збережені товари.' };

export default function WishlistPage() {
  return (
    <AccountLayout active="wishlist">
      <h2 className="acc-title">
        Список бажань <span className="font-normal text-black/50">({WISHLIST.length})</span>
      </h2>
      <ul className="grid gap-sm sm:grid-cols-2 lg:grid-cols-1 lg:gap-md midlg:grid-cols-2 xxl:grid-cols-3">
        {WISHLIST.map((p) => (
          <li key={p.id} className="flex [&>*]:w-full">
            <ProductCard product={p} wished />
          </li>
        ))}
      </ul>
    </AccountLayout>
  );
}
