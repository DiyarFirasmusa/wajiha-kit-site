import { skillGroups } from '../../content/catalogue.ts';
import { skillGuides } from '../../content/guide/skills/index.ts';
import { skillUse, ui } from '../../content/guide/ui.ts';
import type { Locale } from '../../content/types.ts';
import { skillUrl } from '../../lib/links.ts';
import { Block, Prompt } from '../guide/blocks.tsx';

export function SkillList({ locale }: { locale: Locale }) {
  const sample = skillGuides['create-form']!;
  return (
    <>
      <Block id="how" tone="act" title={skillUse.title[locale]}>
        <ol className="ways">
          {skillUse.ways.map(({ name, text, example }, i) => (
            <li key={i}>
              <h3>{name[locale]}</h3>
              <p>{text[locale]}</p>
              <Prompt text={example[locale]} />
            </li>
          ))}
        </ol>
      </Block>

      <Block id="example" title={skillUse.anatomyTitle[locale]} lead={skillUse.anatomy[locale]}>
        <div className="anatomy">
          <div>
            <h3>{ui.youType[locale]}</h3>
            <Prompt text={sample.ask[0]![locale]} />
          </div>
          <div>
            <h3>{ui.whatHappens[locale]}</h3>
            <ol className="numbered">
              {sample.steps.map((step, i) => (
                <li key={i}>{step[locale]}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3>{ui.youGet[locale]}</h3>
            <ul className="ticks">
              {sample.result.map((item, i) => (
                <li key={i}>{item[locale]}</li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <div
        className="finder"
        id="all"
        data-finder=""
        data-found={locale === 'ar' ? 'مهارة' : 'skills'}
      >
        <label>
          <span className="sr-only">{ui.search[locale]}</span>
          <input
            type="search"
            placeholder={ui.search[locale]}
            autoComplete="off"
            data-finder-input=""
          />
        </label>
        <p className="muted" data-finder-empty="" hidden>
          {ui.noMatch[locale]}
        </p>
      </div>

      {skillGroups.map(({ title, skills }) => (
        <section
          key={title.en}
          className="block"
          id={`group-${title.en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          data-finder-group=""
        >
          <h2>{title[locale]}</h2>
          <ul className="cards">
            {Object.entries(skills).map(([name, what]) => {
              const guide = skillGuides[name]!;
              const search = [
                name,
                title.en,
                title.ar,
                what.en,
                what.ar,
                ...guide.ask.flatMap((ask) => [ask.en, ask.ar]),
              ]
                .join(' ')
                .toLowerCase();
              return (
                <li key={name} data-finder-item="" data-search={search}>
                  <a className="card" href={skillUrl(locale, name)}>
                    <strong>
                      <bdi>{name}</bdi>
                    </strong>
                    <span>{what[locale]}</span>
                    <span className="card-say">
                      <em>{ui.say[locale]}</em>
                      <q dir="auto">{guide.ask[0]![locale]}</q>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
