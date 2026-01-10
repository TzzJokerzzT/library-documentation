import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const PersistentToastCode = () => {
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
        error("This toast won't auto-dismiss", { duration: 0 })
      }
      color="danger"
    >
      Persistent Toast
    </Button>
    <Button
      onClick={() =>
        success("Auto-dismiss in 10 seconds", { duration: 10000 })
      }
      color="success"
    >
      Long Duration
    </Button>
    <Button
      onClick={() =>
        warning("Quick dismiss in 1 second", { duration: 1000 })
      }
      color="warning"
    >
      Short Duration
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
