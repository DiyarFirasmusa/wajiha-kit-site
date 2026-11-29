import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

export type KindId = 'website' | 'dashboard' | 'fullstack';

const chip = 'rounded-sm border border-border bg-surface px-2 py-1';

/** A tiny picture for each thing you get in "What can you build?". A drawing: the card's words carry the meaning. */
export function GetMini({ kind, n }: { kind: KindId; n: number }) {
  const { t } = useTranslation();
  const key = `${kind}-${String(n)}`;
  return (
    <span
      className="bg-surface-sunken mt-3 flex min-h-20 items-center justify-center rounded-sm p-3 text-xs"
      aria-hidden="true"
    >
      {key === 'website-0' && (
        <span className="border-border bg-surface flex h-16 w-10 flex-col gap-1 rounded-sm border p-1">
          <i className="bg-faint/40 h-1 rounded-xs" />
          <i className="bg-accent-soft h-4 rounded-xs" />
          <i className="bg-faint/40 h-1 rounded-xs" />
          <i className="bg-faint/40 h-1 w-2/3 rounded-xs" />
          <b className="bg-surface-sunken mt-auto block h-1 overflow-hidden rounded-xs">
            <i className="home-fill bg-accent block h-full" />
          </b>
        </span>
      )}
      {key === 'website-1' && (
        <span className="flex flex-col gap-0.5 text-start">
          <small className="text-faint font-mono" dir="ltr">
            my-shop.com › soap
          </small>
          <b className="text-accent">{t('home.miniSerpTitle')}</b>
          <span className="text-muted">{t('home.miniSerpText')}</span>
        </span>
      )}
      {key === 'website-2' && (
        <span className={cx(chip, 'flex items-center gap-2')}>
          <i className="home-soap-1 size-8 rounded-xs" />
          <span className="flex flex-col">
            <b className="text-text">{t('home.shopName')}</b>
            <small className="text-faint font-mono" dir="ltr">
              my-shop.com
            </small>
          </span>
        </span>
      )}
      {key === 'website-3' && (
        <span className="flex items-center gap-2 font-mono">
          <span className={cx(chip, 'border-accent text-text')}>ع</span>
          <span className={cx(chip, 'text-muted')}>EN</span>
          <i className="text-accent not-italic">⇄</i>
        </span>
      )}
      {key === 'dashboard-0' && (
        <span className="flex w-full max-w-40 flex-col gap-1">
          <span className={cx(chip, 'text-faint')}>⌕</span>
          <i className="bg-faint/30 h-1.5 rounded-xs" />
          <i className="bg-faint/30 h-1.5 rounded-xs" />
          <i className="bg-accent h-1.5 rounded-xs" />
          <i className="bg-faint/30 h-1.5 rounded-xs" />
        </span>
      )}
      {key === 'dashboard-1' && (
        <span className="flex w-full max-w-40 flex-col gap-1">
          <span className="border-danger h-6 rounded-sm border" />
          <small className="text-danger">{t('home.miniRequired')}</small>
        </span>
      )}
      {key === 'dashboard-2' && (
        <span className="flex flex-col gap-1">
          <span className={cx(chip, 'text-accent')}>{t('home.miniManager')} ✓</span>
          <span className={cx(chip, 'text-muted')}>{t('home.miniStaff')} ⚿</span>
        </span>
      )}
      {key === 'dashboard-3' && (
        <span className="flex h-12 items-end gap-1">
          <b className="text-text me-2 self-center text-base" dir="ltr">
            128
          </b>
          {['h-2/5', 'h-2/3', 'h-1/2', 'h-5/6', 'h-full'].map((height) => (
            <i key={height} className={cx('home-grow block w-2 rounded-t-xs bg-accent', height)} />
          ))}
        </span>
      )}
      {key === 'fullstack-0' && (
        <span className="text-muted flex items-center gap-2">
          <i className="border-border bg-surface h-10 w-8 rounded-xs border" />
          <span>+</span>
          <i className="border-border bg-accent-soft h-10 w-12 rounded-xs border" />
        </span>
      )}
      {key === 'fullstack-1' && (
        <span className="flex flex-col font-mono" dir="ltr">
          <b className="text-text">my-shop/</b>
          <span className="text-muted">site/ · admin/</span>
        </span>
      )}
      {key === 'fullstack-2' && (
        <span className="flex items-center gap-2">
          <span className={chip}>{t('home.shopLavender')}</span>
          <i className="text-accent not-italic">⇄</i>
          <span className={chip}>{t('home.shopLavender')}</span>
        </span>
      )}
      {key === 'fullstack-3' && (
        <span className="flex flex-col gap-1">
          <span className={cx(chip, 'text-accent')}>◔ {t('home.miniFast')}</span>
          <span className={cx(chip, 'text-muted')}>⚿ {t('home.miniPrivate')}</span>
        </span>
      )}
    </span>
  );
}
