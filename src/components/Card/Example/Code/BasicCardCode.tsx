import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const BasicCardCode = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Basic Card">
        {`import { Card } from '@lzzjokerzzl/react-ui-components';

export const Card = () => {
  return (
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
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
