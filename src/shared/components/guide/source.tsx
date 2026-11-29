import { useTranslation } from 'react-i18next';
import type { SourceFile } from '@/content/guide-types';
import { Fold } from './fold';
import { KIT_LANGUAGE } from './kit-language';

/**
 * One of the kit's files, folded: its text exactly as the assistant reads it, in English. The HTML was made from
 * the kit's own Markdown at build time (scripts/kit-data.ts), never from visitor input.
 */
export function Source({ source, label }: { source: SourceFile; label?: string }) {
  const { t } = useTranslation();
  return (
    <Fold label={label ?? t('guideUi.showFile')} name={source.name}>
      <div
        className="guide-source text-sm"
        lang={KIT_LANGUAGE}
        dir="ltr"
        // The kit's Markdown rendered at build time: trusted, and the only way to show its headings, lists and code.
        dangerouslySetInnerHTML={{ __html: source.html }}
      />
    </Fold>
  );
}
