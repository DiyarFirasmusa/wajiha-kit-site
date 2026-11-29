import { useTranslation } from 'react-i18next';
import { PageHeader } from '@/shared/components/page-header';

export function SkillsPage() {
  const { t } = useTranslation();
  return <PageHeader title={t('skills.metaTitle')} lead={t('skills.metaDescription')} />;
}
