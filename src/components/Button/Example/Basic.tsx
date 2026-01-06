import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { formatText } from '@/utils/helpers';
import { Button, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { variants } from '../data';
import { BasicCodeButton } from './Code/BasicCodeButton';

export const BasicButton = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Variants
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />
      {showCode ? (
        <BasicCodeButton />
      ) : (
        <FadeContainer trigger="inView" duration={0.8} blur blurAmount={5}>
          <div className="flex justify-between gap-4 flex-wrap mb-4">
            {variants.map((variant) => (
              <div key={variant} className="text-center">
                <Button variant={variant} className="mb-2">
                  {formatText(variant)}
                </Button>
                <p className="text-sm text-foreground-900 dark:text-foreground-200">
                  {formatText(variant)}
                </p>
              </div>
            ))}
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
