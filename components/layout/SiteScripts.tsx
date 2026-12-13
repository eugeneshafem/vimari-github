'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { initSite } from '@/lib/site';

/**
 * Поведение сайта: шапка, поиск, меню, слайдеры, формы, уведомления (модули в lib/site/).
 * Разметка остаётся серверной; этот компонент только подключает обработчики после загрузки
 * и переподключает их при переходе на другую страницу (старые снимаются через AbortController).
 */
export function SiteScripts() {
  const pathname = usePathname();
  useEffect(() => {
    const ac = new AbortController();
    const cleanups = initSite(ac.signal);
    return () => {
      ac.abort();
      cleanups.forEach((c) => c());
    };
  }, [pathname]);
  return null;
}
