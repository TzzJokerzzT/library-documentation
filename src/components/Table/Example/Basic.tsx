import { useShowCode } from '@/hooks/useShowCode';
import { ShowCodeButtonGroup } from '@/share/ShowCodeButtonGroup';
import {
  FadeContainer,
  Table,
  TableBody,
  TableHeader,
} from '@lzzjokerzzl/react-ui-components';
import { columns, sampleUsers } from '../data';
import { BasicTableCode } from './Code/BasicTableCode';

export const BasicTable = () => {
  const { showCode, toggleCodeVisibility } = useShowCode();

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground-900 dark:text-foreground-200 mb-4">
        Basic Table
      </h2>
      <ShowCodeButtonGroup
        showCode={showCode}
        onToggle={toggleCodeVisibility}
      />

      {showCode ? (
        <BasicTableCode />
      ) : (
        <FadeContainer
          trigger="inView"
          duration={0.8}
          blur
          blurAmount={5}
          className="mb-4"
        >
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <Table columns={columns} items={sampleUsers}>
              <TableHeader columns={columns} />
              <TableBody items={sampleUsers} />
            </Table>
          </div>
        </FadeContainer>
      )}
    </section>
  );
};
