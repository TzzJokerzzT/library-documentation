import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const IconCodeButton = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Icon Button">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  return (
    <Button startIcon={<span>🚀</span>}>Start Icon</Button>
    <Button endIcon={<span>➡️</span>}>End Icon</Button>
    <Button startIcon={<span>⭐</span>} endIcon={<span>✨</span>}>
      Both Icons
    </Button>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
