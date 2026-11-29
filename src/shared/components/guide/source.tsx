import { useTranslation } from 'react-i18next';
import type { SourceFile } from '@/content/guide-types';
import { Fold } from './fold';
import { KIT_LANGUAGE } from './kit-language';

/** The kit's Markdown, rendered at build time (scripts/kit-data.ts), shown as the live site's .source-doc. */
export function SourceHtml({ html }: { html: string }) {
  return (
    <div
      className="source-doc"
      lang={KIT_LANGUAGE}
      dir="ltr"
      // The kit's Markdown rendered at build time: trusted, and the only way to show its headings, lists and code.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * One of the kit's files, folded: its text exactly as the assistant reads it, in English. The HTML was made from
 * the kit's own Markdown at build time (scripts/kit-data.ts), never from visitor input.
 */
export function Source({ source, label }: { source: SourceFile; label?: string }) {
  const { t } = useTranslation();
  return (
    <Fold label={<span>{label ?? t('guideUi.showFile')}</span>} name={source.name}>
      <SourceHtml html={source.html} />
    </Fold>
  );
}
