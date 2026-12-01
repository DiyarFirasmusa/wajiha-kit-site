import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

export type SitePageId = 'home' | 'shop' | 'story' | 'contact';

const GOODS = [
  { name: 'home.shopLavender', price: '5,000' },
  { name: 'home.shopHoney', price: '4,500' },
  { name: 'home.shopCharcoal', price: '6,000' },
  { name: 'home.shopOlive', price: '5,500' },
  { name: 'home.shopRose', price: '7,000' },
  { name: 'home.shopMint', price: '4,000' },
] as const;
const CHIPS = ['home.storyChip1', 'home.storyChip2', 'home.storyChip3'] as const;
const FIELDS = ['home.contactName', 'home.contactEmail', 'home.contactMessage'] as const;

export function SitePage({ page }: { page: Exclude<SitePageId, 'home'> }) {
  const { t } = useTranslation();

  if (page === 'shop') {
    return (
      <div className="pg pg-shop" key="shop">
        <b className="pg-title">{t('home.shopAll')}</b>
        <div className="pg-goods">
          {GOODS.map(({ name, price }, index) => (
            <span key={name} className={cx('sp-product', `pg-good-${String(index + 1)}`)}>
              <i className="sp-photo" />
              <b>{t(name)}</b>
              <small dir="ltr">
                {price} {t('home.shopCurrency')}
              </small>
              <span className="sp-add">{t('home.shopAdd')}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'story') {
    return (
      <div className="pg pg-story" key="story">
        <div className="pg-story-words">
          <b className="pg-title">{t('home.storyTitle')}</b>
          <span className="pg-text">{t('home.storyText')}</span>
          <span className="pg-chips">
            {CHIPS.map((key) => (
              <em key={key}>{t(key)}</em>
            ))}
          </span>
        </div>
        <div className="sp-hero-picture">
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  return (
    <div className="pg pg-contact" key="contact">
      <b className="pg-title">{t('home.contactTitle')}</b>
      <div className="pg-form">
        {FIELDS.map((key, index) => (
          <span key={key} className={cx('pg-field', index === 2 && 'is-area')}>
            <small>{t(key)}</small>
            <i />
          </span>
        ))}
        <span className="sp-btn is-main">{t('home.contactSend')}</span>
      </div>
    </div>
  );
}
