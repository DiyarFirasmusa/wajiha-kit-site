import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function DevelopersPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('developers.metaTitle')} lead={t('developers.metaDescription')} />;
}
