import type { JourneySteps } from '@/content/guide-types';

/** The way from an idea to a project, step by step (getJourney). */
export function Journey({ steps }: { steps: JourneySteps }) {
  return (
    <ol className="guide-numbered space-y-5">
      {steps.map(({ who, what }) => (
        <li key={what} className="max-w-prose">
          <strong className="text-text block">{who}</strong>
          <p className="text-muted">{what}</p>
        </li>
      ))}
    </ol>
  );
}
