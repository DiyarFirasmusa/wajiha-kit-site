import type { PageIndexSections } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { GuideLink } from './guide-link';

/** Every page of the guide by section (getPageIndex), each with what it explains. */
export function PageIndex({ locale, sections }: { locale: Locale; sections: PageIndexSections }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {sections.map(({ title, pages }) => (
        <div key={title}>
          <h3 className="text-text mb-2 text-lg font-semibold">{title}</h3>
          <ul>
            {pages.map(({ target, name, about }) => (
              <li key={name} className="border-border border-t">
                <GuideLink
                  locale={locale}
                  target={target}
                  className="group/page flex min-h-11 flex-col py-2.5"
                >
                  <strong className="text-text group-hover/page:underline">{name}</strong>
                  <span className="text-muted text-sm">{about}</span>
                </GuideLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
