import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

const NAV = ['home.shopNavShop', 'home.shopNavStory', 'home.shopNavContact'] as const;
const PRODUCTS = ['home.shopLavender', 'home.shopHoney', 'home.shopCharcoal'] as const;

/**
 * The shop the website kind builds (the live site's Showpiece, .sp-site): its bar, its opening, three products.
 * In "Both" the first product carries the name being edited in the dashboard below it.
 */
export function ShowpieceSite({ edited = false }: { edited?: boolean }) {
  const { t } = useTranslation();
  return (
    <div className="sp-site">
      <div className="sp-nav">
        <span className="sp-brand">
          <i />
          {t('home.shopName')}
        </span>
        <span className="sp-links">
          {NAV.map((key) => (
            <span key={key}>{t(key)}</span>
          ))}
        </span>
        <span className="sp-cart">
          <i />
          <b dir="ltr">2</b>
        </span>
      </div>
      <div className="sp-hero">
        <div className="sp-hero-words">
          <span className="sp-tag">{t('home.shopTag')}</span>
          <b className="sp-headline">{t('home.shopHeadline')}</b>
          <span className="sp-sub">{t('home.shopSub')}</span>
          <span className="sp-buttons">
            <span className="sp-btn is-main">{t('home.shopNow')}</span>
            <span className="sp-btn">{t('home.shopNavStory')}</span>
          </span>
        </div>
        <div className="sp-hero-picture">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="sp-products">
        {PRODUCTS.map((key, index) => (
          <span key={key} className={cx('sp-product', edited && index === 0 && 'is-edited')}>
            <i className="sp-photo" />
            <b>
              {edited && index === 0 ? (
                <>
                  <span className="sp-old">{t(key)}</span>
                  <span className="sp-new">{t('home.editNewName')}</span>
                </>
              ) : (
                t(key)
              )}
            </b>
            <small className="sp-stars" dir="ltr">
              ★★★★★
            </small>
            <span className="sp-add">{t('home.shopAdd')}</span>
          </span>
        ))}
      </div>
      {!edited && <span className="sp-toast">✓ {t('home.shopAdded')}</span>}
      {!edited && <i className="sp-cursor" />}
    </div>
  );
}
