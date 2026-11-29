import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function GetStartedPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('getStarted.metaTitle')} lead={t('getStarted.metaDescription')} />;
}
