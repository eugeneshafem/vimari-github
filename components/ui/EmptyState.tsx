import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import type { IconName } from '@/components/icons/icon-data';

type EmptyStateProps = {
  icon: IconName;
  title: string;
  children: React.ReactNode;
};

/** Пустое состояние (нет заказов, пустой список бажань): иконка в круге, заголовок, текст, «Перейти до каталогу» */
export function EmptyState({ icon, title, children }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <Icon name={icon} className="h-[64px] w-[64px]" />
      </span>
      <h2 className="text-18 font-semibold text-plum lg:text-22">{title}</h2>
      <p className="text-14 lg:text-15">{children}</p>
      {/* ЗАГЛУШКА: каталога в проекте нет — ведёт на главную (/) */}
      <Link
        href="/"
        className="button-cta h-[48px] w-full px-[36px] text-15 font-semibold lg:h-[52px] lg:w-auto lg:text-16"
      >
        Перейти до каталогу
      </Link>
    </div>
  );
}
