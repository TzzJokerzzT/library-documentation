import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { CombinedAnimationCodeButton } from './Code/CombinedAnimationCodeButton';

export const CombinedAnimationButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Combined Animations
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <CombinedAnimationCodeButton />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            <div className="text-center">
              <Button
                hoverAnimation="bounce"
                clickAnimation="punch"
                className="mb-2 w-full"
              >
                Bounce + Punch
              </Button>
              <p className="text-xs text-foreground-900 dark:text-foreground-200 capitalize">
                hover: bounce | click: punch
              </p>
            </div>
            <div className="text-center">
              <Button
                hoverAnimation="lift"
                clickAnimation="scale"
                color="secondary"
                className="mb-2 w-full"
              >
                Lift + Scale
              </Button>
              <p className="text-xs text-foreground-900 dark:text-foreground-200 capitalize">
                hover: lift | click: scale
              </p>
            </div>
            <div className="text-center">
              <Button
                hoverAnimation="shake"
                clickAnimation="wiggle"
                color="success"
                className="mb-2 w-full"
              >
                Shake + Wiggle
              </Button>
              <p className="text-xs text-foreground-900 dark:text-foreground-200 capitalize">
                hover: shake | click: wiggle
              </p>
            </div>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
