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

/** A section of a guide page: its title (with a link to itself), a lead, and what it holds. */
export function Block({ id, title, lead, tone, children }: BlockProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      className="group/block border-border scroll-mt-24 py-10 [section+&]:border-t"
    >
      <h2 className="guide-h2 text-text mb-5 w-fit text-2xl">
        {title}
        <a
          href={`#${id}`}
          aria-hidden="true"
          tabIndex={-1}
          className="text-faint text-base no-underline opacity-0 transition-opacity group-hover/block:opacity-100"
        >
          #
        </a>
      </h2>
      {lead === undefined ? null : <p className="text-muted -mt-2 mb-6 max-w-prose">{lead}</p>}
      {children}
    </section>
  );
}
