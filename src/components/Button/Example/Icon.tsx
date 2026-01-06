import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { IconCodeButton } from './Code/IconCodeButton';

export const IconButtons = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Icon Buttons
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <IconCodeButton />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="flex gap-4 flex-wrap">
            <Button startIcon={<span>🚀</span>}>Start Icon</Button>
            <Button endIcon={<span>➡️</span>}>End Icon</Button>
            <Button startIcon={<span>⭐</span>} endIcon={<span>✨</span>}>
              Both Icons
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
