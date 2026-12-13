// Разделы личного кабинета: меню слева (ПК) и выпадающий список (мобильный). Ссылки — на страницы проекта.
import type { IconName } from '@/components/icons/icon-data';

export type AccSection = 'orders' | 'subscriptions' | 'profile' | 'wishlist';

export const ACC_NAV: { id: AccSection; href: string; icon: IconName; label: string; badge?: string }[] = [
  { id: 'orders', href: '/', icon: 'acc-orders', label: 'Замовлення' },
  { id: 'subscriptions', href: '/subscriptions', icon: 'acc-subscriptions', label: 'Мої підписки', badge: '-10%' },
  { id: 'profile', href: '/profile', icon: 'acc-profile', label: 'Особисті дані' },
  { id: 'wishlist', href: '/wishlist', icon: 'acc-wishlist', label: 'Список бажань' },
];
