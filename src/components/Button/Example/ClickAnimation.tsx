import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { clickEffects } from '../data';
import { ClickAnimationCodeButton } from './Code/ClickAnimationCodeButton';

export const ClickAnimationButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Click Animations
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <ClickAnimationCodeButton />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {clickEffects.map((animation) => (
              <div
                key={animation}
                className="text-center p-4 text-foreground-900 dark:text-foreground-200"
              >
                <Button
                  clickAnimation={animation}
                  color="primary"
                  className="mb-2 w-full"
                >
                  {animation.charAt(0).toUpperCase() + animation.slice(1)}
                </Button>
                <p className="text-xs text-foreground-900 dark:text-foreground-200 capitalize">
                  hover: {animation}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-foreground-900 dark:text-foreground-200 mt-3 p-3">
            <strong>💡 Click each button</strong> to see different animation
            effects. Animations are triggered on click and automatically reset
            after 300ms.
          </p>
        </FadeContainer>
      )}
    </section>
  );
};
