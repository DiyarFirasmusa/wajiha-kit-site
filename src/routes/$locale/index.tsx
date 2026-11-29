import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/features/website/home';
import { homeHead } from '@/features/website/home/home-head';

export const Route = createFileRoute('/$locale/')({
  head: ({ params }) => homeHead(params.locale),
  component: HomeRoute,
});

function HomeRoute() {
  const { locale } = Route.useParams();
  return <HomePage locale={locale} />;
}
