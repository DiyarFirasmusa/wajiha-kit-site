import type { PageId } from '../../content/guide/pages.ts';
import { t } from '../../content/guide/text.ts';
import { ui } from '../../content/guide/ui.ts';
import { content } from '../../content/index.ts';
import type { Locale } from '../../content/types.ts';
import { pageUrl } from '../../lib/links.ts';
import { facts } from '../../lib/plugin.ts';
import { Block } from '../guide/blocks.tsx';

// In the order of the feature groups.
const DETAIL: (PageId | undefined)[] = [
  'get-started',
  'rules',
  'checks',
  'checks',
  'rules',
  undefined,
  'project-types',
  'configuration',
];
const tools = t('Extra tools', 'الأدوات الإضافية');
const toolsLead = t(
  'Small connections that give the assistant abilities it lacks. Their technical name is MCP servers.',
  'اتصالات صغيرة تعطي المساعد قدرات لا يملكها. واسمها التقني ⁦MCP servers⁩.',
);
const servers = [
  [
    'Chrome DevTools',
    t(
      'Opens your page in a browser, shows its errors, takes screenshots and measures how fast it loads. Optional: setup asks once, and the default is no.',
      'يفتح صفحتك في المتصفح، ويعرض أخطاءها، ويلتقط صور الشاشة، ويقيس سرعة تحميلها. اختياري: يسألك الإعداد مرة واحدة، والافتراضي لا.',
    ),
  ],
  [
    'Playwright',
    t(
      'Clicks through your pages like a visitor, to check that they work. Optional: setup asks once, and the default is no.',
      'ينتقل بين صفحاتك وينقر فيها كما يفعل الزائر، ليتأكد أنها تعمل. اختياري: يسألك الإعداد مرة واحدة، والافتراضي لا.',
    ),
  ],
  [
    'Context7',
    t(
      'Looks up the current instructions of the libraries your project uses. Optional: setup asks once, and the default is no. A key from their website is optional.',
      'يبحث عن أحدث تعليمات المكتبات التي يستخدمها مشروعك. اختياري: يسألك الإعداد مرة واحدة، والافتراضي لا. والمفتاح من موقعهم اختياري.',
    ),
  ],
] as const;

export function Features({ locale }: { locale: Locale }) {
  const { features, box } = content[locale];
  return (
    <>
      <Block id="inventory" title={box.title}>
        <dl className="inventory">
          {box.contents(facts).map(([amount, label], i) => (
            <div key={i}>
              <dt>{amount}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </Block>
      {features.groups.map((group, i) => {
        const detail = DETAIL[i];
        return (
          <Block key={i} title={group.title}>
            <dl className="rows">
              {group.items.map(([name, text], k) => (
                <div key={k}>
                  <dt>{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            {detail && (
              <a className="source" href={pageUrl(locale, detail)}>
                {ui.learnMore[locale]}
              </a>
            )}
          </Block>
        );
      })}
      <Block id="tools" title={tools[locale]} lead={toolsLead[locale]}>
        <dl className="rows">
          {servers.map(([name, text]) => (
            <div key={name}>
              <dt>
                <bdi>{name}</bdi>
              </dt>
              <dd>{text[locale]}</dd>
            </div>
          ))}
        </dl>
      </Block>
    </>
  );
}
