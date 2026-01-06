import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { formatText } from '@/utils/helpers';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { sizes } from '../data';
import { SizeCodeButton } from './Code/SizeCodeButton';

export const SizeButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Sizes
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <SizeCodeButton />
      ) : (
        <FadeContainer trigger="inView" duration={0.8} blur blurAmount={5}>
          <div className="flex items-end gap-4 flex-wrap mb-4">
            {sizes.map((size) => (
              <div key={size} className="text-center">
                <Button size={size} className="mb-2">
                  Size {size.toUpperCase()}
                </Button>
                <p className="text-sm text-foreground-900 dark:text-foreground-200">
                  {formatText(size)}
                </p>
              </div>
            ))}
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
