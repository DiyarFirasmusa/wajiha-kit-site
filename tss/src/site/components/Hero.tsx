import { firstRun } from '../content/home9/chat.ts';
import { floats as fl } from '../content/home9/floats.ts';
import { home } from '../content/home9/home.ts';
import type { Locale } from '../content/types.ts';
import { pageUrl } from '../lib/links.ts';
import { ChatEvent } from './ChatEvent.tsx';
import { ChatWindow } from './ChatWindow.tsx';
import { SectionMark } from './SectionMark.tsx';
import { cx, v } from './util.ts';

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section id="intro" className="hero" data-hero="">
      <div className="column hero-copy">
        <SectionMark
          locale={locale}
          part={-1}
          label={
            locale === 'ar'
              ? 'واجهة · إضافة مجانية لتطبيق Claude'
              : 'Wajiha Kit · a free kit for the Claude app'
          }
        />
        <h1 className="enter">
          {home.title[locale].split(/(?<=\.) /).map((part, i) => (
            <span key={i}>{part}</span>
          ))}
        </h1>
        <p className="hero-lead enter">{home.lead[locale]}</p>
        <div className="hero-phone enter" data-hero-phone="">
          <strong>{home.phoneTitle[locale]}</strong>
          <span>{home.phoneBody[locale]}</span>
          <button type="button" data-share-link="" data-done={home.phoneDone[locale]}>
            {home.phoneCopy[locale]}
          </button>
          <a href="#example">{home.phoneOr[locale]}</a>
        </div>
        <p className="hero-actions enter">
          <a className="hero-start" href="#install">
            {home.start[locale]}
          </a>
          <a href="#example">{home.see[locale]}</a>
        </p>
        <ul className="hero-audience enter" aria-label={home.audienceLabel[locale]}>
          {home.audience.map(({ label, to }, i) => (
            <li key={i}>
              <a
                href={
                  to.startsWith('#')
                    ? to
                    : pageUrl(locale, 'developers') + to.replace('developers', '')
                }
              >
                {label[locale]}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="hero-side">
        <div className="hero-proof is-tools" aria-hidden="true">
          <p className="hp-head">
            <i>✓</i>
            {fl.tools.head[locale]}
          </p>
          <ul dir="ltr">
            {fl.tools.rows.map((tool, i) => (
              <li key={i} style={v({ '--i': i })}>
                <span>{tool}</span>
                <b>✓</b>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-proof is-tree" aria-hidden="true">
          <p className="hp-head">
            <i>▣</i>
            {home.proof.project[locale]}
          </p>
          <ul dir="ltr">
            {home.proof.tree.map((line, i) => (
              <li
                key={i}
                className={cx(i === home.proof.tree.length - 1 && 'is-map')}
                style={v({ '--i': i })}
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-proof is-checks" aria-hidden="true">
          <p className="hp-head">
            <i>✓</i>
            {home.proof.checked[locale]}
          </p>
          <ul>
            {home.proof.rows.map(({ name, value }, i) => (
              <li key={i} style={v({ '--i': i })}>
                <span>{name[locale]}</span>
                <b dir="ltr">{value}</b>
              </li>
            ))}
          </ul>
        </div>
        <ChatWindow locale={locale} label={home.example[locale]} live>
          {firstRun.map((event, i) => (
            <ChatEvent key={i} locale={locale} event={event} />
          ))}
        </ChatWindow>
      </div>
    </section>
  );
}
