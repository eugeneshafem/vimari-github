import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { ACC_NAV, type AccSection } from '@/data/account';
import { cn } from '@/lib/cn';

/** Ссылки разделов кабинета + «Вийти» — общие для меню на ПК и выпадающего списка на мобильном */
export function AccountLinks({ active }: { active: AccSection }) {
  return (
    <>
      {ACC_NAV.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={cn('acc-link', item.id === active && 'is-active')}
          aria-current={item.id === active ? 'page' : undefined}
        >
          <Icon name={item.icon} className="h-[32px] w-[32px]" />
          {item.label}
          {item.badge && <span className="badge-sale">{item.badge}</span>}
        </Link>
      ))}
      {/* ЗАГЛУШКА: выход ведёт на главную. BACKEND: завершить сессию */}
      <Link href="/" className="acc-link acc-link--logout">
        <Icon name="acc-logout" className="h-[32px] w-[32px]" />
        Вийти
      </Link>
    </>
  );
}
