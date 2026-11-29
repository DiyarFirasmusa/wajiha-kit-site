import { useTranslation } from 'react-i18next';

export type KindId = 'website' | 'dashboard' | 'fullstack';

/** A tiny picture for each thing you get (the live site's GetMini). Decorative: the card's words carry the meaning. */
export function GetMini({ kind, n }: { kind: KindId; n: number }) {
  const { t } = useTranslation();
  const key = `${kind}-${String(n)}`;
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
          <b>{t('home.miniSerpTitle')}</b>
          <span>{t('home.miniSerpText')}</span>
        </span>
      )}
      {key === 'website-2' && (
        <span className="gm-link">
          <i className="gm-img" />
          <span>
            <b>{t('home.shopName')}</b>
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
          <small>{t('home.miniRequired')}</small>
        </span>
      )}
      {key === 'dashboard-2' && (
        <span className="gm-roles">
          <span className="ok">{t('home.miniManager')} ✓</span>
          <span>{t('home.miniStaff')} ⚿</span>
        </span>
      )}
      {key === 'dashboard-3' && (
        <span className="gm-bars">
          <b dir="ltr">128</b>
          <i />
          <i />
          <i />
          <i />
          <i />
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
          <span>{t('home.shopLavender')}</span>
          <i>⇄</i>
          <span>{t('home.shopLavender')}</span>
        </span>
      )}
      {key === 'fullstack-3' && (
        <span className="gm-split">
          <span className="open">◔ {t('home.miniFast')}</span>
          <span className="lock">⚿ {t('home.miniPrivate')}</span>
        </span>
      )}
    </span>
  );
}
