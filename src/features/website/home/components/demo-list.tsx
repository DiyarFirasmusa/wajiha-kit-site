import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import type { DemoView } from '../hooks/use-demo-orders';

const PEOPLE = [
  ['home.personSara', '9'],
  ['home.personAli', '6'],
  ['home.personNoor', '4'],
  ['home.personHassan', '2'],
] as const;
const STOCK = [
  ['home.shopLavender', '82%'],
  ['home.shopHoney', '54%'],
  ['home.shopCharcoal', '23%'],
  ['home.shopOlive', '67%'],
] as const;
const SWITCHES = ['home.settingsArabic', 'home.settingsDark', 'home.settingsAlerts'] as const;

export function DemoList({ view }: { view: Exclude<DemoView, 'orders'> }) {
  const { t } = useTranslation();
  const [off, setOff] = useState<readonly string[]>(['home.settingsAlerts']);

  if (view === 'settings') {
    return (
      <div className="dash-table">
        {SWITCHES.map((label) => {
          const on = !off.includes(label);
          return (
            <p key={label}>
              <span>{t(label)}</span>
              <button
                type="button"
                className={cx('dash-pill', on ? 'is-done' : 'is-wait')}
                aria-pressed={on}
                aria-label={t(label)}
                onClick={() =>
                  setOff((now) => (on ? [...now, label] : now.filter((item) => item !== label)))
                }
              >
                {on ? '✓' : '✕'}
              </button>
            </p>
          );
        })}
      </div>
    );
  }

  return (
    <div className="dash-table">
      {(view === 'customers' ? PEOPLE : STOCK).map(([name, value]) => (
        <p key={name}>
          <span>{t(name)}</span>
          <b dir="ltr">{value}</b>
        </p>
      ))}
    </div>
  );
}
