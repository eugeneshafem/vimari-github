import Image from 'next/image';
import type { SearchItem } from '@/data/search';

type SearchResultsProps = {
  items: SearchItem[];
  /** data-sub-name у названия — для поиска в «Мої підписки»: JS берёт из него выбранный товар */
  subName?: boolean;
};

/** Строки выпадающего списка поиска: фото, бренд, название (шапка и «Мої підписки») */
export function SearchResults({ items, subName = false }: SearchResultsProps) {
  return (
    <ul className="search__list">
      {items.map((it, i) => (
        <li key={`${it.name}-${i}`}>
          {/* ЗАГЛУШКА: ссылка на товар */}
          <a href="#" className="search__item">
            <span className="search__thumb">
              <Image src={`/images/products/${it.img}.webp`} width="580" height="540" alt="" loading="lazy" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="search__brand">{it.brand}</span>
              <span className="search__name" data-sub-name={subName ? '' : undefined}>
                {it.name}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
