import Image from 'next/image';
import { GooFill } from '@/components/ui/GooFill';
import { Status } from '@/components/ui/Status';
import { TEXT } from '@/config/texts';
import type { Subscription } from '@/data/subscriptions';
import { cn } from '@/lib/cn';

/** Карточка подписки: фото, название, статус, срок; кнопка отменяет / оформляет снова (lib/site/search.ts) */
export function SubCard({ sub }: { sub: Subscription }) {
  return (
    <li className={cn('sub-card', !sub.active && 'is-cancelled')} data-sub-card="">
      <div className="flex flex-1 items-center gap-[14px] lg:gap-md">
        <span className="sub-card__thumb">
          <Image
            src={`/images/products/${sub.img}.webp`}
            width="580"
            height="540"
            alt={`${sub.brand} ${sub.name}`}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </span>
        <div className="flex min-w-0 flex-col items-start gap-xs lg:gap-[10px]">
          <h3 className="text-15 font-semibold text-plum lg:text-18" data-sub-title="">
            {sub.name}
          </h3>
          <Status type={sub.active ? 'active' : 'off'} sub />
          <p className="text-13 lg:text-14">Діє до {sub.until}</p>
        </div>
      </div>
      <button
        type="button"
        className="button-line button-goo w-full lg:h-[44px] lg:rounded-22 midlg:w-auto"
        data-sub-toggle=""
      >
        <GooFill />
        <span data-sub-label="">{sub.active ? TEXT.subCancel : TEXT.subRenew}</span>
      </button>
    </li>
  );
}
