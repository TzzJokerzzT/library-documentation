import { CardExamples } from '@/components/Card/CardExample';
import PagesLayout from '@/layout/PageLayout';
import { useEffect } from 'react';

function CardPage() {
  useEffect(() => {
    document.title = 'React UI Components | Button Page';

    return () => {
      document.title = 'React UI Components';
    };
  }, []);
  return (
    <PagesLayout
      title="Card Page"
      description="Explore the versatile Button component with various styles, sizes, and functionalities to enhance your user interface."
    >
      <CardExamples />
    </PagesLayout>
  );
}

export default CardPage;
