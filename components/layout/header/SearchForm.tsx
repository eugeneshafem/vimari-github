import { Icon } from '@/components/icons/Icon';
import { SearchResults } from '@/components/ui/SearchResults';
import { SEARCH_ITEMS } from '@/data/search';
import { cn } from '@/lib/cn';

/**
 * Поиск в шапке. ПК — поле без рамки, при фокусе расширяется; мобильный — поле с рамкой,
 * результаты раскрываются внутри карточки шапки. Поведение — lib/site/search.ts.
 */
export function SearchForm({ variant }: { variant: 'pc' | 'mob' }) {
  return (
    <form
      className={cn('search w-full', variant === 'pc' ? 'search--pc' : 'search--mob')}
      role="search"
      action="#"
      data-search=""
    >
      <div className="relative flex items-center">
        <Icon name="search" className="search__icon pointer-events-none absolute h-[20px] w-[20px] text-black" />
        <input
          type="search"
          name="q"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="search"
          placeholder="Я шукаю..."
          aria-label="Пошук товарів"
          className="search__input"
          data-search-input=""
        />
        <button type="button" className="search__clear" aria-label="Очистити пошук" data-search-clear="">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        {variant === 'pc' ? (
          <button type="submit" className="search__submit hidden" data-search-submit="">
            Пошук
          </button>
        ) : (
          <button type="submit" className="sr-only">
            Пошук
          </button>
        )}
      </div>
      <div className="search__drop" aria-live="polite">
        <p className="search__label">Товари</p>
        <SearchResults items={SEARCH_ITEMS} />
        <p className="search__empty" hidden>
          Нічого не знайдено
        </p>
        <div className="search__foot">
          {/* ЗАГЛУШКА: страница результатов поиска */}
          <a href="#" className="link-all search__all">
            Дивитись усі (24)
          </a>
        </div>
      </div>
    </form>
  );
}
