import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const GroupButtonCodeButton = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Group Button">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  return (
      <div>
        <h3 className="text-lg font-medium text-foreground-900 dark:text-foreground-200 mb-2">
          Regular Group
        </h3>
        <ButtonGroup>
          <Button>First</Button>
          <Button>Second</Button>
          <Button>Third</Button>
        </ButtonGroup>
      </div>

      <div>
        <h3 className="text-lg font-medium text-foreground-900 dark:text-foreground-200 mb-2">
          Attached Group
        </h3>
        <ButtonGroup isAttached>
          <Button>First</Button>
          <Button>Second</Button>
          <Button>Third</Button>
        </ButtonGroup>
      </div>

      <div>
        <h3 className="text-lg font-medium text-foreground-900 dark:text-foreground-200 mb-2">
          Outlined Group
        </h3>
        <ButtonGroup variant="outline" color="primary">
          <Button>First</Button>
          <Button>Second</Button>
          <Button>Third</Button>
        </ButtonGroup>
      </div>
    </div>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
