import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AccountLayout } from '@/components/account/AccountLayout';
import { Status } from '@/components/ui/Status';
import { ORDER_DETAILS, ORDERS } from '@/data/orders';
import { formatPrice } from '@/lib/formatPrice';

// Заказ (макет 815:6138 / моб. 815:6913). Страницы собираются заранее для каждого заказа из data/orders.ts
export const dynamicParams = false;

export function generateStaticParams() {
  return ORDERS.map((o) => ({ id: o.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Замовлення №${id}` };
}

const STATUS_TEXT = { processing: 'в обробці', done: 'виконано', cancelled: 'скасовано' } as const;

export default async function OrderPage({ params }: Props) {
  const { id } = await params;
  const order = ORDERS.find((o) => o.id === id);
  if (!order) notFound();
  const { items, discount, delivery, payment } = ORDER_DETAILS;
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const total = subtotal - discount;

  return (
    <AccountLayout
      active="orders"
      crumbs={[
        { label: 'Мій обліковий запис', href: '/' },
        { label: 'Замовлення', href: '/' },
        { label: `№${order.id}` },
      ]}
    >
      <div className="flex items-center justify-between gap-sm">
        <Link href="/" className="group inline-flex items-center gap-xs text-14 font-semibold text-plum">
          <span aria-hidden="true" className="text-15 font-normal lg:text-16">
            ←
          </span>
          <span className="underline underline-offset-4 transition-colors group-hover:text-berry">Усі замовлення</span>
        </Link>
        <span className="max-lg:hidden">
          <Status type={order.status} />
        </span>
      </div>
      <div className="flex flex-col gap-sm rounded-20 bg-white px-sm py-midmd lg:gap-[28px] lg:rounded-none lg:bg-transparent lg:p-0">
        <div className="flex items-center justify-between gap-sm lg:hidden">
          <h2 className="text-18 font-semibold text-plum">№{order.id}</h2>
          <Status type={order.status} />
        </div>
        <p className="text-14 lg:hidden">Оформлено {order.date}</p>
        <p className="text-15 max-lg:hidden">
          Замовлення <b className="font-semibold text-plum">№{order.id}</b> було оформлено{' '}
          <b className="font-semibold">{order.date}</b> і&nbsp;на&nbsp;даний момент{' '}
          <b className="font-semibold">{STATUS_TEXT[order.status]}.</b>
        </p>
        <h2 className="text-18 font-semibold text-plum lg:text-26">Подробиці замовлення</h2>
        <div>
          {items.map((it) => (
            <div
              key={it.name}
              className="flex items-start gap-midsm border-b border-line pb-sm lg:items-center lg:gap-sm lg:py-[18px]"
            >
              <span className="flex h-[72px] w-[64px] shrink-0 items-center justify-center overflow-hidden rounded-12 bg-white">
                <Image
                  src={`/images/products/${it.img}.webp`}
                  width="580"
                  height="540"
                  alt={`${it.brand} ${it.name}`}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-xxs lg:flex-row lg:items-center lg:justify-between lg:gap-sm">
                <div className="flex flex-col gap-xxs">
                  <p className="text-10 font-semibold uppercase lg:text-11">{it.brand}</p>
                  <p className="text-14 font-semibold text-plum lg:text-15">
                    {it.name} × {it.qty}
                  </p>
                </div>
                <p className="whitespace-nowrap text-14 font-semibold lg:text-15">
                  {formatPrice(it.price * it.qty, 2)}
                </p>
              </div>
            </div>
          ))}
          <dl className="flex flex-col gap-midsm border-b border-line py-sm text-14 lg:pb-sm lg:pt-midmd">
            <div className="flex justify-between gap-sm">
              <dt>Проміжний підсумок</dt>
              <dd className="text-right font-semibold">{formatPrice(subtotal, 2)}</dd>
            </div>
            <div className="flex justify-between gap-sm">
              <dt>Знижка</dt>
              <dd className="text-right font-semibold">{formatPrice(discount)}</dd>
            </div>
            <div className="flex justify-between gap-sm">
              <dt>Доставка</dt>
              <dd className="text-right max-lg:max-w-[170px]">{delivery}</dd>
            </div>
            <div className="flex justify-between gap-sm">
              <dt>Спосіб оплати</dt>
              <dd className="text-right max-lg:max-w-[170px]">{payment}</dd>
            </div>
          </dl>
          <div className="flex items-center justify-between pt-sm">
            <span className="text-16 font-semibold">Загалом</span>
            <span className="text-20 font-semibold lg:text-24">{formatPrice(total, 2)}</span>
          </div>
        </div>
        {/* ЗАГЛУШКА: корзины в проекте нет. BACKEND: «Повторити замовлення» — положить те же товары в корзину и перейти в неё */}
        <a
          href="#"
          className="button-cta h-[48px] w-full px-xl text-16 font-semibold lg:h-[52px] lg:w-auto lg:self-start"
        >
          Повторити замовлення
        </a>
      </div>
    </AccountLayout>
  );
}
