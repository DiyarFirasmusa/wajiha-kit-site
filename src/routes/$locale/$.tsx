import { createFileRoute, redirect } from '@tanstack/react-router';
import { GuideView } from '@/site/components/GuideView';
import { NotFound } from '@/site/components/NotFound';
import { guideHead, loadGuide } from '@/site/guide-load';

// Every Arabic guide page (/ar/docs/, /ar/skills/review/, ...). English lives without a prefix, so /en/... goes there.
export const Route = createFileRoute('/$locale/$')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'en') {
      throw redirect({ href: `/${params._splat ?? ''}`, statusCode: 301 });
    }
  },
  loader: ({ params }) => loadGuide('ar', params._splat ?? ''),
  head: ({ loaderData }) => guideHead('ar', loaderData),
  component: ArabicGuide,
  notFoundComponent: NotFound,
});

function ArabicGuide() {
  return <GuideView locale="ar" data={Route.useLoaderData()} />;
}
