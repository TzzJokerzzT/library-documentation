import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  Button,
  FadeContainer,
  useToast,
} from '@lzzjokerzzl/react-ui-components';
import { BasicToastCode } from './Code/BasicToastCode';

export const BasicToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const { toast, success, error, warning, info } = useToast();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Basic Toast Types
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <BasicToastCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="flex gap-4 flex-wrap">
            <Button
              onClick={() => toast('This is a default toast message')}
              color="primary"
              disableAnimation
            >
              Default Toast
            </Button>
            <Button
              onClick={() => success('Operation completed successfully!')}
              color="success"
              disableAnimation
            >
              Success Toast
            </Button>
            <Button
              onClick={() => error('Something went wrong!')}
              color="danger"
              disableAnimation
            >
              Error Toast
            </Button>
            <Button
              onClick={() => warning('Please check your input')}
              color="warning"
              disableAnimation
            >
              Warning Toast
            </Button>
            <Button
              onClick={() => info("Here's some useful information")}
              color="primary"
              variant="bordered"
              disableAnimation
            >
              Info Toast
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
