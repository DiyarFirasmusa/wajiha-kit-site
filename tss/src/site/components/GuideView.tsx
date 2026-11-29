import type { Locale } from '../content/types.ts';
import type { GuideData } from '../guide-data.ts';
import { DocPage } from './DocPage.tsx';
import { GuideBody } from './GuideBody.tsx';

/** A guide page: the frame (DocPage) around its body. */
export function GuideView({ locale, data }: { locale: Locale; data: GuideData }) {
  return (
    <DocPage locale={locale} route={data.route} references={data.references}>
      <GuideBody locale={locale} route={data.route} />
    </DocPage>
  );
}
