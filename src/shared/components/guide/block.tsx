import type { ReactNode } from 'react';

export type BlockTone = 'act' | 'get';

interface BlockProps {
  /** The anchor: "On this page" links to it, so give the same id in the page's toc list. */
  id: string;
  title: string;
  lead?: string;
  /** "act": what you do (an orange mark). "get": what the assistant does or gives (a turquoise mark). */
  tone?: BlockTone;
  children?: ReactNode;
}

/** A section of a guide page (.block, as on the live site): its title with a link to itself, a lead, and what it holds. */
export function Block({ id, title, lead, tone, children }: BlockProps) {
  return (
    <section id={id} className="block" data-tone={tone}>
      <h2>
        {title}
        <a className="heading-link" href={`#${id}`} aria-hidden="true" tabIndex={-1}>
          #
        </a>
      </h2>
      {lead === undefined ? null : <p className="block-lead">{lead}</p>}
      {children}
    </section>
  );
}
