import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Card, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { BasicCardCode } from './Code/BasicCardCode';

export const BasicCard = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Basic Cards
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <BasicCardCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card variant="elevated" color="primary">
              <h3 className="font-semibold mb-2">Elevated Card</h3>
              <p className="text-gray-600">
                Default elevated style with shadow
              </p>
            </Card>

            <Card variant="bordered" color="secondary">
              <h3 className="font-semibold mb-2">Bordered Card</h3>
              <p className="text-gray-600">Clean bordered style</p>
            </Card>

            <Card variant="shadow" color="warning">
              <h3 className="font-semibold mb-2">Shadow Card</h3>
              <p className="text-gray-600">Custom shadow styling</p>
            </Card>

            <Card variant="flat" color="default">
              <h3 className="font-semibold mb-2">Flat Card</h3>
              <p className="text-gray-600">Flat background style</p>
            </Card>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
