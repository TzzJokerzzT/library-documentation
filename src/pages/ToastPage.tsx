import { TableDocToast } from '@/components/Doc/TableDocToast';
import { ToastExample } from '@/components/Toast/ToastExample';
import PagesLayout from '@/layout/PageLayout';
import { useEffect } from 'react';

function ToastPage() {
  useEffect(() => {
    document.title = 'React UI Components | Toast Page';

    return () => {
      document.title = 'React UI Components';
    };
  }, []);
  return (
    <PagesLayout
      title="Toast Page"
      description="Explore the versatile Toast component with various styles, sizes, and functionalities to enhance your user interface."
    >
      <ToastExample />

      <TableDocToast />
    </PagesLayout>
  );
}

export default ToastPage;
