import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function ChecksPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('checks.metaTitle')} lead={t('checks.metaDescription')} />;
}
