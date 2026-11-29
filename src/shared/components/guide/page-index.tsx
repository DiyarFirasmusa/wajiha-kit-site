import type { PageIndexSections } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { GuideLink } from './guide-link';

/** Every page of the guide by section (getPageIndex), each with what it explains: the live site's .page-index. */
export function PageIndex({ locale, sections }: { locale: Locale; sections: PageIndexSections }) {
  return (
    <div className="page-index">
      {sections.map(({ title, pages }) => (
        <div key={title}>
          <h3>{title}</h3>
          <ul>
            {pages.map(({ target, name, about }) => (
              <li key={name}>
                <GuideLink locale={locale} target={target}>
                  <strong>{name}</strong>
                  <span>{about}</span>
                </GuideLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
