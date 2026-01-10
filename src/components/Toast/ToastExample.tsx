import ExampleLayout from '@/layout/ExampleLayout';
import { ActionToast } from './Example/Action';
import { BasicToast } from './Example/Basic';
import { CustomToast } from './Example/CustomIcon';
import { PersistentToast } from './Example/Persistent';
import { PositionToast } from './Example/Position';
import { SizeToast } from './Example/Size';
import { TitleToast } from './Example/Title';
import { RequirementToast } from './RequirementToast';

export const ToastExample = () => {
  return (
    <ExampleLayout>
      <RequirementToast />

      <BasicToast />

      <SizeToast />

      <TitleToast />

      <PositionToast />

      <PersistentToast />

      <ActionToast />

      <CustomToast />
    </ExampleLayout>
  );
};
