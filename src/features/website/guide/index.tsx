import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function GuidePage() {
  const { t } = useTranslation();
  return <PageHeader title={t('guide.metaTitle')} lead={t('guide.metaDescription')} />;
}
