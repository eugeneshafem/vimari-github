import Link from 'next/link';
import { Fragment } from 'react';

export type Crumb = { label: string; href?: string };

/** Шапка внутренней страницы: хлебные крошки (первая — «Головна» → /) и заголовок h1 */
export function PageHead({ crumbs, title }: { crumbs: Crumb[]; title: string }) {
  const all: Crumb[] = [{ label: 'Головна', href: '/' }, ...crumbs];
  return (
    <div className="page-head">
      <nav aria-label="Хлібні крихти">
        <ol className="breadcrumbs">
          {all.map((c, i) => (
            <Fragment key={c.label}>
              {i > 0 && <li aria-hidden="true">/</li>}
              <li>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
            </Fragment>
          ))}
        </ol>
      </nav>
      <div className="page-head__row">
        <h1 className="page-title">{title}</h1>
      </div>
    </div>
  );
}
