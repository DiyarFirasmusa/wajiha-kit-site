import { createFileRoute } from '@tanstack/react-router';
import { guideHead, GuideView, loadGuide } from '@/site/guide-route';

// Every English guide page (/docs/, /skills/review/, ...): English has no prefix, as on the Astro site. An address
// that names no page throws notFound(), so __root.tsx gives it a title and `noindex` like every failed page.
export const Route = createFileRoute('/$')({
  loader: ({ params }) => loadGuide(params._splat ?? ''),
  head: ({ loaderData }) => guideHead('en', loaderData),
  component: EnglishGuide,
});

function EnglishGuide() {
  return <GuideView locale="en" data={Route.useLoaderData()} />;
}
