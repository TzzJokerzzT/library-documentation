import { CodeBlockLayout } from '@/layout/CodeBlockLayout';
import { FadeContainer } from '@lzzjokerzzl/react-ui-components';

export const SortableTableCode = () => {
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
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "name",
    direction: "ascending",
  });

  const sortedItems = useMemo(() => {
    return [...sampleUsers].sort((a, b) => {
      const aValue = a[sortDescriptor.column as keyof User];
      const bValue = b[sortDescriptor.column as keyof User];

      let result = 0;
      if (aValue < bValue) result = -1;
      if (aValue > bValue) result = 1;

      return sortDescriptor.direction === "descending" ? -result : result;
    });
  }, [sortDescriptor]);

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
    <Table
      columns={columns}
      items={sortedItems}
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
    >
      <TableHeader columns={columns} />
      <TableBody items={sortedItems} />
    </Table>
  );
};`}
      </CodeBlockLayout>
    </FadeContainer>
  );
};
