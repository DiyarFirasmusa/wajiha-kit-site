import { createFileRoute, redirect } from '@tanstack/react-router';
import { HomePage } from '@/site/components/HomePage';
import { content } from '@/site/content/index';
import { pageHead } from '@/site/head';
import homeCss from '@/site/styles/entry-home.css?url';

// "/ar/" is the Arabic home page; English lives at "/", so "/en/" goes there.
export const Route = createFileRoute('/$locale/')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'en') {
      throw redirect({ to: '/', statusCode: 301 });
    }
  },
  head: () => {
    const head = pageHead(
      'ar',
      { kind: 'home' },
      content.ar.meta.title,
      content.ar.meta.description,
    );
    return { ...head, links: [{ rel: 'stylesheet', href: homeCss }, ...head.links] };
  },
  component: ArabicHome,
});

function ArabicHome() {
  return <HomePage locale="ar" path="/ar/" />;
}
