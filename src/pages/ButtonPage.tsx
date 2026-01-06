import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import PagesLayout from '../layout/PageLayout';
import { ButtonExamples } from '../components/Button/ButtonExample';
import { ButtonDoc } from '@/components/Doc/TableDocButton';

function ButtonPage() {
  const { t } = useTranslation();
  useEffect(() => {
    document.title = 'React UI Components | Button Page';

    return () => {
      document.title = 'React UI Components';
    };
  }, []);
  return (
    <PagesLayout
      title={t('components.button.title')}
      description={t('components.button.description')}
    >
      <ButtonExamples />

      <ButtonDoc />
    </PagesLayout>
  );
}

export default ButtonPage;
