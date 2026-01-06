import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const HoverAnimationCodeButton = () => {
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
    <Button hoverAnimation="scale">Scale</Button>
    <Button hoverAnimation="lift">Lift</Button>
    <Button hoverAnimation="bounce">Bounce</Button>
    <Button hoverAnimation="pulse">Pulse</Button>
    <Button hoverAnimation="shake">Shake</Button>
    <Button hoverAnimation="rotate">Rotate</Button>
    <Button hoverAnimation="glow">Glow</Button>
    <Button hoverAnimation="none">None</Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
