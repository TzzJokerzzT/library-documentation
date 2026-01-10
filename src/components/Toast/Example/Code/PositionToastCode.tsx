import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const PositionToastCode = () => {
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
      onClick={() => info('Top left position', { position: 'top-left' })}
      size="sm"
    >
      Top Left
    </Button>
    <Button
      onClick={() => info('Top center position', { position: 'top' })}
      size="sm"
    >
      Top Center
    </Button>
    <Button
      onClick={() => info('Top right position', { position: 'top-right' })}
      size="sm"
    >
      Top Right
    </Button>
    <Button
      onClick={() =>
        info('Bottom left position', { position: 'bottom-left' })
      }
      size="sm"
    >
      Bottom Left
    </Button>
    <Button
      onClick={() => info('Bottom center position', { position: 'bottom' })}
      size="sm"
    >
      Bottom Center
    </Button>
    <Button
      onClick={() =>
        info('Bottom right position', { position: 'bottom-right' })
      }
      size="sm"
    >
      Bottom Right
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
