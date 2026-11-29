import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Block } from './block';
import { Folds } from './fold';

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
      <Folds>{children}</Folds>
      <a className="source-link" href={href} target="_blank" rel="noopener">
        {t('guideUi.onGitHub')}
      </a>
    </Block>
  );
}
