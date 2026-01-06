import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { formatText } from '@/utils/helpers';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { colors } from '../data';
import { ColorCodeButton } from './Code/ColorCodeButton';

export const ColorButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Colors
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <ColorCodeButton />
      ) : (
        <FadeContainer trigger="inView" duration={0.8} blur blurAmount={5}>
          <div className="flex justify-between gap-4 flex-wrap mb-4">
            {colors.map((color) => (
              <div key={color} className="text-center">
                <Button color={color} className="mb-2">
                  {formatText(color)}
                </Button>
                <p className="text-sm text-foreground-900 dark:text-foreground-200">
                  {formatText(color)}
                </p>
              </div>
            ))}
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
