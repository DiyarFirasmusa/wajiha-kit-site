import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function ConfigurationPage() {
  const { t } = useTranslation();
  return (
    <PageHeader title={t('configuration.metaTitle')} lead={t('configuration.metaDescription')} />
  );
}
