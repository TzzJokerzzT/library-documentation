import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const TitleToastCode = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Toast with Title">
        {`import { Toast, useToast } from '@lzzjokerzzl/react-ui-components';

export const Toast = () => {
  const { success, error } = useToast();

  return (
    <Button
      onClick={() =>
        success('User profile updated successfully', {
          title: 'Profile Updated',
        })
      }
      color="success"
    >
      Success with Title
    </Button>
    <Button
      onClick={() =>
        error('Failed to save changes to database', {
          title: 'Save Failed',
        })
      }
      color="danger"
    >
      Error with Title
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
