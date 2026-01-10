import {
  SortDescriptor,
  Table,
  TableHeader,
  TableBody,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { useState, useMemo } from 'react';
import { sampleUsers, columns } from '../data';
import { User } from '../types';
import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import { SortableTableCode } from './Code/SortableTableCode';

export const SortableTable = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });

  const sortedItems = useMemo(() => {
    return [...sampleUsers].sort((a, b) => {
      const aValue = a[sortDescriptor.column as keyof User];
      const bValue = b[sortDescriptor.column as keyof User];

      let result = 0;
      if (aValue < bValue) result = -1;
      if (aValue > bValue) result = 1;

      return sortDescriptor.direction === 'descending' ? -result : result;
    });
  }, [sortDescriptor]);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Sortable Table
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <SortableTableCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Current sort: <strong>{sortDescriptor.column}</strong> (
                {sortDescriptor.direction})
              </p>
            </div>
            <Table
              columns={columns}
              items={sortedItems}
              sortDescriptor={sortDescriptor}
              onSortChange={setSortDescriptor}
            >
              <TableHeader columns={columns} />
              <TableBody items={sortedItems} />
            </Table>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
