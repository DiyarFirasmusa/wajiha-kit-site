import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Block } from './block';
import { TermRows } from './term-rows';

/** The id of the "In short" block, for the page's toc list. */
export const IN_SHORT_ID = 'about';

interface InShortProps {
  /** What each line answers, and the answer. Rows without words are left out. */
  rows: readonly { label: string; text: string | undefined }[];
  lead?: string;
  children?: ReactNode;
}

/** "In short": the first block of an entry page. */
export function InShort({ rows, lead, children }: InShortProps) {
  const { t } = useTranslation();
  return (
    <Block id={IN_SHORT_ID} title={t('guideUi.inShort')} lead={lead}>
      <TermRows
        variant="about"
        rows={rows.map(({ label, text }) => ({ key: label, term: label, text }))}
      />
      {children}
    </Block>
  );
}
