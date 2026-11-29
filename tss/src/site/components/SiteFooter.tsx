import { MAKER, YEAR } from '../content/guide/legal.ts';
import { PAGES } from '../content/guide/pages.ts';
import { t } from '../content/guide/text.ts';
import { content } from '../content/index.ts';
import type { Locale } from '../content/types.ts';
import { pageUrl, routeUrl } from '../lib/links.ts';
import { REPO_URL, version } from '../lib/plugin.ts';
import { KitMark } from './WjHead.tsx';

const words = {
  about: t(
    'A free kit for the Claude app. A tidy, fast frontend for people who build with AI and backend developers.',
    'إضافة مجانية لتطبيق ⁦Claude⁩. واجهة مرتبة وسريعة لمن يبني بالذكاء الاصطناعي ولمطوري الباك إند.',
  ),
  start: t('Start', 'ابدأ'),
  kit: t('The kit', 'الإضافة'),
  help: t('Help', 'مساعدة'),
  project: t('The project', 'المشروع'),
  legal: t('Legal', 'قانوني'),
  rights: t('The code is released under the MIT licence.', 'الكود منشور برخصة ⁦MIT⁩.'),
  state: t('Free · MIT', 'مجانية · MIT'),
  independent: t(
    'An independent project, not made or endorsed by Anthropic. Claude is a name of Anthropic.',
    'مشروع مستقل، لم تصنعه ⁦Anthropic⁩ ولم تزكّه. و⁦Claude⁩ اسم تملكه ⁦Anthropic⁩.',
  ),
};
const siteLinks = t('Site links', 'روابط الموقع');

/** The footer: a console window - the kit's strip on top, the links inside, the closing line as its status bar. */
export function SiteFooter({ locale }: { locale: Locale }) {
  const { footer } = content[locale];
  const home = routeUrl(locale, { kind: 'home' });
  const page = (id: Parameters<typeof pageUrl>[1]) =>
    [pageUrl(locale, id), PAGES[id].name[locale]] as const;
  const columns = [
    {
      title: words.start,
      links: [
        [`${home}#install`, t('Start in two steps', 'ابدأ بخطوتين')[locale]],
        [pageUrl(locale, 'get-started'), t('Step-by-step guide', 'دليل خطوة بخطوة')[locale]],
        page('project-types'),
        page('examples'),
        page('developers'),
      ],
    },
    {
      title: words.kit,
      links: [page('docs'), page('skills'), page('agents'), page('rules'), page('checks')],
    },
    {
      title: words.help,
      links: [page('questions'), page('changelog'), page('configuration'), page('modes')],
    },
    {
      title: words.project,
      links: [
        [REPO_URL, footer.source],
        [`${REPO_URL}/blob/main/plugins/wajiha-kit/THIRD_PARTY_NOTICES.md`, footer.notices],
        [`${REPO_URL}/issues`, t('Report a problem', 'أبلغ عن مشكلة')[locale]],
        [
          `${REPO_URL}/security/advisories/new`,
          t('Report a security problem', 'أبلغ عن مشكلة أمنية')[locale],
        ],
      ],
    },
    { title: words.legal, links: [page('licence'), page('privacy'), page('terms')] },
  ];
  return (
    <footer className="foot">
      <div className="foot-window">
        <div className="foot-bar" aria-hidden="true">
          <span className="foot-bar-brand">
            <KitMark />
            <bdi>{locale === 'ar' ? 'واجهة' : 'Wajiha Kit'}</bdi>
          </span>
          <code dir="ltr">wajiha-kit / main</code>
          <span className="foot-state">
            <i />
            {words.state[locale]}
          </span>
        </div>
        <div className="foot-top">
          <div className="foot-brand">
            <a className="foot-logo" href={home}>
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <rect x="4" y="4" width="56" height="12" rx="3" />
                <rect className="brand-menu" x="46" y="23" width="14" height="37" rx="3" />
                <rect className="brand-block" x="4" y="23" width="35" height="17" rx="3" />
                <rect x="4" y="47" width="35" height="13" rx="3" />
              </svg>
              <bdi>{locale === 'ar' ? 'واجهة' : 'Wajiha Kit'}</bdi>
            </a>
            <p>{words.about[locale]}</p>
          </div>
          <nav className="foot-columns" aria-label={siteLinks[locale]}>
            {columns.map(({ title, links }, i) => (
              <div key={i}>
                <p className="foot-title">{title[locale]}</p>
                <ul>
                  {links.map(([href, label]) => (
                    <li key={href}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="foot-bottom">
          <p>
            © {YEAR}{' '}
            <a href={MAKER.href}>
              <bdi>{MAKER.name}</bdi>
            </a>
            . {words.rights[locale]}
          </p>
          <p>{words.independent[locale]}</p>
          <p className="foot-version" dir="ltr">
            Wajiha Kit v{version}
          </p>
        </div>
      </div>
    </footer>
  );
}
