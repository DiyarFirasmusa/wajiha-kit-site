import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function ModesPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('modes.metaTitle')} lead={t('modes.metaDescription')} />;
}
