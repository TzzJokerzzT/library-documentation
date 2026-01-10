import ExampleLayout from '@/layout/ExampleLayout';
import { BasicCard } from './Example/Basic';
import { ColorCard } from './Example/Variant';
import { SizeCard } from './Example/Size';
import { InteractiveCard } from './Example/Interactive';
import { ComposedCard } from './Example/Compose';

export const CardExamples = () => {
  return (
    <ExampleLayout>
      <BasicCard />

      <ColorCard />

      <SizeCard />

      <InteractiveCard />

      <ComposedCard />
    </ExampleLayout>
  );
};
