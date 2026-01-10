import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const BasicToastCode = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Basic Toast">
        {`import { Toast, useToast } from '@lzzjokerzzl/react-ui-components';

export const Toast = () => {
  const { toast, success, error, warning, info } = useToast();

  return (
    <Button
      onClick={() => toast('This is a default toast message')}
      color="primary"
      disableAnimation
    >
      Default Toast
    </Button>
    <Button
      onClick={() => success('Operation completed successfully!')}
      color="success"
      disableAnimation
    >
      Success Toast
    </Button>
    <Button
      onClick={() => error('Something went wrong!')}
      color="danger"
      disableAnimation
    >
      Error Toast
    </Button>
    <Button
      onClick={() => warning('Please check your input')}
      color="warning"
      disableAnimation
    >
      Warning Toast
    </Button>
    <Button
      onClick={() => info("Here's some useful information")}
      color="primary"
      variant="bordered"
      disableAnimation
    >
      Info Toast
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
