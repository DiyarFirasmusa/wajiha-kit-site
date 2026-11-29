import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function QuestionsPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('questions.metaTitle')} lead={t('questions.metaDescription')} />;
}
