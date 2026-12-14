// «Жидкая» заливка кнопки при наведении (образец — видео заказчика 14.12): пятна цвета всплывают одно за другим,
// сливаются (SVG-фильтр #goo) и заливают кнопку; при отведении уходят в обратном порядке — сначала появляются «дыры».
// Использование: класс .button-goo у кнопки + <GooFill /> внутри неё; <GooFilter /> подключён один раз в app/layout.tsx.
// Стили и тайминги — app/globals.css, блок «Жидкая заливка».

import type { CSSProperties } from 'react';

// x, y — центр пятна, w, h — размер (в % от слоя заливки); inn / out — задержка появления / ухода, с.
// Последнее большое пятно закрывает кнопку целиком: появляется последним, уходит первым.
const BLOBS = [
  { x: 50, y: 78, w: 24, h: 42, inn: 0.0, out: 0.39 },
  { x: 80, y: 62, w: 14, h: 30, inn: 0.04, out: 0.35 },
  { x: 36, y: 30, w: 13, h: 24, inn: 0.1, out: 0.31 },
  { x: 63, y: 26, w: 12, h: 22, inn: 0.13, out: 0.27 },
  { x: 30, y: 70, w: 32, h: 62, inn: 0.17, out: 0.21 },
  { x: 70, y: 44, w: 42, h: 82, inn: 0.22, out: 0.13 },
  { x: 50, y: 50, w: 115, h: 210, inn: 0.3, out: 0.0 },
];

export function GooFill() {
  return (
    <span className="goo" aria-hidden="true">
      {BLOBS.map((b, i) => (
        <span
          key={i}
          className="goo__blob"
          style={
            {
              '--x': `${b.x}%`,
              '--y': `${b.y}%`,
              '--w': `${b.w}%`,
              '--h': `${b.h}%`,
              '--in': `${b.inn}s`,
              '--out': `${b.out}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}

// Фильтр «слипания»: размываем пятна и обрезаем прозрачность по порогу — края снова чёткие, а соседние пятна сливаются.
export function GooFilter() {
  return (
    <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true" focusable="false">
      <filter id="goo">
        <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
      </filter>
    </svg>
  );
}
