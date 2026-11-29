import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function ProjectTypesPage() {
  const { t } = useTranslation();
  return (
    <PageHeader title={t('projectTypes.metaTitle')} lead={t('projectTypes.metaDescription')} />
  );
}
