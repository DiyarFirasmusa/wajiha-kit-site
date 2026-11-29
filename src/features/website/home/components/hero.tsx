import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { buttonPrimary } from '@/shared/components/button-styles';
import { Container } from '@/shared/components/container';
import type { Locale } from '@/shared/lib/i18n/languages';
import { cx } from '@/shared/utils/cx';
import type { RunEvent } from '../hooks/run-frames';
import { useAlive } from '../hooks/use-alive';
import { useCopy } from '../hooks/use-copy';
import { useRun } from '../hooks/use-run';
import { useRunEvents } from '../hooks/use-run-events';
import { FloatCard } from './float-card';
import { HeroChat } from './hero-chat';
import { HeroProof } from './hero-proof';
import { SectionMark } from './section-mark';

const outline =
  'inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium text-text transition-colors hover:border-accent';

/** The opening part: the title with its shine, who it is for, and the opening console playing a first run. */
export function Hero({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  const events = useRunEvents();
  const { ref, alive, still } = useAlive<HTMLElement>({ rest: false, threshold: 0.3 });
  const [paused, setPaused] = useState(false);
  const run = useRun(events, alive && !paused, still);
  const share = useCopy();
  const seenAt = (kind: RunEvent['kind'], show?: string): boolean => {
    const index = events.findIndex(
      (event) =>
        event.kind === kind && (show === undefined || ('show' in event && event.show === show)),
    );
    return index >= 0 && run.frame.shown > index;
  };

  return (
    <section
      ref={ref}
      id="intro"
      className="home-part py-section overflow-x-clip"
      data-alive={alive && !paused ? '' : undefined}
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionMark label={t('home.heroMark')} />
          <h1 className="home-title text-4xl font-bold">
            <span className="home-title-text">{t('home.heroTitle')}</span>
          </h1>
          <p className="text-muted mt-6 max-w-xl text-lg">{t('home.heroLead')}</p>

          <div className="border-border bg-surface mt-6 flex flex-col gap-2 rounded-md border p-4 text-sm md:hidden">
            <strong className="text-text">{t('home.phoneTitle')}</strong>
            <span className="text-muted">{t('home.phoneBody')}</span>
            <button
              type="button"
              className={cx(buttonPrimary, 'mt-1')}
              onClick={() => {
                void share.copy(window.location.href);
              }}
            >
              {share.status === 'done' ? t('home.phoneDone') : t('home.phoneCopy')}
            </button>
            <a href="#example" className="text-accent inline-flex min-h-11 items-center underline">
              {t('home.phoneOr')}
            </a>
            <output className="sr-only">
              {share.status === 'done' ? t('home.phoneDone') : ''}
            </output>
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#install" className={buttonPrimary}>
              {t('home.heroStart')}
            </a>
            <a
              href="#example"
              className="text-text decoration-border hover:decoration-accent inline-flex min-h-11 items-center font-medium underline decoration-2 underline-offset-8"
            >
              {t('home.heroSee')}
            </a>
          </p>
          <ul className="mt-5 flex flex-wrap gap-3" aria-label={t('home.audienceLabel')}>
            <li>
              <Link to="/$locale/developers" params={{ locale }} hash="who" className={outline}>
                {t('home.audienceAi')}
              </Link>
            </li>
            <li>
              <Link to="/$locale/developers" params={{ locale }} hash="backend" className={outline}>
                {t('home.audienceBackend')}
              </Link>
            </li>
          </ul>
        </div>

        <div className="relative">
          <FloatCard
            className="-inset-s-16 top-20"
            shown={seenAt('tool')}
            icon="✓"
            title={t('home.toolsHead')}
          >
            <HeroProof kind="tools" />
          </FloatCard>
          <FloatCard
            className="-inset-s-20 bottom-28"
            shown={seenAt('visual', 'build')}
            icon="▣"
            title={t('home.proofProject')}
          >
            <HeroProof kind="tree" />
          </FloatCard>
          <FloatCard
            className="-inset-e-4 -bottom-6"
            shown={seenAt('ready')}
            icon="✓"
            title={t('home.proofChecked')}
          >
            <HeroProof kind="checks" />
          </FloatCard>
          <HeroChat
            events={events}
            frame={run.frame}
            playing={run.playing}
            seconds={run.seconds}
            restarted={run.restarted}
            paused={paused}
            onPause={() => setPaused((value) => !value)}
          />
        </div>
      </Container>
    </section>
  );
}
