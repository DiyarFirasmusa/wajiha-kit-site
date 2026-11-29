import { rescue } from '../../content/guide/refactor.ts';
import { t } from '../../content/guide/text.ts';
import { content } from '../../content/index.ts';
import type { Locale } from '../../content/types.ts';
import { skillUrl } from '../../lib/links.ts';
import { REPO_URL } from '../../lib/plugin.ts';
import { Block, CommandBox } from '../guide/blocks.tsx';

export function Refactor({ locale }: { locale: Locale }) {
  const { refactor, install } = content[locale];
  const words = {
    intro: t('You do not need this to start', 'لا تحتاج هذه الصفحة لتبدأ'),
    introText: t(
      'This is for a project that already exists and has become messy or fragile, for example an old project that someone else built. If you are building a new project, you can skip it. “Fix an old project” first looks at the project and writes a plan. Then it cleans up one step at a time, and you approve each step before it starts.',
      'هذه الصفحة لمشروع موجود بالفعل وصار فوضويا أو هشا، مثل مشروع قديم بناه شخص آخر. إذا كنت تبني مشروعا جديدا فتجاوزها. «إصلاح مشروع قديم» ينظر أولا في المشروع ويكتب خطة. ثم ينظفه خطوة خطوة، وتوافق أنت على كل خطوة قبل أن تبدأ.',
    ),
    how: t('The commands', 'الأوامر'),
    measured: t('What the first look checks', 'ماذا يفحص النظر الأول'),
    ...rescue,
    phases: t('The phases', 'المراحل'),
    example: t('See a real example', 'شاهد مثالا حقيقيا'),
    skill: t('The skill behind it', 'المهارة التي يستخدمها'),
  };
  return (
    <>
      <Block id="intro" title={words.intro[locale]} lead={words.introText[locale]} />
      <Block id="commands" tone="act" title={words.how[locale]}>
        <ol className="explained">
          {refactor.steps.map(([command, text]) => (
            <li key={command}>
              <CommandBox command={command} install={install} />
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Block>
      <Block id="audit" title={words.measured[locale]}>
        <ul className="ticks">
          {words.measures.map((item, i) => (
            <li key={i}>{item[locale]}</li>
          ))}
        </ul>
      </Block>
      <Block id="phases" title={words.phases[locale]} lead={refactor.note}>
        <ol className="numbered">
          {words.phaseList.map((phase, i) => (
            <li key={i}>{phase[locale]}</li>
          ))}
        </ol>
        <p className="links">
          <a className="source" href={`${REPO_URL}/tree/main/examples/refactor-legacy`}>
            {words.example[locale]}
          </a>
          <a className="source" href={skillUrl(locale, 'refactor-mode')}>
            {words.skill[locale]}
          </a>
        </p>
      </Block>
    </>
  );
}
