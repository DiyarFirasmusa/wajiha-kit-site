import { Link } from '@tanstack/react-router';
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { useTranslation } from 'react-i18next';
import {
  buildSearchIndex,
  searchGuide,
  type SearchTarget,
} from '@/shared/components/guide-search-index';
import { SearchIcon } from '@/shared/components/icons';
import type { Locale } from '@/shared/lib/i18n/languages';

const resultClass =
  'flex min-h-11 items-center justify-between gap-3 rounded-md px-3 text-sm text-text hover:bg-console-bar focus-visible:bg-console-bar';

const noSubscription = () => () => undefined;
/** The hint names the key this computer has; the server and the first render say Ctrl. */
function useIsApple(): boolean {
  return useSyncExternalStore(
    noSubscription,
    () => /mac|iphone|ipad/i.test(navigator.userAgent),
    () => false,
  );
}

function ResultLink({
  target,
  locale,
  onGo,
  onKeyDown,
}: {
  target: SearchTarget;
  locale: Locale;
  onGo: () => void;
  onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void;
}) {
  const { t } = useTranslation();
  const kind = {
    page: t('nav.searchPage'),
    skill: t('nav.searchSkill'),
    agent: t('nav.searchAgent'),
  }[target.kind];
  const body = (
    <>
      <span className="truncate">{target.label}</span>
      <span className="text-faint shrink-0 font-mono text-xs">{kind}</span>
    </>
  );
  if (target.kind === 'skill') {
    return (
      <Link
        to="/$locale/skills/$skill"
        params={{ locale, skill: target.id }}
        className={resultClass}
        onClick={onGo}
        onKeyDown={onKeyDown}
      >
        {body}
      </Link>
    );
  }
  if (target.kind === 'agent') {
    return (
      <Link
        to="/$locale/agents/$agent"
        params={{ locale, agent: target.id }}
        className={resultClass}
        onClick={onGo}
        onKeyDown={onKeyDown}
      >
        {body}
      </Link>
    );
  }
  return (
    <Link
      to={target.to}
      params={{ locale }}
      className={resultClass}
      onClick={onGo}
      onKeyDown={onKeyDown}
    >
      {body}
    </Link>
  );
}

/**
 * The search over the guide in the header of a guide page: the page names, the skills and the specialists.
 * Results are links (real pages, preloaded on intent). Enter opens the first one, the arrow keys move through
 * them, Escape clears, and Ctrl+K (Cmd+K on a Mac) puts the cursor in the box from anywhere on the page.
 */
export function GuideSearch({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  const index = useMemo(() => buildSearchIndex((key) => t(key)), [t]);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const isApple = useIsApple();
  const results = searchGuide(index, query);
  const hasQuery = query.trim() !== '';

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === 'k' &&
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.shiftKey &&
        inputRef.current !== null &&
        inputRef.current.getClientRects().length > 0
      ) {
        event.preventDefault();
        inputRef.current.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const links = () => [...(listRef.current?.querySelectorAll('a') ?? [])];
  const clear = () => {
    setQuery('');
    setIsOpen(false);
  };

  /** Escape clears; the arrow keys move between the box and the results (one list, no wrap). */
  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      clear();
      inputRef.current?.focus();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    const all = links();
    if (all.length === 0) {
      return;
    }
    event.preventDefault();
    const at = all.findIndex((link) => link === document.activeElement);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = at === -1 ? (step === 1 ? 0 : all.length - 1) : at + step;
    if (next < 0) {
      inputRef.current?.focus();
    } else {
      all[Math.min(next, all.length - 1)]?.focus();
    }
  };

  return (
    <search
      className="relative hidden w-full max-w-md lg:block"
      onFocus={() => setIsOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <label>
        <span className="sr-only">{t('nav.searchLabel')}</span>
        <SearchIcon className="text-faint pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          placeholder={t('nav.searchHint')}
          autoComplete="off"
          aria-controls={listId}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && hasQuery) {
              event.preventDefault();
              links()[0]?.click();
              return;
            }
            handleKeyDown(event);
          }}
          className="border-line bg-text/4 text-text placeholder:text-faint focus:border-accent min-h-11 w-full rounded-md border ps-10 pe-16 text-sm"
        />
      </label>
      <kbd
        aria-hidden="true"
        className="border-line-strong text-faint pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 rounded-sm border px-1.5 font-mono text-xs"
      >
        {isApple ? t('nav.searchKeysApple') : t('nav.searchKeys')}
      </kbd>
      <output className="sr-only">
        {hasQuery
          ? results.length > 0
            ? t('nav.searchFound', { number: results.length })
            : t('nav.searchEmpty')
          : ''}
      </output>
      <div
        className="border-line bg-console shadow-float absolute inset-x-0 top-full mt-2 rounded-lg border p-1"
        hidden={!isOpen || !hasQuery}
      >
        {results.length === 0 ? (
          <p className="text-muted px-3 py-2 text-sm">{t('nav.searchEmpty')}</p>
        ) : null}
        <ul ref={listRef} id={listId} className="max-h-96 overflow-y-auto">
          {results.map((target) => (
            <li key={`${target.kind}:${target.id}`}>
              <ResultLink target={target} locale={locale} onGo={clear} onKeyDown={handleKeyDown} />
            </li>
          ))}
        </ul>
      </div>
    </search>
  );
}
