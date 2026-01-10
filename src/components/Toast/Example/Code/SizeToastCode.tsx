import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const SizeToastCode = () => {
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
      disableAnimation
      onClick={() => info('Small size toast', { size: 'sm' })}
      size="sm"
    >
      Small
    </Button>
    <Button
      disableAnimation
      onClick={() => info('Medium size toast', { size: 'md' })}
      size="md"
    >
      Medium
    </Button>
    <Button
      disableAnimation
      onClick={() => info('Large size toast', { size: 'lg' })}
      size="lg"
    >
      Large
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
