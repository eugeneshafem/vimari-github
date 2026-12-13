import { useId } from 'react';
import { cn } from '@/lib/cn';
import { ICONS, type IconName } from './icon-data';

type IconProps = {
  name: IconName;
  /** Размер и цвет — утилитами: "w-[20px] h-[20px] text-plum" */
  className?: string;
};

/**
 * Иконка из набора CALÉ (components/icons/icon-data.ts) — inline SVG, цвет через currentColor.
 * Класс .icon (app/globals.css): inline-block, не сжимается во flex.
 */
export function Icon({ name, className }: IconProps) {
  // уникальный суффикс для id внутри SVG (clipPath, filter): одна иконка может стоять на странице несколько раз
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const icon = ICONS[name];
  return (
    <svg
      viewBox={icon.viewBox}
      {...icon.attrs}
      className={cn('icon', className)}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icon.body.replaceAll('__ID__', `_${uid}`) }}
    />
  );
}
