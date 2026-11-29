import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const NAV = ['home.shopNavShop', 'home.shopNavStory', 'home.shopNavContact'] as const;
const PRODUCTS = [
  { name: 'home.shopLavender', photo: 'home-soap-1' },
  { name: 'home.shopHoney', photo: 'home-soap-2' },
  { name: 'home.shopCharcoal', photo: 'home-soap-3' },
] as const;

/** A made-up soap shop, drawn in detail. In "Both" its first product is renamed from the dashboard. */
export function ShowpieceSite({ edited = false }: { edited?: boolean }) {
  const { t } = useTranslation();
  return (
    <div className="relative flex flex-col gap-3 p-3 text-xs">
      <div className="flex items-center gap-3">
        <span className="text-text inline-flex items-center gap-1.5 font-bold">
          <i className="bg-accent size-3 rounded-xs" />
          {t('home.shopName')}
        </span>
        <span className="text-muted ms-auto hidden gap-3 sm:flex">
          {NAV.map((key) => (
            <span key={key}>{t(key)}</span>
          ))}
        </span>
        <span className="text-muted relative ms-auto sm:ms-0" dir="ltr">
          <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              className="fill-none stroke-current"
              strokeWidth="2"
              d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6.2M9 20h.01M17 20h.01"
            />
          </svg>
          <b className="rounded-pill bg-accent text-bg absolute -end-2 -top-1 px-1">2</b>
        </span>
      </div>
      <div className="bg-surface grid grid-cols-5 items-center gap-3 rounded-sm p-3">
        <div className="col-span-3 flex flex-col gap-1.5">
          <span className="rounded-pill bg-accent-soft text-text w-fit px-2 py-0.5">
            {t('home.shopTag')}
          </span>
          <b className="text-text text-lg leading-tight">{t('home.shopHeadline')}</b>
          <span className="text-muted">{t('home.shopSub')}</span>
          <span className="mt-1 flex gap-2">
            <span className="bg-primary text-on-primary rounded-sm px-2.5 py-1 font-semibold">
              {t('home.shopNow')}
            </span>
            <span className="border-border text-text rounded-sm border px-2.5 py-1">
              {t('home.shopNavStory')}
            </span>
          </span>
        </div>
        <div className="relative col-span-2 h-20">
          <i className="home-soap-1 absolute inset-s-0 top-2 h-12 w-3/5 -rotate-6 rounded-sm" />
          <i className="home-soap-3 absolute inset-e-0 top-4 h-12 w-1/2 rotate-6 rounded-sm" />
          <i className="home-soap-2 absolute inset-s-1/4 bottom-0 h-10 w-1/2 rounded-sm" />
        </div>
      </div>
      <div className="home-stagger grid grid-cols-3 gap-2">
        {PRODUCTS.map(({ name, photo }, index) => (
          <span
            key={name}
            className="home-pop border-border bg-surface flex flex-col gap-1 rounded-sm border p-2"
          >
            <i className={cx(photo, 'block h-12 rounded-xs')} />
            <b className="text-text relative truncate">
              {edited && index === 0 ? (
                <>
                  <span className="home-swap-old">{t(name)}</span>
                  <span className="home-swap-new text-accent absolute inset-s-0">
                    {t('home.editNewName')}
                  </span>
                </>
              ) : (
                t(name)
              )}
            </b>
            <small className="text-amber" dir="ltr">
              ★★★★★
            </small>
            <span className="border-border text-faint w-fit rounded-xs border px-1.5">
              {t('home.shopAdd')}
            </span>
          </span>
        ))}
      </div>
      {!edited && (
        <span className="home-toast border-accent bg-surface text-text shadow-card absolute end-4 top-12 rounded-sm border px-2.5 py-1">
          ✓ {t('home.shopAdded')}
        </span>
      )}
    </div>
  );
}
