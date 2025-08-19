import type { Meta, StoryObj } from "@storybook/react-vite";
import DataTable from "./DataTable";

interface User {
  name: string;
  age: number;
  city: string;
}

type Column<T> = {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
};

const data: User[] = [
  { name: "Alice", age: 25, city: "Delhi" },
  { name: "Bob", age: 30, city: "Mumbai" },
  { name: "Charlie", age: 28, city: "Bangalore" },
];

const columns: Column<User>[] = [
  { key: "1", title: "Name", dataIndex: "name", sortable: true },
  { key: "2", title: "Age", dataIndex: "age", sortable: true },
  { key: "3", title: "City", dataIndex: "city" },
];

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable<User>,
};

export default meta;
type Story = StoryObj<typeof DataTable<User>>;

export const Default: Story = {
  args: { data, columns },
};

export const Empty: Story = {
  args: { data: [], columns },
};

export const Loading: Story = {
  args: { data, columns, loading: true },
};

export const WithSelection: Story = {
  args: { data, columns, selectable: true },
};

export const WithSorting: Story = {
  args: { data, columns },
};



