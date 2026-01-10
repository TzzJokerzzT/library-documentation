import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  Table,
  TableBody,
  TableHeader,
  Selection,
  FadeContainer,
} from '@lzzjokerzzl/react-ui-components';
import { useState } from 'react';
import { columns, sampleUsers } from '../data';
import { SelectableTableCode } from './Code/SelectableTableCode';

export const SelectableTable = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set());

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Selectable Table
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <SelectableTableCode />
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
                Selected:{' '}
                {selectedKeys === 'all'
                  ? 'All'
                  : selectedKeys instanceof Set
                    ? selectedKeys.size
                    : 0}{' '}
                items
              </p>
            </div>
            <Table
              columns={columns}
              items={sampleUsers}
              selectionMode="multiple"
              showSelectionCheckboxes
              selectedKeys={selectedKeys}
              onSelectionChange={setSelectedKeys}
            >
              <TableHeader columns={columns} />
              <TableBody items={sampleUsers} />
            </Table>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
