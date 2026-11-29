import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { WEEK_BARS } from '../home-data';

const SIDE = [
  'home.dashHome',
  'home.visualOrders',
  'home.visualCustomers',
  'home.visualProducts',
  'home.dashSettings',
] as const;
const KPIS = [
  { label: 'home.kpiOrdersToday', value: '128', trend: '+12%' },
  { label: 'home.kpiPreparing', value: '14', trend: '−3' },
  { label: 'home.kpiDelivered', value: '96%', trend: '+2%' },
  { label: 'home.kpiNewCustomers', value: '23', trend: '+5' },
] as const;
const ROWS = [
  {
    id: '#1042',
    who: 'home.personSara',
    what: 'home.items3',
    state: 'home.stateDelivered',
    done: true,
  },
  {
    id: '#1041',
    who: 'home.personAli',
    what: 'home.items1',
    state: 'home.statePreparing',
    done: false,
  },
  {
    id: '#1040',
    who: 'home.personNoor',
    what: 'home.items5',
    state: 'home.stateDelivered',
    done: true,
  },
] as const;

/** The shop's dashboard, drawn in detail; in "Both" its main side is the product editor that changes the site. */
export function ShowpieceDash({ editor = false }: { editor?: boolean }) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-4 gap-3 p-3 text-xs">
      <div className="border-border flex flex-col gap-1 border-e pe-2">
        <i className="bg-accent mb-2 size-3 rounded-xs" />
        {SIDE.map((key, index) => (
          <span
            key={key}
            className={cx(
              'flex items-center justify-between truncate rounded-xs px-1.5 py-1',
              (editor ? index === 3 : index === 0) ? 'bg-accent-soft text-text' : 'text-muted',
            )}
          >
            {t(key)}
            {index === 1 && (
              <b className="text-accent" dir="ltr">
                14
              </b>
            )}
          </span>
        ))}
      </div>
      {editor ? <Editor /> : <Overview />}
    </div>
  );
}

function Overview() {
  const { t } = useTranslation();
  return (
    <div className="col-span-3 flex min-w-0 flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <b className="text-text truncate text-sm">{t('home.dashHello')}</b>
        <span className="border-border text-faint ms-auto hidden truncate rounded-sm border px-2 py-0.5 sm:inline">
          ⌕ {t('home.dashSearch')}
        </span>
        <i className="rounded-pill bg-accent-soft size-5 shrink-0" />
      </div>
      <div className="home-stagger grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {KPIS.map(({ label, value, trend }) => (
          <span
            key={label}
            className="home-pop border-border bg-surface flex flex-col rounded-sm border p-1.5"
          >
            <small className="text-faint truncate">{t(label)}</small>
            <b className="text-text text-base leading-tight" dir="ltr">
              {value}
            </b>
            <em className="text-accent not-italic" dir="ltr">
              {trend}
            </em>
          </span>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-2">
        <div className="border-border bg-surface col-span-2 flex flex-col rounded-sm border p-2">
          <small className="text-faint mb-1 truncate">{t('home.dashChartTitle')}</small>
          <span className="home-stagger flex h-16 items-end gap-1">
            {WEEK_BARS.map((height) => (
              <i
                key={height}
                className={cx('home-grow block flex-1 rounded-t-xs bg-accent', height)}
              />
            ))}
          </span>
        </div>
        <div className="border-border bg-surface col-span-3 flex flex-col gap-1 rounded-sm border p-2">
          <small className="text-faint truncate">{t('home.dashLatest')}</small>
          {ROWS.map(({ id, who, state, done }) => (
            <span key={id} className="flex items-center gap-1.5">
              <code className="text-faint font-mono" dir="ltr">
                {id}
              </code>
              <span className="text-text flex-1 truncate">{t(who)}</span>
              <b
                className={cx(
                  'truncate rounded-pill px-1.5 font-medium',
                  done ? 'bg-accent-soft text-text' : 'text-amber',
                )}
              >
                {t(state)}
              </b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Editor() {
  const { t } = useTranslation();
  const label = 'mb-1 block text-faint';
  return (
    <div className="col-span-3 flex min-w-0 flex-col gap-2">
      <b className="text-text text-sm">{t('home.editTitle')}</b>
      <span>
        <small className={label}>{t('home.editName')}</small>
        <span className="border-accent bg-surface text-text relative flex h-7 items-center rounded-sm border px-2">
          <span className="home-swap-old">{t('home.shopLavender')}</span>
          <span className="home-swap-new absolute inset-s-2">{t('home.editNewName')}</span>
        </span>
      </span>
      <span>
        <small className={label}>{t('home.editDescription')}</small>
        <span className="border-border bg-surface flex flex-col gap-1 rounded-sm border p-2">
          <i className="bg-faint/40 h-1 rounded-xs" />
          <i className="bg-faint/40 h-1 rounded-xs" />
          <i className="bg-faint/40 h-1 w-2/3 rounded-xs" />
        </span>
      </span>
      <span>
        <small className={label}>{t('home.editPhotos')}</small>
        <span className="flex gap-1.5">
          <i className="home-soap-1 size-7 rounded-xs" />
          <i className="home-soap-2 size-7 rounded-xs" />
          <b className="border-border text-faint grid size-7 place-items-center rounded-xs border border-dashed">
            +
          </b>
        </span>
      </span>
      <span className="flex items-center gap-3">
        <span className="text-muted inline-flex items-center gap-1.5">
          <i className="rounded-pill bg-accent h-3.5 w-6" />
          {t('home.editInStock')}
        </span>
        <span className="bg-primary text-on-primary relative ms-auto rounded-sm px-3 py-1 font-semibold">
          <span className="home-swap-old">{t('home.editSave')}</span>
          <span className="home-swap-new absolute inset-0 text-center">
            ✓ {t('home.editSaved')}
          </span>
        </span>
      </span>
    </div>
  );
}
