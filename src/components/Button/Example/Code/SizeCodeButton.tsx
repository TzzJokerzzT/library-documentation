import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const SizeCodeButton = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Size Button">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  return (
    <Button size="xs">Size XS</Button>
    <Button size="sm">Size SM</Button>
    <Button size="md">Size MD</Button>
    <Button size="lg">Size LG</Button>
    <Button size="xl">Size XL</Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
