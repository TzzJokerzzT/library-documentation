import { TableExample } from '@/components/Table/TableExample';
import { useEffect } from 'react';
import PagesLayout from '../layout/PageLayout';

function ButtonPage() {
  useEffect(() => {
    document.title = 'React UI Components | Table Page';

    return () => {
      document.title = 'React UI Components';
    };
  }, []);
  return (
    <PagesLayout
      title="Table"
      description="Explore the versatile Table component with various styles, sizes, and functionalities to enhance your user interface."
    >
      <TableExample />
    </PagesLayout>
  );
}

export default ButtonPage;
