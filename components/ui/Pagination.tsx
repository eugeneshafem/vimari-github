/**
 * Пагинация: круги 40 / ПК 44, текущая — сливовая.
 * ЗАГЛУШКА: ссылки ?page=N ведут на ту же страницу. BACKEND: номер страницы и их число — из API.
 */
export function Pagination({ current, total }: { current: number; total: number }) {
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const prev = Math.max(1, current - 1);
  const next = Math.min(total, current + 1);
  return (
    <nav className="pagination" aria-label="Сторінки">
      <a
        href={`?page=${prev}`}
        className="page-btn"
        aria-label="Попередня сторінка"
        aria-disabled={current === 1 ? 'true' : undefined}
        tabIndex={current === 1 ? -1 : undefined}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M10 3L5 8l5 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
      {pages.map((p) => (
        <a key={p} href={`?page=${p}`} className="page-btn" aria-current={p === current ? 'page' : undefined}>
          {p}
        </a>
      ))}
      <a
        href={`?page=${next}`}
        className="page-btn"
        aria-label="Наступна сторінка"
        aria-disabled={current === total ? 'true' : undefined}
        tabIndex={current === total ? -1 : undefined}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </nav>
  );
}
