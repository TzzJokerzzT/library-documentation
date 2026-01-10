import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const SelectableTableCode = () => {
  return (
    <FadeContainer
      trigger="inView"
      duration={0.8}
      blur
      blurAmount={5}
      className="mb-4"
    >
      <CodeBlockLayout title="Basic Button Variants">
        {`import { Button } from '@lzzjokerzzl/react-ui-components';

export const Button = () => {
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set());

  const sampleUsers: User[] = [
    {
      id: 1,
      key: 'user-1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      status: 'active',
      createdAt: '2024-01-15',
    },
    {
      id: 2,
      key: 'user-2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      status: 'active',
      createdAt: '2024-01-20',
    },
    {
      id: 3,
      key: 'user-3',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'User',
      status: 'inactive',
      createdAt: '2024-01-10',
    },
    {
      id: 4,
      key: 'user-4',
      name: 'Alice Brown',
      email: 'alice@example.com',
      role: 'Moderator',
      status: 'pending',
      createdAt: '2024-01-25',
    },
    {
      id: 5,
      key: 'user-5',
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      role: 'User',
      status: 'active',
      createdAt: '2024-01-18',
    },
  ];

  const columns = [
    {
      key: 'name',
      label: 'Name',
      allowsSorting: true,
    },
    {
      key: 'email',
      label: 'Email',
      allowsSorting: true,
    },
    {
      key: 'role',
      label: 'Role',
      allowsSorting: true,
    },
    {
      key: 'status',
      label: 'Status',
      allowsSorting: true,
      render: (user: User) => (
        <Chip
          color={
            user.status === 'active'
              ? 'success'
              : user.status === 'inactive'
                ? 'secondary'
                : 'warning'
          }
        >
          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
        </Chip>
      ),
    },
    {
      key: 'createdAt',
      label: 'Created',
      allowsSorting: true,
      render: (user: User) => new Date(user.createdAt).toLocaleDateString(),
    },
  ];

  return (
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
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
