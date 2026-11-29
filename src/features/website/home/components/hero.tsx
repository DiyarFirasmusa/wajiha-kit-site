import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Locale } from '@/shared/lib/i18n/languages';
import { cx } from '@/shared/utils/cx';
import type { RunEvent } from '../hooks/run-frames';
import { useAlive } from '../hooks/use-alive';
import { useCopy } from '../hooks/use-copy';
import { useRun } from '../hooks/use-run';
import { useRunEvents } from '../hooks/use-run-events';
import { HeroChat } from './hero-chat';
import { HeroProofs } from './hero-proof';
import { SectionMark } from './section-mark';

/**
 * The opening part (the live site's Hero): the title, who it is for, and the opening console playing a first run,
 * with the cards it leaves behind. While the run plays, the side carries the live site's is-run and saw-* classes,
 * so each card shows once the run has reached it.
 */
export function Hero({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  const events = useRunEvents();
  const { ref, alive, still } = useAlive<HTMLElement>({ rest: false, threshold: 0.3 });
  const [paused, setPaused] = useState(false);
  const run = useRun(events, alive && !paused, still);
  const share = useCopy();
  const seen = (kind: RunEvent['kind'], show?: string): boolean => {
    const index = events.findIndex(
      (event) =>
        event.kind === kind && (show === undefined || ('show' in event && event.show === show)),
    );
    return index >= 0 && run.frame.shown > index;
  };
  const playing = run.playing;

  return (
    <section
      ref={ref}
      id="intro"
      className="hero"
      data-hero=""
      data-alive={alive && !paused ? '' : undefined}
    >
      <div className="column hero-copy">
        <SectionMark label={t('home.heroMark')} n={0} of={4} />
        <h1 className="enter">
          <span>{t('home.heroTitle')}</span>
        </h1>
        <p className="hero-lead enter">{t('home.heroLead')}</p>
        <div className="hero-phone enter">
          <strong>{t('home.phoneTitle')}</strong>
          <span>{t('home.phoneBody')}</span>
          <button
            type="button"
            onClick={() => {
              void share.copy(window.location.href);
            }}
          >
            {share.status === 'done' ? t('home.phoneDone') : t('home.phoneCopy')}
          </button>
          <a href="#example">{t('home.phoneOr')}</a>
          <output className="sr-only">{share.status === 'done' ? t('home.phoneDone') : ''}</output>
        </div>
        <p className="hero-actions enter">
          <a className="hero-start" href="#install">
            {t('home.heroStart')}
          </a>
          <a href="#example">{t('home.heroSee')}</a>
        </p>
        <ul className="hero-audience enter" aria-label={t('home.audienceLabel')}>
          <li>
            <Link to="/$locale/developers" params={{ locale }} hash="who">
              {t('home.audienceAi')}
            </Link>
          </li>
          <li>
            <Link to="/$locale/developers" params={{ locale }} hash="backend">
              {t('home.audienceBackend')}
            </Link>
          </li>
        </ul>
      </div>
      <div
        className={cx(
          'hero-side',
          playing && 'is-run',
          playing && seen('tool') && 'saw-tool',
          playing && seen('visual', 'plan') && 'saw-plan',
          playing && seen('visual', 'build') && 'saw-build',
          playing && seen('ready') && 'saw-ready',
        )}
      >
        <HeroProofs />
        <HeroChat
          events={events}
          frame={run.frame}
          playing={playing}
          still={still}
          seconds={run.seconds}
          restarted={run.restarted}
          paused={paused}
          onPause={() => setPaused((value) => !value)}
        />
      </div>
    </section>
  );
}
