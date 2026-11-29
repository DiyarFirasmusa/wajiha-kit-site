import { agents } from '../../content/catalogue.ts';
import { agentGuides } from '../../content/guide/agents.ts';
import { t } from '../../content/guide/text.ts';
import { ui } from '../../content/guide/ui.ts';
import type { Locale } from '../../content/types.ts';
import { agentUrl } from '../../lib/links.ts';
import { AgentBasics, Block } from '../guide/blocks.tsx';

const words = {
  team: t('The specialists', 'المختصون'),
};

export function AgentList({ locale }: { locale: Locale }) {
  return (
    <>
      <AgentBasics locale={locale} />
      <Block id="team" title={words.team[locale]}>
        <ul className="cards">
          {Object.entries(agents).map(([name]) => (
            <li key={name}>
              <a className="card" href={agentUrl(locale, name)}>
                <strong>
                  <bdi>{name}</bdi>
                </strong>
                <span>{agentGuides[name]!.plain[locale]}</span>
                <span className="card-say">
                  <em>{ui.say[locale]}</em>
                  <q dir="auto">{agentGuides[name]!.ask[locale]}</q>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Block>
    </>
  );
}
