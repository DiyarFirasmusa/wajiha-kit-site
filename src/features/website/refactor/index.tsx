import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function RefactorPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('refactor.metaTitle')} lead={t('refactor.metaDescription')} />;
}
