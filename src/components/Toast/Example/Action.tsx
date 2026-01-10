import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  useToast,
  Button,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { ActionToastCode } from './Code/ActionToastCode';

export const ActionToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const { info } = useToast();
  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Toast with Actions
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <ActionToastCode />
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
                info('Your changes have been saved', {
                  title: 'Changes Saved',
                  action: (
                    <div className="flex gap-2">
                      <Button
                        disableAnimation
                        size="xs"
                        variant="light"
                        color="primary"
                      >
                        Undo
                      </Button>
                      <Button
                        disableAnimation
                        size="xs"
                        variant="bordered"
                        color="primary"
                      >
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
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
