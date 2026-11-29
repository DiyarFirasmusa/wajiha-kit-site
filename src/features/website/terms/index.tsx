import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function TermsPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('terms.metaTitle')} lead={t('terms.metaDescription')} />;
}
