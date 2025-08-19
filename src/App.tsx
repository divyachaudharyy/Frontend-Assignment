// src/App.tsx
import React, { useMemo, useState } from "react";
import InputField from "./components/InputField/InputField";
import DataTable from "./components/DataTable/DataTable";

// Define your User type here
interface User {
  name: string;
  age: number;
  city: string;
}

// Reuse the Column type for App.tsx
// This makes sure columns[] matches DataTable<User> correctly
type Column<T> = {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
};

const initialUsers: User[] = [
  { name: "Divya", age: 21, city: "Delhi" },
  { name: "Gargi", age: 18, city: "Palwal" },
  { name: "Aman", age: 22, city: "Gurgaon" },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "city", title: "City", dataIndex: "city" },
];

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState<User[]>([]);
  const [users] = useState<User[]>(initialUsers);

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        String(u.age).includes(q) ||
        u.city.toLowerCase().includes(q)
    );
  }, [search, users]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            UI Components Demo
          </h1>
          <button
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 800); // demo loader
            }}
            className="rounded-xl px-4 py-2 border shadow-sm bg-white dark:bg-gray-800 dark:text-gray-100"
          >
            Simulate Load
          </button>
        </header>

        {/* InputField demo (search) */}
        <div className="max-w-md">
          <InputField
            label="Search"
            placeholder="Search by name, age, or city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            clearable
            helperText="Try: Divya, 22, Gurgaon"
            variant="outlined"
            size="md"
          />
        </div>

        {/* DataTable demo */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 border shadow-sm">
          <DataTable<User>
            data={filteredUsers}
            columns={columns}   
            selectable
            loading={loading}
            onRowSelect={(rows) => setSelectedRows(rows)}
          />
        </div>

        {/* Selected rows preview */}
        <div className="rounded-2xl p-4 border bg-white dark:bg-gray-900 shadow-sm">
          <h2 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
            Selected Rows
          </h2>
          <pre className="text-sm overflow-auto text-gray-800 dark:text-gray-200">
{JSON.stringify(selectedRows, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default App;






