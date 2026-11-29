import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function ExamplesPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('examples.metaTitle')} lead={t('examples.metaDescription')} />;
}
