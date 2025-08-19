import { useState } from "react";
import { Loader2 } from "lucide-react";

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Sorting function
  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortKey(col.dataIndex as string);
    setSortOrder(newOrder);
  };

  const sortedData = sortKey
    ? [...data].sort((a, b) => {
        const valA = a[sortKey as keyof T];
        const valB = b[sortKey as keyof T];
        if (valA < valB) return sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return sortOrder === "asc" ? 1 : -1;
        return 0;
      })
    : data;

  // Selection function
  const handleRowSelect = (row: T) => {
    let updatedSelection: T[];
    if (selectedRows.includes(row)) {
      updatedSelection = selectedRows.filter((r) => r !== row);
    } else {
      updatedSelection = [...selectedRows, row];
    }
    setSelectedRows(updatedSelection);
    onRowSelect?.(updatedSelection);
  };

  return (
    <div className="w-full border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-900">
      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center p-6 text-gray-500">
          <Loader2 className="animate-spin mr-2" /> Loading data...
        </div>
      )}

      {/* Empty State */}
      {!loading && data.length === 0 && (
        <div className="p-6 text-center text-gray-500">No data available</div>
      )}

      {/* Table */}
      {!loading && data.length > 0 && (
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              {selectable && <th className="p-3 border-b w-12"></th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`p-3 border-b text-left font-semibold text-gray-700 dark:text-gray-200 ${
                    col.sortable ? "cursor-pointer hover:text-blue-500" : ""
                  }`}
                  onClick={() => handleSort(col)}
                >
                  {col.title}
                  {sortKey === col.dataIndex && (
                    <span className="ml-1">
                      {sortOrder === "asc" ? "↑" : "↓"}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                  selectedRows.includes(row)
                    ? "bg-blue-50 dark:bg-blue-900/40"
                    : ""
                }`}
              >
                {selectable && (
                  <td className="p-3 border-b text-center">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row)}
                      onChange={() => handleRowSelect(row)}
                      className="cursor-pointer"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="p-3 border-b text-gray-700 dark:text-gray-200"
                  >
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DataTable;

