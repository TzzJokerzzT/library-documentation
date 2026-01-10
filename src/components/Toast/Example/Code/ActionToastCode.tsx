import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const ActionToastCode = () => {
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
        info('Your changes have been saved', {
          title: 'Changes Saved',
          action: (
            <div className="flex gap-2">
              <Button size="xs" variant="light" color="primary">
                Undo
              </Button>
              <Button size="xs" variant="bordered" color="primary">
                View
              </Button>
            </div>
          ),
          duration: 0,
        })
      }
      color="primary"
    >
      Toast with Actions
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
