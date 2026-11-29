import { getRouteApi } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { Rich } from '@/content/topics/developers';
import { Block } from '@/shared/components/guide/block';
import { CommandBox } from '@/shared/components/guide/command-box';
import { GuideFrame } from '@/shared/components/guide/guide-frame';
import { GuideLink } from '@/shared/components/guide/guide-link';
import { TermRows } from '@/shared/components/guide/term-rows';
import { cx } from '@/shared/utils/cx';
import { PointList } from './components/point-list';
import { RichText } from './components/rich-text';

const route = getRouteApi('/$locale/developers');

const LINK =
  'text-text mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4';
const TEXT = 'text-muted max-w-prose';

const keyOf = (text: Rich): string => text.map((run) => run.text).join('');

/** Paragraphs of one block: each a short one, its code runs in the code font. */
function Paragraphs({ items }: { items: readonly Rich[] }) {
  return (
    <div className="space-y-4">
      {items.map((text) => (
        <p key={keyOf(text)} className={TEXT}>
          <RichText text={text} />
        </p>
      ))}
    </div>
  );
}

function Commands({ commands, tone }: { commands: readonly string[]; tone?: 'act' }) {
  return (
    <ol data-tone={tone} className="guide-numbered my-6 space-y-4">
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
      <div className="mt-6 grid gap-1">
        <CommandBox command={topic.quick} />
        <a
          href="#install"
          className="text-text inline-flex min-h-11 items-center underline underline-offset-4"
        >
          {t('developers.jump')}
        </a>
      </div>
      <Block id="who" title={who.title} lead={who.lead}>
        <ul className="text-muted space-y-3">
          {who.items.map(({ name, text }) => (
            <li key={keyOf(name)} className="max-w-prose">
              <strong className="text-text font-semibold">
                <RichText text={name} />.
              </strong>{' '}
              <RichText text={text} />
            </li>
          ))}
        </ul>
      </Block>
      <Block id="tidy" title={tidy.title}>
        <PointList items={tidy.items} />
        <p className={cx(TEXT, 'mt-4')}>
          <RichText text={tidy.limits} />
        </p>
        <p className="text-muted flex flex-wrap items-baseline gap-x-8">
          <span className="mt-4">
            <RichText text={tidy.see} />
          </span>
          {tidy.rules.map(({ name, target }) => (
            <GuideLink key={name} locale={locale} target={target} className={LINK}>
              <bdi>{name}</bdi>
            </GuideLink>
          ))}
        </p>
      </Block>
      <Block id="existing" title={existing.title}>
        <Paragraphs items={[existing.text]} />
        <p className={cx(TEXT, 'mt-4')}>
          <RichText text={existing.messy} />{' '}
          <GuideLink
            locale={locale}
            target={existing.refactor}
            className="text-text underline underline-offset-4"
          >
            {existing.messyLink}
          </GuideLink>
        </p>
      </Block>
      <Block id="install" tone="act" title={terminal.title} lead={terminal.lead}>
        <Commands commands={terminal.commands} tone="act" />
        <Paragraphs items={[terminal.needs, terminal.note]} />
      </Block>
      <Block id="safe" title={safe.title}>
        <Paragraphs items={safe.paragraphs} />
        <Commands commands={safe.commands} />
      </Block>
      <Block id="setup" title={setup.title} lead={setup.lead}>
        <ul className="guide-dots text-muted mb-6">
          {setup.kinds.map((kind) => (
            <li key={keyOf(kind)} className="max-w-prose py-1.5">
              <RichText text={kind} />
            </li>
          ))}
        </ul>
        <Paragraphs items={[setup.scope, setup.keep, setup.detects]} />
        <div className="my-6">
          <TermRows
            rows={setup.writes.map(({ path, text }) => ({
              key: path,
              term: (
                <code dir="ltr" className="font-mono text-sm">
                  {path}
                </code>
              ),
              text: <RichText text={text} />,
            }))}
          />
        </div>
        <Paragraphs items={[...setup.approval, setup.own]} />
      </Block>
      <Block id="backend" title={backend.title}>
        <Paragraphs items={[backend.text, backend.auth]} />
      </Block>
      <Block id="checks" title={checks.title} lead={checks.lead}>
        <PointList items={checks.items} />
        <p className={cx(TEXT, 'mt-4')}>
          <RichText text={checks.limits} />
        </p>
        <GuideLink locale={locale} target={checks.page} className={LINK}>
          {t('developers.checks')}
        </GuideLink>
      </Block>
      <Block id="more" title={more.title}>
        <Paragraphs items={more.paragraphs} />
        <p className="flex flex-wrap gap-x-8">
          <GuideLink locale={locale} target={more.modes} className={LINK}>
            {t('developers.modes')}
          </GuideLink>
          <GuideLink locale={locale} target={more.settings} className={LINK}>
            {t('developers.settings')}
          </GuideLink>
          <GuideLink locale={locale} target={more.changelog} className={LINK}>
            {t('developers.changelog')}
          </GuideLink>
          <a href={more.readmeUrl} className={LINK}>
            {t('developers.readme')}
          </a>
          <a href={more.examplesUrl} className={LINK}>
            {t('developers.examples')}
          </a>
        </p>
      </Block>
    </GuideFrame>
  );
}
