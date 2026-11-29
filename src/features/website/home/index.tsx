import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function HomePage() {
  const { t } = useTranslation();
  return <PageHeader title={t('home.metaTitle')} lead={t('home.metaDescription')} />;
}
