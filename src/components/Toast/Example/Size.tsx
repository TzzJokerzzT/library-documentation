import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  useToast,
  Button,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { SizeToastCode } from './Code/SizeToastCode';

export const SizeToast = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const { info } = useToast();
  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Size
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <SizeToastCode />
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
              onClick={() => info('Small size toast', { size: 'sm' })}
              size="sm"
            >
              Small
            </Button>
            <Button
              disableAnimation
              onClick={() => info('Medium size toast', { size: 'md' })}
              size="md"
            >
              Medium
            </Button>
            <Button
              disableAnimation
              onClick={() => info('Large size toast', { size: 'lg' })}
              size="lg"
            >
              Large
            </Button>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
