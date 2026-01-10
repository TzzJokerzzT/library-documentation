import { CardExamples } from '@/components/Card/CardExample';
import { TableDocCard } from '@/components/Doc/TableDocCard';
import PagesLayout from '@/layout/PageLayout';
import { useEffect } from 'react';

function CardPage() {
  useEffect(() => {
    document.title = 'React UI Components | Card Page';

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

      <TableDocCard />
    </PagesLayout>
  );
}

export default CardPage;
