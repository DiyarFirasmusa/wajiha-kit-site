import { createFileRoute, redirect } from '@tanstack/react-router';
import { NotFound } from '@/features/fallback/not-found';
import { guideHead, GuideView, loadGuide } from '@/site/guide-route';

// Every Arabic guide page (/ar/docs/, /ar/skills/review/, ...). English lives without a prefix, so /en/... goes there.
export const Route = createFileRoute('/$locale/$')({
  beforeLoad: ({ params }) => {
    if (params.locale === 'en') throw redirect({ href: `/${params._splat ?? ''}`, statusCode: 301 });
  },
  loader: ({ params }) => loadGuide(params._splat ?? ''),
  head: ({ loaderData }) => guideHead('ar', loaderData),
  component: ArabicGuide,
  notFoundComponent: NotFound,
});

function ArabicGuide() {
  return <GuideView locale="ar" data={Route.useLoaderData()} />;
}
