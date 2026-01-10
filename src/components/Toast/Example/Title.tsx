import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  useToast,
  Button,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { TitleToastCode } from './Code/TitleToastCode';

export const TitleToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  const { success, error } = useToast();
  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Toast with Title
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <TitleToastCode />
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
                success('User profile updated successfully', {
                  title: 'Profile Updated',
                })
              }
              color="success"
            >
              Success with Title
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                error('Failed to save changes to database', {
                  title: 'Save Failed',
                })
              }
              color="danger"
            >
              Error with Title
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
