import type { Metadata } from 'next';
import { AccountLayout } from '@/components/account/AccountLayout';
import { SubCard } from '@/components/account/SubCard';
import { Icon } from '@/components/icons/Icon';
import { SearchResults } from '@/components/ui/SearchResults';
import { SUB_SEARCH, SUBSCRIPTIONS } from '@/data/subscriptions';

// «Мої підписки» (макет 815:5083 / моб. 815:5780). Список при вводе — как поиск в шапке (815:12322 / 815:12709).
// «Оформити підписку -10%» → зелёное уведомление UI-кита (815:6077). Поведение — lib/site/search.ts
export const metadata: Metadata = { title: 'Мої підписки' };

export default function SubscriptionsPage() {
  return (
    <AccountLayout active="subscriptions">
      <h2 className="acc-title">Мої підписки</h2>
      <div className="flex flex-col gap-midsm lg:gap-sm">
        <p className="text-14 lg:text-15">
          Безкоштовно та без автосписань: оформлюйте замовлення самостійно, коли засіб закінчується, і отримуйте знижку
          10%.
        </p>
        <p className="text-12 font-light lg:text-13">
          Підписка діє 6 місяців від останньої покупки. Знижка не сумується з акційними цінами.
        </p>
        <form className="search sub-search flex flex-col gap-midsm midlg:flex-row" action="#" data-sub-search="">
          <div className="relative flex-1">
            <label className="search__input-wrap">
              <Icon name="search" className="h-[20px] w-[20px] shrink-0 text-black" />
              <span className="sr-only">Назва товару</span>
              <input type="search" name="product" placeholder="Назва товару" autoComplete="off" />
            </label>
            <div className="search__drop" aria-live="polite">
              <SearchResults items={SUB_SEARCH} subName />
              <p className="search__empty" hidden>
                Нічого не знайдено
              </p>
            </div>
          </div>
          <button type="submit" className="button-cta h-[48px] px-lg text-15 font-semibold lg:h-[52px] lg:text-16">
            Оформити підписку -10%
          </button>
        </form>
      </div>
      <ul className="flex flex-col gap-sm">
        {SUBSCRIPTIONS.map((sub) => (
          <SubCard key={sub.name} sub={sub} />
        ))}
      </ul>
    </AccountLayout>
  );
}
