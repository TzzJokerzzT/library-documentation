import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const CombinedAnimationCodeButton = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Hover Animation Button">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  return (
        <Button hoverAnimation="bounce" clickAnimation="punch">
          Bounce + Punch
        </Button>
        <Button hoverAnimation="lift" clickAnimation="scale">
          Lift + Scale
        </Button>
        <Button hoverAnimation="shake" clickAnimation="wiggle">
          Shake + Wiggle
        </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
