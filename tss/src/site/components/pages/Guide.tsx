import { basics } from '../../content/guide/basics.ts';
import { t } from '../../content/guide/text.ts';
import { ui } from '../../content/guide/ui.ts';
import { content } from '../../content/index.ts';
import type { Locale } from '../../content/types.ts';
import { pageUrl } from '../../lib/links.ts';
import { Block } from '../guide/blocks.tsx';

const words = {
  ...basics,
  parts: t('Six words you will meet', 'ست كلمات ستقابلها'),
  partsLead: t(
    'Everything in the kit is one of these. Open any of them to read more.',
    'كل ما في الإضافة هو واحدة من هذه الكلمات. افتح أي كلمة لتقرأ المزيد.',
  ),
  journey: t('Later: one request, start to finish', 'لاحقا: طلب واحد من البداية إلى النهاية'),
  journeyLead: t(
    'Once your project exists, this is what happens when you type one sentence.',
    'بعد أن يصبح مشروعك موجودا، هذا ما يحدث عندما تكتب جملة واحدة.',
  ),
  compare: t('With and without it', 'مع الإضافة وبدونها'),
};

export function Guide({ locale }: { locale: Locale }) {
  const { why } = content[locale];
  return (
    <>
      <Block id="problem" title={words.problem[locale]}>
        <p className="big">{words.problemText[locale]}</p>
      </Block>
      <Block id="answer" title={words.answer[locale]}>
        <p className="big">{words.answerText[locale]}</p>
      </Block>
      <Block id="do" tone="act" title={words.youDo[locale]} lead={words.youDoLead[locale]}>
        <ol className="numbered">
          {words.steps.map(({ title, text }, i) => (
            <li key={i}>
              <strong>{title[locale]}</strong> {text[locale]}
            </li>
          ))}
        </ol>
        <a className="source" href={pageUrl(locale, 'get-started')}>
          {ui.learnMore[locale]}
        </a>
      </Block>
      <Block id="get" tone="get" title={words.youGet[locale]} lead={words.youGetLead[locale]}>
        <ul className="ticks">
          {words.gets.map((item, i) => (
            <li key={i}>{item[locale]}</li>
          ))}
        </ul>
      </Block>
      <Block id="expect" title={words.expect[locale]}>
        <p className="big">{words.expectText[locale]}</p>
      </Block>
      <Block id="fit" title={why.fit.title}>
        <ul className="plain">
          {why.fit.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </Block>
    </>
  );
}
