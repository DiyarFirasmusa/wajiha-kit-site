import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function ChangelogPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('changelog.metaTitle')} lead={t('changelog.metaDescription')} />;
}
