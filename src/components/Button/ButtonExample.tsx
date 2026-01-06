import ExampleLayout from '../../layout/ExampleLayout';
import { BasicButton } from './Example/Basic';
import { ClickAnimationButton } from './Example/ClickAnimation';
import { ColorButton } from './Example/Color';
import { CombinedAnimationButton } from './Example/CombinedAnimation';
import { GroupButtons } from './Example/Group';
import { HoverAnimationButton } from './Example/HoverAnimation';
import { IconButtons } from './Example/Icon';
import { SizeButton } from './Example/Size';
import { StatesButton } from './Example/States';
import { VariantMatrixTable } from './Example/VariantMatrix';

export const ButtonExamples = () => {
  return (
    <ExampleLayout>
      <BasicButton />

      <ColorButton />

      <SizeButton />

      <StatesButton />

      <HoverAnimationButton />

      <ClickAnimationButton />

      <CombinedAnimationButton />

      <IconButtons />

      <GroupButtons />

      <VariantMatrixTable />
    </ExampleLayout>
  );
};
