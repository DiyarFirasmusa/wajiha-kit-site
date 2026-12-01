import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import { SitePage, type SitePageId } from './site-page';

const NAV = [
  { key: 'home.shopNavShop', page: 'shop' },
  { key: 'home.shopNavStory', page: 'story' },
  { key: 'home.shopNavContact', page: 'contact' },
] as const;
const PRODUCTS = ['home.shopLavender', 'home.shopHoney', 'home.shopCharcoal'] as const;

/**
 * The shop the website kind builds (the live site's Showpiece, .sp-site): its bar, its opening, three products.
 * In "Both" the first product carries the name being edited in the dashboard below it.
 */
interface ShowpieceSiteProps {
  edited?: boolean;
  page?: SitePageId;
}

export function ShowpieceSite({ edited = false, page = 'home' }: ShowpieceSiteProps) {
  const { t } = useTranslation();
  return (
    <div className="sp-site">
      <div className="sp-nav">
        <span className="sp-brand" data-go="site:home">
          <i />
          {t('home.shopName')}
        </span>
        <span className="sp-links">
          {NAV.map(({ key, page: to }) => (
            <span key={key} className={cx(page === to && 'is-on')} data-go={`site:${to}`}>
              {t(key)}
            </span>
          ))}
        </span>
        <span className="sp-cart">
          <i />
          <b dir="ltr">2</b>
        </span>
      </div>
      {page !== 'home' && <SitePage page={page} />}
      {page === 'home' && (
        <>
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
        </>
      )}
      {!edited && page === 'home' && <span className="sp-toast">✓ {t('home.shopAdded')}</span>}
      {!edited && page === 'home' && <i className="sp-cursor" />}
    </div>
  );
}
