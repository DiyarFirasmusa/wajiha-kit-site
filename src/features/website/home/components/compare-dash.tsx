import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { WEEK_BARS } from '../home-data';

const ROWS = ['home.vsRowSara', 'home.vsRowAli', 'home.vsRowNoor', 'home.vsRowOmar'] as const;
const CHART_ERROR = 'TypeError: cannot read properties of undefined (reading "map")';

interface CompareDashProps {
  broken: boolean;
  /** The numbered part that is lit (1..3). */
  on: number;
  onPick: (n: number) => void;
}

/** The orders page each request came back with: broken (Claude alone) or checked (with the kit). */
export function CompareDash({ broken, on, onPick }: CompareDashProps) {
  const { t } = useTranslation();
  const pin = (n: number, children: ReactNode, className?: string) => (
    <div
      className={cx(
        'relative rounded-sm transition-shadow duration-300',
        on === n && (broken ? 'ring-2 ring-danger' : 'ring-2 ring-accent'),
        className,
      )}
      onPointerEnter={() => onPick(n)}
    >
      <mark
        className={cx(
          'absolute -end-2 -top-2 z-10 grid size-5 place-items-center rounded-pill border text-xs font-bold transition-colors',
          on === n
            ? broken
              ? 'border-danger bg-danger text-bg'
              : 'border-accent bg-accent text-bg'
            : 'border-border bg-surface text-muted',
        )}
      >
        {n}
      </mark>
      {children}
    </div>
  );

  return (
    <div className="grid grid-cols-4 gap-2 p-3 text-xs">
      <div className="border-border text-muted flex flex-col gap-1 border-e pe-2">
        <b className="text-text mb-1">my-shop</b>
        <span className={cx(!broken && 'rounded-xs bg-accent-soft px-1 text-text')}>
          {t('home.visualOrders')}
        </span>
        <span>{t('home.visualCustomers')}</span>
        <span>{t('home.visualProducts')}</span>
        <span className={cx(broken && 'font-mono')}>
          {broken ? 'settings_page' : t('home.dashSettings')}
        </span>
        {!broken && <span className="text-faint mt-auto truncate">{t('home.vsOwner')}</span>}
      </div>
      <div className="col-span-3 flex min-w-0 flex-col gap-2.5">
        {broken &&
          pin(
            1,
            <p className="border-danger/60 text-danger rounded-sm border px-2 py-1">
              ✕ {t('home.vsError')}
            </p>,
          )}
        {broken ? (
          <div className="flex items-center gap-2">
            <strong className="text-text text-sm">{t('home.vsBroken')}</strong>
            <span className="bg-surface text-faint ms-auto rounded-xs px-2 py-0.5">
              {t('home.vsNewOrder')}
            </span>
          </div>
        ) : (
          pin(
            1,
            <div className="flex items-center gap-2">
              <span className="flex flex-col">
                <strong className="text-text text-sm">{t('home.visualOrders')}</strong>
                <small className="text-faint">{t('home.vsToday')}</small>
              </span>
              <span className="bg-primary text-on-primary ms-auto rounded-sm px-2 py-0.5 font-semibold">
                + {t('home.vsNewOrder')}
              </span>
            </div>,
          )
        )}
        {pin(
          2,
          <div className="grid grid-cols-3 gap-1.5">
            {(broken
              ? [
                  ['NaN', t('home.vsStatAll')],
                  ['undefined', ''],
                  ['0%', t('home.vsStatDone')],
                ]
              : [
                  ['128', t('home.vsStatAll')],
                  ['24', t('home.vsStatWait')],
                  ['96%', t('home.vsStatDone')],
                ]
            ).map(([value, label]) => (
              <span
                key={value}
                className={cx(
                  'flex min-w-0 flex-col rounded-xs border p-1.5',
                  broken ? 'border-danger/40' : 'border-border bg-surface',
                )}
              >
                <b
                  className={cx(
                    'truncate text-base',
                    broken ? 'font-mono text-danger' : 'text-text',
                  )}
                  dir="ltr"
                >
                  {value}
                </b>
                <small className="text-faint truncate">{label}</small>
              </span>
            ))}
          </div>,
        )}
        {pin(
          3,
          <div className="grid grid-cols-5 gap-1.5">
            <div className="col-span-3 flex flex-col gap-1">
              <p
                className={cx('flex gap-1 text-faint', broken && 'font-mono')}
                dir={broken ? 'ltr' : undefined}
              >
                {broken ? (
                  <>
                    <span className="truncate">order_id</span>
                    <span className="truncate">status_code</span>
                  </>
                ) : (
                  <>
                    <span className="w-12">{t('home.vsColOrder')}</span>
                    <span className="flex-1">{t('home.vsColCustomer')}</span>
                    <span>{t('home.vsColStatus')}</span>
                  </>
                )}
              </p>
              {ROWS.map((row, index) => (
                <p
                  key={row}
                  className={cx('flex items-center gap-1', broken && index % 2 === 1 && 'ps-3')}
                >
                  {!broken && (
                    <code className="text-faint w-12 font-mono" dir="ltr">
                      #{1042 - index}
                    </code>
                  )}
                  <span className="text-text flex-1 truncate">{t(row)}</span>
                  <i
                    className={cx(
                      'truncate rounded-pill px-1.5 not-italic',
                      broken
                        ? 'border border-border font-mono text-faint'
                        : index === 1
                          ? 'text-amber'
                          : 'bg-accent-soft text-text',
                    )}
                  >
                    {broken
                      ? index % 2 === 1
                        ? t('home.vsStatusWord')
                        : '...'
                      : index === 1
                        ? t('home.statePreparing')
                        : t('home.stateDelivered')}
                  </i>
                </p>
              ))}
            </div>
            <div className="border-border bg-surface col-span-2 flex min-w-0 flex-col rounded-xs border p-1.5">
              {broken ? (
                <code className="text-danger font-mono break-all" dir="ltr">
                  {CHART_ERROR}
                </code>
              ) : (
                <>
                  <small className="text-faint mb-1 truncate">{t('home.dashChartTitle')}</small>
                  <span className="flex h-14 items-end gap-0.5">
                    {WEEK_BARS.map((height) => (
                      <i
                        key={height}
                        className={cx('block flex-1 rounded-t-xs bg-accent', height)}
                      />
                    ))}
                  </span>
                </>
              )}
            </div>
          </div>,
        )}
      </div>
    </div>
  );
}
