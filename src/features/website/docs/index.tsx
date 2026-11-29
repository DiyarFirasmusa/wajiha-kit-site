import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function DocsPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('docs.metaTitle')} lead={t('docs.metaDescription')} />;
}
