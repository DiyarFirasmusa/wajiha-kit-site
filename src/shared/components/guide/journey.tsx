import type { JourneySteps } from '@/content/guide-types';

/** The way from an idea to a project, step by step (getJourney), as the live site's .journey. */
export function Journey({ steps }: { steps: JourneySteps }) {
  return (
    <ol className="journey">
      {steps.map(({ who, what }) => (
        <li key={what}>
          <strong>{who}</strong>
          <p>{what}</p>
        </li>
      ))}
    </ol>
  );
}
