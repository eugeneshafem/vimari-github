import { Icon } from '@/components/icons/Icon';
import { PageHead, type Crumb } from '@/components/ui/PageHead';
import { ACC_NAV, type AccSection } from '@/data/account';
import { AccountLinks } from './AccountLinks';

type AccountLayoutProps = {
  active: AccSection;
  /** крошки после «Головна»; по умолчанию — «Мій обліковий запис» */
  crumbs?: Crumb[];
  children: React.ReactNode;
};

/**
 * Каркас страниц кабинета (макет 815:4589 и др.).
 * ПК: слева меню 320, справа белая карточка раздела. Мобильный: вместо меню — выпадающий список разделов.
 */
export function AccountLayout({ active, crumbs = [{ label: 'Мій обліковий запис' }], children }: AccountLayoutProps) {
  const current = ACC_NAV.find((i) => i.id === active)!;
  return (
    <div className="container">
      <PageHead crumbs={crumbs} title="Мій обліковий запис" />
      <div className="acc">
        <nav className="acc-nav" aria-label="Розділи кабінету">
          <p className="acc-nav__title">Мій обліковий запис</p>
          <AccountLinks active={active} />
        </nav>
        {/* закрывается кликом мимо и Escape — lib/site/menu.ts (initDropdowns) */}
        <details className="acc-select" data-dropdown="">
          <summary>
            <span className="flex items-center gap-[10px]">
              <Icon name={current.icon} className="h-[24px] w-[24px] text-plum" />
              {current.label}
            </span>
            <svg className="chevron" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3.5 5.25L7 8.75l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="sr-only">Розділи кабінету</span>
          </summary>
          <nav className="acc-select__menu" aria-label="Розділи кабінету (список)">
            <AccountLinks active={active} />
          </nav>
        </details>
        <div className="acc-main">{children}</div>
      </div>
    </div>
  );
}
