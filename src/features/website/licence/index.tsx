import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function LicencePage() {
  const { t } = useTranslation();
  return <PageHeader title={t('licence.metaTitle')} lead={t('licence.metaDescription')} />;
}
