import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function PrivacyPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('privacy.metaTitle')} lead={t('privacy.metaDescription')} />;
}
