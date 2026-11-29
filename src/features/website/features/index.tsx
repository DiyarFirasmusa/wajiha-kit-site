import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function FeaturesPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('features.metaTitle')} lead={t('features.metaDescription')} />;
}
