import { cn } from '@/lib/cn';

// ЗАКАЗЧИК 10.12: в обработке — кремовый, выполнен — зелёный (Success из UI-кита), отменён — розовый.
// Подписки: активна — сливовый, скасовано — серый.
const STATUS = {
  processing: { cls: 'status--processing', label: 'В обробці' },
  done: { cls: 'status--done', label: 'Виконано' },
  cancelled: { cls: 'status--cancelled', label: 'Скасовано' },
  active: { cls: 'status--active', label: 'Активна -10%' },
  off: { cls: 'status--off', label: 'Підписку скасовано' },
} as const;

export type StatusType = keyof typeof STATUS;

/** Плашка статуса заказа или подписки. sub — для подписок: JS (lib/site/search.ts) меняет её при отмене */
export function Status({ type, sub = false }: { type: StatusType; sub?: boolean }) {
  return (
    <span className={cn('status', STATUS[type].cls)} data-sub-status={sub ? '' : undefined}>
      {STATUS[type].label}
    </span>
  );
}
