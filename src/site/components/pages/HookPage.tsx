import { gate, guards, hookEffects } from '../../content/guide/checks.ts';
import { hookPurpose } from '../../content/guide/purpose.ts';
import { t } from '../../content/guide/text.ts';
import { ui } from '../../content/guide/ui.ts';
import { content } from '../../content/index.ts';
import type { HookEvent, Locale } from '../../content/types.ts';
import { REPO_URL } from '../../lib/plugin.ts';
import { hookRuns } from '../../lib/reference.ts';
import { Block, InShort } from '../guide/blocks.tsx';

const words = {
  effect: t('What it can do', 'ماذا يستطيع أن يفعل'),
  runs: t('Scripts', 'السكربتات'),
  does: t('What happens', 'ماذا يحدث'),
  exact: t('Script by script', 'سكربت بعد سكربت'),
  exactLead: t(
    'Each script’s own description, exactly as written at the top of its file, in English.',
    'وصف كل سكربت كما هو مكتوب في أعلى ملفه، بالإنجليزية.',
  ),
  matcher: t('Runs on', 'يعمل عند'),
  any: t('Every time', 'كل مرة'),
  limit: t('Time limit', 'المهلة'),
  seconds: t('seconds', 'ثانية'),
  refuses: t('What it refuses', 'ماذا يرفض'),
  gate: t('The final check, step by step', 'الفحص الأخير خطوة بخطوة'),
};

export function HookPage({ event, locale }: { event: HookEvent; locale: Locale }) {
  const runs = hookRuns(event);
  return (
    <>
      <dl className="glance">
        <div>
          <dt>{words.effect[locale]}</dt>
          <dd>{hookEffects[event][locale]}</dd>
        </div>
        <div>
          <dt>{words.runs[locale]}</dt>
          <dd>{runs.length}</dd>
        </div>
      </dl>
      <InShort
        locale={locale}
        rows={[
          [ui.whyHe[locale], hookPurpose[event][locale]],
          [words.does[locale], content[locale].session.events[event][1]],
        ]}
      />
      {event === 'PreToolUse' && (
        <Block id="refuses" title={words.refuses[locale]}>
          {guards.map(({ title, script, items }) => (
            <div key={script} className="question">
              <h3>
                {title[locale]} <code dir="ltr">{script}</code>
              </h3>
              <ul className="crosses">
                {items.map((item, i) => (
                  <li key={i}>{item[locale]}</li>
                ))}
              </ul>
            </div>
          ))}
        </Block>
      )}
      {event === 'Stop' && (
        <Block id="gate" tone="get" title={words.gate[locale]}>
          <ol className="numbered">
            {gate.map((step, i) => (
              <li key={i}>{step[locale]}</li>
            ))}
          </ol>
        </Block>
      )}
      <Block id="source" title={words.exact[locale]} lead={words.exactLead[locale]}>
        {runs.map(({ script, matcher, timeout, about }, i) => (
          <div key={i} className="script">
            <h3>
              <code dir="ltr">{script}</code>
            </h3>
            <dl className="glance">
              <div>
                <dt>{words.matcher[locale]}</dt>
                <dd>
                  {matcher ? (
                    <code className="breaks" dir="ltr">
                      {matcher}
                    </code>
                  ) : (
                    words.any[locale]
                  )}
                </dd>
              </div>
              <div>
                <dt>{words.limit[locale]}</dt>
                <dd>
                  {timeout} {words.seconds[locale]}
                </dd>
              </div>
            </dl>
            <pre className="script-about" lang="en" dir="ltr" tabIndex={0}>
              {about
                .replace(/\r/g, '')
                .trim()
                .replace(/([^\n])\n[ \t]*(?=[^\n])/g, '$1 ')
                .replace(/^[ \t]+/gm, '')}
            </pre>
            <a
              className="source-link"
              href={`${REPO_URL}/blob/main/plugins/wajiha-kit/scripts/${script}`}
            >
              {ui.onGitHub[locale]}
              <span className="sr-only">: {script}</span>
            </a>
          </div>
        ))}
      </Block>
    </>
  );
}
