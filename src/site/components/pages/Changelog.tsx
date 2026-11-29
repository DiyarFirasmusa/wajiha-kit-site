import { useContext } from 'react';
import { t } from '../../content/guide/text.ts';
import { ui } from '../../content/guide/ui.ts';
import type { Locale } from '../../content/types.ts';
import { REPO_URL } from '../../lib/plugin.ts';
import { Block, References } from '../guide/blocks.tsx';

const words = {
  read: t('How to read it', 'كيف تقرؤه'),
  latest: t('The latest version', 'آخر إصدار'),
  earlier: t('Earlier versions', 'الإصدارات السابقة'),
};
const note = t(
  'This list is written for developers, in English. What matters to you: after an update, run setup again to get the new rules, because the rules already copied into your project do not change by themselves. Every entry here, up to the current version, still calls the kit frontend-kit and uses the old command and file names. Read that as Wajiha Kit: the commands today use wajiha-kit.',
  'هذا السجل مكتوب للمطورين بالإنجليزية. وما يهمك أنت: بعد كل تحديث شغّل الإعداد مرة أخرى لتصلك القواعد الجديدة، لأن القواعد المنسوخة إلى مشروعك لا تتغير وحدها. وكل إدخال هنا، حتى الإصدار الحالي، ما زال يسمي الإضافة ⁦frontend-kit⁩ ويستخدم أسماء الأوامر والملفات القديمة. اقرأها على أنها ⁦Wajiha Kit⁩؛ وتستخدم الأوامر اليوم ⁦wajiha-kit⁩.',
);

export function Changelog({ locale }: { locale: Locale }) {
  const html = useContext(References)['CHANGELOG.md'];
  if (html === undefined) {
    throw new Error('The documentation has no text for CHANGELOG.md');
  }
  // One part per version: the file's own "## 1.16.0" headings cut it, and the text before the first one is its preface.
  const level = html.match(/<h([2-4])[^>]*>\s*\d+\.\d+/)?.[1] ?? '2';
  const versions = html
    .split(new RegExp(`(?=<h${level}[\\s>])`))
    .slice(1)
    .map((part) => {
      const match = part.match(new RegExp(`^<h${level}[^>]*>([\\s\\S]*?)</h${level}>`));
      return {
        version: (match?.[1] ?? '').replace(/<[^>]+>/g, '').trim(),
        body: part.slice(match?.[0].length ?? 0),
      };
    });
  const [latest, ...earlier] = versions;
  return (
    <>
      <Block id="read" title={words.read[locale]}>
        <p>{note[locale]}</p>
      </Block>
      {latest && (
        <Block id="latest" title={words.latest[locale]}>
          <article className="version" lang="en" dir="ltr">
            <h3>
              <code>{latest.version}</code>
            </h3>
            <div className="source-doc" dangerouslySetInnerHTML={{ __html: latest.body }} />
          </article>
        </Block>
      )}
      <Block id="earlier" title={words.earlier[locale]}>
        <div className="folds">
          {earlier.map(({ version, body }, i) => (
            <details key={i} className="fold">
              <summary>
                <code dir="ltr">{version}</code>
              </summary>
              <div
                className="source-doc"
                lang="en"
                dir="ltr"
                dangerouslySetInnerHTML={{ __html: body }}
              />
            </details>
          ))}
        </div>
        <a className="source-link" href={`${REPO_URL}/blob/main/CHANGELOG.md`}>
          {ui.onGitHub[locale]}
        </a>
      </Block>
    </>
  );
}
