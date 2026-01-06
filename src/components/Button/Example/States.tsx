import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { StatesCodeButton } from './Code/StatesCodeButton';

export const StatesButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        States
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <StatesCodeButton />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="flex gap-4 flex-wrap">
            <Button>Normal</Button>
            <Button disabled>Disabled</Button>
            <Button isLoading>Loading</Button>
            <Button fullWidth className="max-w-xs">
              Full Width
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
