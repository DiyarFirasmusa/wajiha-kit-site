import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/site/components/HomePage';
import { content } from '@/site/content/index';
import { pageHead } from '@/site/head';
import homeCss from '@/site/styles/entry-home.css?url';

// The English home page lives at "/" (Arabic at "/ar/"), as on the Astro site, so no address changes.
export const Route = createFileRoute('/')({
  head: () => {
    const head = pageHead(
      'en',
      { kind: 'home' },
      content.en.meta.title,
      content.en.meta.description,
    );
    return { ...head, links: [{ rel: 'stylesheet', href: homeCss }, ...head.links] };
  },
  component: EnglishHome,
});

function EnglishHome() {
  return <HomePage locale="en" path="/" />;
}
