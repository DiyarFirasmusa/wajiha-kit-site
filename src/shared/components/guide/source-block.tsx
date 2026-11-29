import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Block } from './block';

/** The id of the source block, for the page's toc list. */
export const SOURCE_ID = 'source';

interface SourceBlockProps {
  /** The file on GitHub. */
  href: string;
  lead?: string;
  /** The folds: what the assistant matches, the files themselves (Source). */
  children?: ReactNode;
}

/** Every entry page ends the same way: the files the assistant reads, folded, then one link to the original. */
export function SourceBlock({ href, lead, children }: SourceBlockProps) {
  const { t } = useTranslation();
  return (
    <Block id={SOURCE_ID} title={t('guideUi.theSource')} lead={lead ?? t('guideUi.sourceLead')}>
      <div className="border-border border-t">{children}</div>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="text-text mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
      >
        {t('guideUi.onGitHub')}
        <span aria-hidden="true" className="text-accent">
          ↗
        </span>
      </a>
    </Block>
  );
}
