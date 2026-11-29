import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/features/website/home';
import { homeHead } from '@/features/website/home/home-head';
import { loadPageText } from '@/shared/lib/i18n/page-text';

export const Route = createFileRoute('/$locale/')({
  // The page's own text, in its language, before it renders (src/shared/lib/i18n/page-text.ts).
  beforeLoad: ({ params, context }) => loadPageText('website/home', params.locale, context.i18n),
  head: ({ params }) => homeHead(params.locale),
  component: HomeRoute,
});

function HomeRoute() {
  const { locale } = Route.useParams();
  return <HomePage locale={locale} />;
}
