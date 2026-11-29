import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { Rich } from '@/content/topics/developers';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { TermRows } from '@/shared/components/guide/term-rows';
import { PointList } from './components/point-list';
import { RichText } from './components/rich-text';

const route = getRouteApi('/$locale/developers');

const keyOf = (text: Rich): string => text.map((run) => run.text).join('');

/** Paragraphs of one block: each a short one, its code runs in the code font. */
function Paragraphs({ items }: { items: readonly Rich[] }) {
  return items.map((text) => (
    <p key={keyOf(text)}>
      <RichText text={text} />
    </p>
  ));
}

function Commands({ commands }: { commands: readonly string[] }) {
  return (
    <ol className="explained">
      {commands.map((command) => (
        <li key={command}>
          <CommandBox command={command} />
        </li>
      ))}
    </ol>
  );
}

/** /developers: who the kit is for, how it stays tidy, the terminal install, setup, the backend and the checks. */
export function DevelopersPage() {
  const { t } = useTranslation();
  const { locale } = route.useParams();
  const { frame, topic } = route.useLoaderData();
  const { who, tidy, existing, terminal, safe, setup, backend, checks, more } = topic;
  const toc = [
    { id: 'who', title: who.title },
    { id: 'tidy', title: tidy.title },
    { id: 'existing', title: existing.title },
    { id: 'install', title: terminal.title },
    { id: 'safe', title: safe.title },
    { id: 'setup', title: setup.title },
    { id: 'backend', title: backend.title },
    { id: 'checks', title: checks.title },
    { id: 'more', title: more.title },
  ];
  return (
    <GuideFrame locale={locale} frame={frame} toc={toc}>
      <div className="dev-quick">
        <CommandBox command={topic.quick} />
        <a href="#install">{t('developers.jump')}</a>
      </div>
      <Block id="who" title={who.title} lead={who.lead}>
        <ul className="plain">
          {who.items.map(({ name, text }) => (
            <li key={keyOf(name)}>
              <strong>
                <RichText text={name} />.
              </strong>{' '}
              <RichText text={text} />
            </li>
          ))}
        </ul>
      </Block>
      <Block id="tidy" title={tidy.title}>
        <PointList items={tidy.items} />
        <p>
          <RichText text={tidy.limits} />
        </p>
        <p className="links">
          <span>
            <RichText text={tidy.see} />
          </span>
          {tidy.rules.map(({ name, target }) => (
            <GuideLink key={name} locale={locale} target={target} className="source">
              <bdi>{name}</bdi>
            </GuideLink>
          ))}
        </p>
      </Block>
      <Block id="existing" title={existing.title}>
        <Paragraphs items={[existing.text]} />
        <p>
          <RichText text={existing.messy} />{' '}
          <GuideLink locale={locale} target={existing.refactor}>
            {existing.messyLink}
          </GuideLink>
        </p>
      </Block>
      <Block id="install" tone="act" title={terminal.title} lead={terminal.lead}>
        <Commands commands={terminal.commands} />
        <Paragraphs items={[terminal.needs, terminal.note]} />
      </Block>
      <Block id="safe" title={safe.title}>
        <Paragraphs items={safe.paragraphs} />
        <Commands commands={safe.commands} />
      </Block>
      <Block id="setup" title={setup.title} lead={setup.lead}>
        <ul className="plain">
          {setup.kinds.map((kind) => (
            <li key={keyOf(kind)}>
              <RichText text={kind} />
            </li>
          ))}
        </ul>
        <Paragraphs items={[setup.scope, setup.keep, setup.detects]} />
        <TermRows
          rows={setup.writes.map(({ path, text }) => ({
            key: path,
            term: <code dir="ltr">{path}</code>,
            text: <RichText text={text} />,
          }))}
        />
        <Paragraphs items={[...setup.approval, setup.own]} />
      </Block>
      <Block id="backend" title={backend.title}>
        <Paragraphs items={[backend.text, backend.auth]} />
      </Block>
      <Block id="checks" title={checks.title} lead={checks.lead}>
        <PointList items={checks.items} />
        <p>
          <RichText text={checks.limits} />
        </p>
        <p className="links">
          <GuideLink locale={locale} target={checks.page} className="source">
            {t('developers.checks')}
          </GuideLink>
        </p>
      </Block>
      <Block id="more" title={more.title}>
        <Paragraphs items={more.paragraphs} />
        <p className="links">
          <GuideLink locale={locale} target={more.modes} className="source">
            {t('developers.modes')}
          </GuideLink>
          <GuideLink locale={locale} target={more.settings} className="source">
            {t('developers.settings')}
          </GuideLink>
          <GuideLink locale={locale} target={more.changelog} className="source">
            {t('developers.changelog')}
          </GuideLink>
          <a className="source" href={more.readmeUrl}>
            {t('developers.readme')}
          </a>
          <a className="source" href={more.examplesUrl}>
            {t('developers.examples')}
          </a>
        </p>
      </Block>
    </GuideFrame>
  );
}
