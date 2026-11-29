import type { Locale } from '../content/types.ts';
import { v } from './util.ts';

/** A tiny picture for each thing you get in "What you can build". Decorative: the card's words carry the meaning. */
export function GetMini({ locale, kind, n }: { locale: Locale; kind: string; n: number }) {
  const ar = locale === 'ar';
  const key = `${kind}-${n}`;
  return (
    <span className={`gm gm-${key}`} aria-hidden="true">
      {key === 'website-0' && (
        <span className="gm-phone">
          <i className="gm-bar" />
          <i className="gm-hero" />
          <i className="gm-line" />
          <i className="gm-line s" />
          <b className="gm-load">
            <i />
          </b>
        </span>
      )}
      {key === 'website-1' && (
        <span className="gm-serp">
          <small dir="ltr">my-shop.com › soap</small>
          <b>{ar ? 'صابون الريف · صابون طبيعي' : 'Rif Soap · natural soap'}</b>
          <span>
            {ar ? 'يُصنع بكميات صغيرة ويصل إلى بابك.' : 'Made in small batches, sent to you.'}
          </span>
        </span>
      )}
      {key === 'website-2' && (
        <span className="gm-link">
          <i className="gm-img" />
          <span>
            <b>{ar ? 'صابون الريف' : 'Rif Soap'}</b>
            <small dir="ltr">my-shop.com</small>
          </span>
        </span>
      )}
      {key === 'website-3' && (
        <span className="gm-lang">
          <span className="on">ع</span>
          <span>EN</span>
          <i>⇄</i>
        </span>
      )}
      {key === 'dashboard-0' && (
        <span className="gm-table">
          <span className="gm-search">⌕</span>
          <i />
          <i />
          <i className="hit" />
          <i />
        </span>
      )}
      {key === 'dashboard-1' && (
        <span className="gm-form">
          <span className="gm-input" />
          <small>{ar ? 'هذا الحقل مطلوب' : 'This field is required'}</small>
        </span>
      )}
      {key === 'dashboard-2' && (
        <span className="gm-roles">
          <span className="ok">{ar ? 'مدير' : 'Manager'} ✓</span>
          <span>{ar ? 'موظف' : 'Staff'} ⚿</span>
        </span>
      )}
      {key === 'dashboard-3' && (
        <span className="gm-bars">
          <b dir="ltr">128</b>
          {['40%', '65%', '50%', '85%', '100%'].map((h) => (
            <i key={h} style={v({ '--h': h })} />
          ))}
        </span>
      )}
      {key === 'fullstack-0' && (
        <span className="gm-pair">
          <i className="a" />
          <span>+</span>
          <i className="b" />
        </span>
      )}
      {key === 'fullstack-1' && (
        <span className="gm-folder" dir="ltr">
          <b>my-shop/</b>
          <span>site/ · admin/</span>
        </span>
      )}
      {key === 'fullstack-2' && (
        <span className="gm-sync">
          <span>{ar ? 'لافندر' : 'Lavender'}</span>
          <i>⇄</i>
          <span>{ar ? 'لافندر' : 'Lavender'}</span>
        </span>
      )}
      {key === 'fullstack-3' && (
        <span className="gm-split">
          <span className="open">◔ {ar ? 'سريع' : 'fast'}</span>
          <span className="lock">⚿ {ar ? 'خاص' : 'private'}</span>
        </span>
      )}
    </span>
  );
}
