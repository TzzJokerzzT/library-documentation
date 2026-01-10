import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const ColorCardCode = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Color Card">
        {`import { Card } from '@lzzjokerzzl/react-ui-components';

export const Card = () => {
  return (
      <Card color="default" variant="bordered">
        <h3 className="font-semibold mb-2 text-foreground-800 dark:text-foreground-300">
          Default Card
        </h3>
        <p className="text-foreground-800 dark:text-foreground-300">
          Default themed card
        </p>
      </Card>

      <Card color="primary" variant="bordered">
        <h3 className="font-semibold mb-2 text-primary-800">
          Primary Card
        </h3>
        <p className="text-primary-500">Blue themed card</p>
      </Card>

      <Card color="secondary" variant="bordered">
        <h3 className="font-semibold mb-2 text-purple-800">
          Secondary Card
        </h3>
        <p className="text-purple-600">Purple themed card</p>
      </Card>

      <Card color="success" variant="bordered">
        <h3 className="font-semibold mb-2 text-green-800">
          Success Card
        </h3>
        <p className="text-green-600">Green themed card</p>
      </Card>

      <Card color="warning" variant="bordered">
        <h3 className="font-semibold mb-2 text-warning-800">
          Warning Card
        </h3>
        <p className="text-warning-600">Orange themed card</p>
      </Card>

      <Card color="danger" variant="bordered">
        <h3 className="font-semibold mb-2 text-danger-800">
          Danger Card
        </h3>
        <p className="text-danger-600">Red themed card</p>
      </Card>
    </div>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
