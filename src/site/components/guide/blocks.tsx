// The guide's small building blocks, as the Astro site's components/guide/*.astro and CommandBox.astro drew them.
import { createContext, Fragment, useContext, type ReactNode } from 'react';
import { journey } from '../../content/guide/concepts.ts';
import { PAGES, SECTIONS } from '../../content/guide/pages.ts';
import { t } from '../../content/guide/text.ts';
import { ui } from '../../content/guide/ui.ts';
import type { Copy, Locale } from '../../content/types.ts';
import { pageUrl } from '../../lib/links.ts';
import { verdicts } from '../../lib/verdicts.ts';
import { cx } from '../util.ts';

/** The anchor of a section: given, or made from its title, so every section is in "On this page". */
const anchorOf = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[⁦-⁩‎‏]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');

/** A section of a guide page: its title (with its own link), a lead, and what it holds. */
export function Block({
  title,
  id,
  lead,
  tone,
  children,
}: {
  title: string;
  id?: string;
  lead?: string;
  tone?: 'act' | 'get';
  children?: ReactNode;
}) {
  const anchor = id ?? anchorOf(title);
  return (
    <section id={anchor} className="block" data-tone={tone}>
      <h2>
        {title}
        <a className="heading-link" href={`#${anchor}`} aria-hidden="true" tabIndex={-1}>
          #
        </a>
      </h2>
      {lead && <p className="block-lead">{lead}</p>}
      {children}
    </section>
  );
}

/** The HTML of the kit's files a page shows, loaded by its route (loadReferences) and handed down. */
export const References = createContext<Record<string, string>>({});

/** One of the kit's files, folded: its text as the assistant reads it. */
export function Source({
  locale,
  file,
  label,
  name,
}: {
  locale: Locale;
  file: string;
  label?: string;
  name?: string;
}) {
  const html = useContext(References)[file];
  if (html === undefined) {
    throw new Error(`The page did not load the text of ${file}.`);
  }
  return (
    <details className="fold">
      <summary>
        <span>{label ?? t('Show the whole file', 'اعرض الملف كله')[locale]}</span>
        {name && <code dir="ltr">{name}</code>}
      </summary>
      <div className="source-doc" lang="en" dir="ltr" dangerouslySetInnerHTML={{ __html: html }} />
    </details>
  );
}

/** Every detail page ends its words the same way: the files the assistant reads, folded, then one link to the original. */
export function SourceBlock({
  locale,
  href,
  lead,
  children,
}: {
  locale: Locale;
  href: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <Block id="source" title={ui.theSource[locale]} lead={lead ?? ui.sourceLead[locale]}>
      <div className="folds">{children}</div>
      <a className="source-link" href={href}>
        {ui.onGitHub[locale]}
      </a>
    </Block>
  );
}

/** A sentence you type to Claude. */
export function Prompt({ text }: { text: string }) {
  return (
    <p className="prompt">
      <span aria-hidden="true">›</span>
      <bdi dir="auto">{text}</bdi>
    </p>
  );
}

