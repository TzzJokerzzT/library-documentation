import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const ClickAnimationCodeButton = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Click Animation Button">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  return (
    <Button clickAnimation="scale">Scale</Button>
    <Button clickAnimation="bounce">Bounce</Button>
    <Button clickAnimation="ripple">Ripple</Button>
    <Button clickAnimation="press">Press</Button>
    <Button clickAnimation="punch">Punch</Button>
    <Button clickAnimation="wiggle">Wiggle</Button>
    <Button clickAnimation="none">None</Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
