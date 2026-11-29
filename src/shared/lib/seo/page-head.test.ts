import { describe, expect, it } from 'vitest';
import { toPublicPath } from '@/shared/lib/i18n/address';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { pageHead } from './page-head';

describe('pageHead', () => {
  it('builds title, description, canonical and a Home > page breadcrumb from the NAV entry', () => {
    for (const locale of LOCALES) {
      const t = getFixedT(locale);
      const head = pageHead(locale, '/$locale/docs');
      expect(head.meta).toContainEqual({
        name: 'description',
        content: t('docs.metaDescription'),
      });
      const title = head.meta.find((entry) => 'title' in entry);
      expect(title && 'title' in title ? title.title : '').toContain(t('docs.metaTitle'));
      expect(head.links).toContainEqual({
        rel: 'canonical',
        href: `https://example.test${toPublicPath(`/${locale}/docs`)}`,
      });
      const breadcrumb = head.scripts.map((script) => script.children).join('');
      expect(breadcrumb).toContain('BreadcrumbList');
      expect(breadcrumb).toContain(t('nav.home'));
      expect(breadcrumb).toContain(t('nav.docs'));
    }
  });

  it('the other plain pages get a head too', () => {
    for (const to of ['/$locale/modes', '/$locale/skills', '/$locale/questions'] as const) {
      expect(pageHead('en', to).meta.length).toBeGreaterThan(5);
    }
  });
});
