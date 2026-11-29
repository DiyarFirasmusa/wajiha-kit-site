import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function RulesPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('rules.metaTitle')} lead={t('rules.metaDescription')} />;
}
