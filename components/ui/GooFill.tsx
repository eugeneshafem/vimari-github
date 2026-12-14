// «Жидкая» заливка кнопки при наведении (образец — видео заказчика 14.12): пятна цвета всплывают одно за другим,
// сливаются (SVG-фильтр #goo) и заливают кнопку; при отведении уходят в обратном порядке — сначала появляются «дыры».
// Использование: класс .button-goo у кнопки + <GooFill /> внутри неё; <GooFilter /> подключён один раз в app/layout.tsx.
// Стили и тайминги — app/globals.css, блок «Жидкая заливка».

import type { CSSProperties } from 'react';

// x, y — центр пятна, w, h — размер (в % от слоя заливки); inn / out — задержка появления / ухода, dur — длительность роста, с.
// Уход — 0.8 от dur. Последнее пятно растёт дольше всех и плавно тормозит: конец заливки мягкий, без рывка.
// Последнее большое пятно закрывает кнопку целиком: появляется последним, уходит первым.
const BLOBS = [
  { x: 50, y: 78, w: 24, h: 42, inn: 0, out: 0.3, dur: 0.6 },
  { x: 80, y: 62, w: 14, h: 30, inn: 0.03, out: 0.27, dur: 0.6 },
  { x: 36, y: 30, w: 13, h: 24, inn: 0.07, out: 0.24, dur: 0.6 },
  { x: 63, y: 26, w: 12, h: 22, inn: 0.1, out: 0.2, dur: 0.6 },
  { x: 30, y: 70, w: 32, h: 62, inn: 0.12, out: 0.14, dur: 0.7 },
  { x: 70, y: 44, w: 42, h: 82, inn: 0.15, out: 0.07, dur: 0.75 },
  { x: 50, y: 50, w: 105, h: 120, inn: 0.2, out: 0, dur: 0.85 },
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
              '--dur': `${b.dur}s`,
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
