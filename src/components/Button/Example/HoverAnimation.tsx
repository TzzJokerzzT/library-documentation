import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { effects } from '../data';
import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { HoverAnimationCodeButton } from './Code/HoverAnimationCodeButton';

export const HoverAnimationButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Hover Animations
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <HoverAnimationCodeButton />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {effects.map((animation) => (
              <div
                key={animation}
                className="text-center p-4 text-foreground-900 dark:text-foreground-200"
              >
                <Button
                  hoverAnimation={animation}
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

          <p className="text-sm mt-3 text-foreground-900 dark:text-foreground-200 p-3 rounded">
            <strong>💡 Try hovering over each button</strong> to see different
            animation effects. Each uses Framer Motion for smooth, performant
            animations.
          </p>
        </FadeContainer>
      )}
    </section>
  );
};
