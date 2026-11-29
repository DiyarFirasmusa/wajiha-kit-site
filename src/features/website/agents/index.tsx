import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function AgentsPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('agents.metaTitle')} lead={t('agents.metaDescription')} />;
}