/** "In short": what each line answers, and the answer. Rows without words are left out. */
export function InShort({
  locale,
  rows,
  lead,
  children,
}: {
  locale: Locale;
  rows: [label: string, text: string | undefined][];
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <Block id="about" title={ui.inShort[locale]} lead={lead}>
      <dl className="about">
        {rows
          .filter(([, text]) => text)
          .map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
      </dl>
      {children}
    </Block>
  );
}

/** The way from an idea to a project, step by step. */
export function Journey({ locale }: { locale: Locale }) {
  return (
    <ol className="journey">
      {journey.map(({ who, what }, i) => (
        <li key={i}>
          <strong>{who[locale]}</strong>
          <p>{what[locale]}</p>
        </li>
      ))}
    </ol>
  );
}

const basics = {
  difference: t('How is a specialist different from a skill?', 'ما الفرق بين المختص والمهارة؟'),
  skill: t(
    'A skill is knowledge. The same assistant reads the steps and does the job itself.',
    'المهارة معرفة. المساعد نفسه يقرأ الخطوات وينفذ العمل.',
  ),
  agent: t(
    'A specialist is a worker (Claude Code calls it an agent). A separate assistant does the job without seeing the conversation, which is why its review is honest.',
    'المختص عامل مستقل (وتسميه ⁦Claude Code⁩ «وكيلا»). مساعد منفصل ينفذ العمل دون أن يرى المحادثة، ولهذا تكون مراجعته صادقة.',
  ),
  start: t('How a specialist starts', 'كيف يبدأ المختص'),
  ways: [
    t(
      'By itself: frontend-reviewer is asked to start after the final check passes.',
      'تلقائيا: يُطلب من frontend-reviewer أن يبدأ بعد أن ينجح الفحص الأخير.',
    ),
    t(
      'Through a skill: review starts a reviewer for you.',
      'من مهارة: مهارة review تطلق مراجعا لك.',
    ),
    t('By asking: name the specialist in your sentence.', 'بطلب منك: اذكر اسم المختص في جملتك.'),
  ],
};

/** What a specialist is, and how one starts. */
export function AgentBasics({ locale }: { locale: Locale }) {
  return (
    <>
      <Block id="difference" title={basics.difference[locale]}>
        <div className="pair">
          <p>{basics.skill[locale]}</p>
          <p>{basics.agent[locale]}</p>
        </div>
      </Block>
      <Block id="start" title={basics.start[locale]}>
        <ul className="plain">
          {basics.ways.map((way, i) => (
            <li key={i}>{way[locale]}</li>
          ))}
        </ul>
      </Block>
    </>
  );
}

/** Every page of the guide, by section. */
export function PageIndex({ locale }: { locale: Locale }) {
  return (
    <div className="page-index">
      {SECTIONS.map(({ title, pages }, i) => (
        <div key={i}>
          <h3>{title[locale]}</h3>
          <ul>
            {pages.map((id) => (
              <li key={id}>
                <a href={pageUrl(locale, id)}>
                  <strong>{PAGES[id].name[locale]}</strong>
                  <span>{PAGES[id].lead[locale]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const isolates = new RegExp('[⁦⁩]', 'g');

/** A command (or a message of words and commands) with its copy button (client/copy-button.ts). */
export function CommandBox({
  command,
  install,
  message = false,
}: {
  command: string;
  install: Copy['install'];
  message?: boolean;
}) {
  const lines = message
    ? command.split(String.fromCharCode(10)).map((line) => {
        const text = line.replace(isolates, '');
        return {
          text: text.startsWith('claude plugin') ? text : line,
          command: text.startsWith('claude plugin'),
        };
      })
    : [];
  return (
    <div className={cx('command', message && 'is-message')} dir={message ? 'auto' : 'ltr'}>
      {message ? (
        <code>
          {lines.map(({ text, command: isCommand }, i) =>
            isCommand ? (
              <span key={i} className="msg-command" dir="ltr">
                {text.split(' ').map((word, k) => (
                  <Fragment key={k}>
                    {k > 0 && ' '}
                    <span className="tok">{word}</span>
                  </Fragment>
                ))}
              </span>
            ) : (
              <span key={i} className="msg-line">
                {text}
              </span>
            ),
          )}
        </code>
      ) : (
        <code>{command}</code>
      )}
      <button
        type="button"
        data-copy={command}
        data-label={install.copy}
        data-done={install.copied}
        data-failed={install.failed}
        aria-label={`${install.copy}: ${command.length > 48 ? `${command.slice(0, 48)}…` : command}`}
      >
        <span aria-hidden="true" data-status="">
          {install.copy}
        </span>
      </button>
      <span className="sr-only" role="status" data-announce="" />
    </div>
  );
}

/** Try the safety check: each command's real answer from the shipped guard (client/gate.ts plays it). */
export function GateDemo({ gate }: { gate: Copy['gate'] }) {
  return (
    <>
      <div className="gate-demo" data-gate="">
        <ul className="gate-commands" aria-label={gate.commands}>
          {verdicts.map(({ id, command, denied, reason }) => (
            <li key={id}>
              <button
                type="button"
                dir="ltr"
                aria-pressed="false"
                data-verdict={denied ? 'deny' : 'allow'}
                data-reason={reason || gate.quiet}
                data-note={gate.notes[id]}
              >
                <code>{command}</code>
              </button>
            </li>
          ))}
        </ul>
        <div
          className="gate-output"
          role="status"
          data-output=""
          data-denied={gate.denied}
          data-allowed={gate.allowed}
        >
          <p className="gate-title" data-title="">
            {gate.waiting}
          </p>
          <p className="gate-reason" dir="auto" data-reason="" />
          <p data-note="" />
        </div>
      </div>
      <p className="note">{gate.after}</p>
    </>
  );
}
