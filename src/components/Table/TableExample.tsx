import ExampleLayout from '@/layout/ExampleLayout';
import { BasicTable } from './Example/Basic';
import { SortableTable } from './Example/Sortable';

export const TableExample = () => {
  return (
    <ExampleLayout>
      <BasicTable />

      <SortableTable />
    </ExampleLayout>
  );
};
