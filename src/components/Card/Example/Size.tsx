import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Card, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { SizeCardCode } from './Code/SizeCardCode';

export const SizeCard = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Size Variants
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <SizeCardCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="space-y-4">
            <Card size="sm" variant="bordered" className="max-w-xs">
              <p className="text-sm">Small card - compact spacing</p>
            </Card>

            <Card size="md" variant="bordered" className="max-w-md">
              <p>Medium card - default spacing</p>
            </Card>

            <Card size="lg" variant="bordered" className="max-w-lg">
              <h3 className="font-semibold mb-2">Large card</h3>
              <p>More generous spacing for content</p>
            </Card>

            <Card size="xl" variant="bordered" className="max-w-xl">
              <h2 className="text-xl font-bold mb-3">Extra Large card</h2>
              <p className="mb-4">Maximum spacing for rich content layouts</p>
              <p className="text-gray-600">
                Perfect for detailed information displays
              </p>
            </Card>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
