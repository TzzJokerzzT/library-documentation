import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  Button,
  FadeContainer,
  useToast,
} from '@lzzjokerzzl/react-ui-components';
import { PositionToastCode } from './Code/PositionToastCode';

export const PositionToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const { info } = useToast();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Position
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <PositionToastCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid grid-cols-3 gap-4">
            <Button
              disableAnimation
              onClick={() =>
                info('Top left position', { position: 'top-left' })
              }
              size="sm"
            >
              Top Left
            </Button>
            <Button
              disableAnimation
              onClick={() => info('Top center position', { position: 'top' })}
              size="sm"
            >
              Top Center
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                info('Top right position', { position: 'top-right' })
              }
              size="sm"
            >
              Top Right
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                info('Bottom left position', { position: 'bottom-left' })
              }
              size="sm"
            >
              Bottom Left
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                info('Bottom center position', { position: 'bottom' })
              }
              size="sm"
            >
              Bottom Center
            </Button>
            <Button
              disableAnimation
              onClick={() =>
                info('Bottom right position', { position: 'bottom-right' })
              }
              size="sm"
            >
              Bottom Right
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
