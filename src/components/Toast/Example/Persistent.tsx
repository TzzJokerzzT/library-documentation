import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  useToast,
  Button,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { PersistentToastCode } from './Code/PersistentToastCode';

export const PersistentToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const { success, error, warning } = useToast();
  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Persistent & Custom Duration
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <PersistentToastCode />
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
              disableAnimation
              onClick={() =>
                error("This toast won't auto-dismiss", { duration: 0 })
              }
              color="danger"
            >
              Persistent Toast
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                success('Auto-dismiss in 10 seconds', { duration: 10000 })
              }
              color="success"
            >
              Long Duration
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                warning('Quick dismiss in 1 second', { duration: 1000 })
              }
              color="warning"
            >
              Short Duration
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
