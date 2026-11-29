import {
  after,
  build,
  installFlow,
  limits,
  maintenance,
  needs,
  questions,
  questionsLead,
  summary,
} from '../../content/guide/start.ts';
import { t } from '../../content/guide/text.ts';
import { content } from '../../content/index.ts';
import type { Locale } from '../../content/types.ts';
import { pageUrl } from '../../lib/links.ts';
import { Block, CommandBox } from '../guide/blocks.tsx';

const words = {
  before: t('What you need first', 'ما تحتاجه أولا'),
  beforeLead: t('Three things, once.', 'ثلاثة أشياء، مرة واحدة.'),
  plain: [
    t(
      'The Claude app, with a plan that includes the Code tab.',
      'تطبيق ⁦Claude⁩ بخطة تتضمن تبويب ⁦Code⁩.',
    ),
    t('A computer.', 'حاسوب.'),
    t(
      'Claude installs the small helper programs for you, after you say yes.',
      'يثبّت ⁦Claude⁩ البرامج المساعدة الصغيرة لك بعد موافقتك.',
    ),
  ],
  details: t(
    'Technical details (versions, Windows notes)',
    'تفاصيل تقنية (الإصدارات وملاحظات ويندوز)',
  ),
  install: t('Install the kit', 'ثبّت الإضافة'),
  answer: t('Answer a few questions', 'أجب عن بضعة أسئلة'),
  approve: t('Say yes to the summary', 'وافق على الملخص'),
  built: t('It builds your project', 'يُبنى مشروعك'),
  files: t('What you get', 'ماذا تحصل عليه'),
  filesLead: t(
    'Your project is ready to open and change. Besides your pages, the kit adds these files.',
    'مشروعك جاهز لتفتحه وتغيّره. وإلى جانب صفحاتك، تضيف الإضافة هذه الملفات.',
  ),
  next: t('Keep going in plain sentences', 'تابع بجمل بسيطة'),
  nextLead: t('Say what you want, the way you would tell a person.', 'قل ما تريده كما تقوله لشخص.'),
  examples: t('See what you can say', 'شاهد ما يمكنك أن تقوله'),
  limits: t('What to keep in mind', 'ما يجب أن تتذكره'),
  keep: t('Update, share and remove', 'التحديث والمشاركة والإزالة'),
  seeQuestions: t('See every question the setup asks', 'شاهد كل سؤال يسأله الإعداد'),
};

export function GetStarted({ locale }: { locale: Locale }) {
  const { install } = content[locale];
  return (
    <>
      <Block id="before" title={words.before[locale]} lead={words.beforeLead[locale]}>
        <ul className="ticks">
          {words.plain.map((line, i) => (
            <li key={i}>{line[locale]}</li>
          ))}
        </ul>
        <details className="fold">
          <summary>{words.details[locale]}</summary>
          <ul className="ticks">
            {needs.map(({ name, why, link, linkLabel }, i) => (
              <li key={i}>
                <strong>{name[locale]}.</strong> {why[locale]}
                {link && linkLabel && (
                  <>
                    {' '}
                    <a href={link} rel="noopener">
                      <bdi>{linkLabel[locale]}</bdi>
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </details>
      </Block>
      <Block id="install" tone="act" title={words.install[locale]}>
        <ol className="explained">
          {installFlow.map(({ title, text, copy }, i) => (
            <li key={i}>
              <h3>{title[locale]}</h3>
              <p>{text[locale]}</p>
              {copy && (
                <CommandBox
                  command={typeof copy === 'string' ? copy : copy[locale]}
                  install={install}
                  message={typeof copy !== 'string'}
                />
              )}
            </li>
          ))}
        </ol>
      </Block>
      <Block id="questions" tone="act" title={words.answer[locale]} lead={questionsLead[locale]}>
        <details className="fold">
          <summary>{words.seeQuestions[locale]}</summary>
          {questions.map(({ question, answers }, i) => (
            <div key={i} className="question">
              <h3>{question[locale]}</h3>
              <ul className="plain">
                {answers.map((answer, k) => (
                  <li key={k}>{answer[locale]}</li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </Block>
      <Block id="approve" tone="act" title={words.approve[locale]}>
        <h3>{summary.title[locale]}</h3>
        <p className="big">{summary.text[locale]}</p>
      </Block>
      <Block id="build" tone="get" title={words.built[locale]}>
        <p className="big">{build.text[locale]}</p>
      </Block>
      <Block id="after" tone="act" title={words.next[locale]} lead={words.nextLead[locale]}>
        <ol className="numbered">
          {after.map((step, i) => (
            <li key={i}>{step[locale]}</li>
          ))}
        </ol>
        <p>
          <a href={pageUrl(locale, 'examples')}>{words.examples[locale]}</a>
        </p>
      </Block>
      <Block id="limits" title={words.limits[locale]}>
        <ul className="plain">
          {limits.map((item, i) => (
            <li key={i}>{item[locale]}</li>
          ))}
        </ul>
      </Block>
      <Block id="keep" title={words.keep[locale]}>
        <div className="folds">
          {maintenance.map(({ title, text, command }, i) => (
            <details key={i} className="fold">
              <summary>{title[locale]}</summary>
              <p className="muted">{text[locale]}</p>
              <CommandBox command={command} install={install} />
            </details>
          ))}
        </div>
      </Block>
    </>
  );
}
