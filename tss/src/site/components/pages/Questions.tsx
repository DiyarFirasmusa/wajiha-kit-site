import { beginnerQuestions, problems } from '../../content/guide/problems.ts';
import { t } from '../../content/guide/text.ts';
import { content } from '../../content/index.ts';
import type { Locale } from '../../content/types.ts';
import { REPO_URL } from '../../lib/plugin.ts';
import { Block } from '../guide/blocks.tsx';

export function Questions({ locale }: { locale: Locale }) {
  const { answers } = content[locale];
  const trouble = t('When something does not work', 'عندما لا يعمل شيء');
  const stuck = t(
    'Still stuck? First ask Claude in the same chat: “Explain this error in plain words and fix it.” If that does not work, open a report on GitHub (a free account is needed) with the error text and what you did.',
    'ما زلت عالقا؟ اطلب أولا من ⁦Claude⁩ في المحادثة نفسها: «اشرح لي هذا الخطأ بكلمات بسيطة وأصلحه». وإن لم ينجح فافتح بلاغا على ⁦GitHub⁩ (يلزمك حساب مجاني) وألصق نص الخطأ وما فعلته.',
  );
  const report = t('Report a problem', 'أبلغ عن مشكلة');
  const first = t('Before you start', 'قبل أن تبدأ');
  const firstLead = t(
    'The questions most people ask first, answered plainly.',
    'الأسئلة التي يسألها أغلب الناس أولا، مع إجابات واضحة.',
  );
  // The same questions, for search engines: plain text without the marks that keep Latin words in order.
  const clean = (text: string) => text.replace(/[‎‏⁦-⁩]/g, '');
  const faq = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      ...beginnerQuestions,
      ...answers.items.map(([q, a]) => [{ [locale]: q }, { [locale]: a }] as const),
      ...problems,
    ].map(([question, answer]) => ({
      '@type': 'Question',
      name: clean((question as Record<string, string>)[locale] ?? ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: clean((answer as Record<string, string>)[locale] ?? ''),
      },
    })),
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faq }} />
      <Block id="before" title={first[locale]} lead={firstLead[locale]}>
        <div className="questions">
          {beginnerQuestions.map(([question, answer], i) => (
            <details key={i}>
              <summary>{question[locale]}</summary>
              <p>{answer[locale]}</p>
            </details>
          ))}
        </div>
      </Block>
      <Block id="answers" title={answers.title}>
        <div className="questions">
          {answers.items.map(([question, answer], i) => (
            <details key={i}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </Block>
      <Block id="problems" title={trouble[locale]}>
        <div className="questions">
          {problems.map(([problem, fix], i) => (
            <details key={i}>
              <summary>{problem[locale]}</summary>
              <p>{fix[locale]}</p>
            </details>
          ))}
        </div>
        <p>{stuck[locale]}</p>
        <p className="links">
          <a className="source" href={`${REPO_URL}/issues`}>
            {report[locale]}
          </a>
        </p>
      </Block>
    </>
  );
}
