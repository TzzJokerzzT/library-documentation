import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const StatesCodeButton = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="States Button">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  return (
    <Button>Normal</Button>
    <Button disabled>Disabled</Button>
    <Button isLoading>Loading</Button>
    <Button fullWidth className="max-w-xs">
      Full Width
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
