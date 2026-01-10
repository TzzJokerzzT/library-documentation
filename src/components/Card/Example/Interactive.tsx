import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { Card, FadeContainer } from '@lzzjokerzzl/react-ui-components';
import { InteractiveCardCode } from './Code/InteractiveCardCode';

export const InteractiveCard = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section>
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Interactive Cards
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <InteractiveCardCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card
              isClickable
              onClick={() => alert('Clickable card clicked!')}
              variant="elevated"
              color="primary"
            >
              <h3 className="font-semibold mb-2">Clickable Card</h3>
              <p className="text-gray-600">Click me to see the action!</p>
            </Card>

            <Card isHoverable variant="bordered" color="secondary">
              <h3 className="font-semibold mb-2">Hoverable Card</h3>
              <p className="text-gray-600">Hover for smooth effects</p>
            </Card>

            <Card
              isClickable
              isDisabled
              onClick={() => alert('This should not fire')}
              variant="shadow"
              color="danger"
            >
              <h3 className="font-semibold mb-2">Disabled Card</h3>
              <p className="text-gray-600">This card is disabled</p>
            </Card>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
