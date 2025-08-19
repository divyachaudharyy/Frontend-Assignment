import { render, screen, fireEvent } from "@testing-library/react";
import DataTable from "./DataTable";

interface User {
  name: string;
  age: number;
  city: string;
}

const columns: { key: string; title: string; dataIndex: keyof User; sortable?: boolean }[] = [
  { key: "1", title: "Name", dataIndex: "name", sortable: true },
  { key: "2", title: "Age", dataIndex: "age", sortable: true },
  { key: "3", title: "City", dataIndex: "city" },
];

const data: User[] = [
  { name: "Divya", age: 21, city: "Delhi" },
  { name: "Gargi", age: 18, city: "Palwal" },
];

describe("DataTable Component", () => {
  test("renders table headers", () => {
    render(<DataTable data={data} columns={columns} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Age")).toBeInTheDocument();
    expect(screen.getByText("City")).toBeInTheDocument();
  });

  test("renders table rows", () => {
    render(<DataTable data={data} columns={columns} />);
    expect(screen.getByText("Divya")).toBeInTheDocument();
    expect(screen.getByText("Gargi")).toBeInTheDocument();
  });

  test("shows empty state when no data", () => {
    render(<DataTable data={[]} columns={columns} />);
    expect(screen.getByText("No data available")).toBeInTheDocument();
  });

  test("shows loading state", () => {
    render(<DataTable data={[]} columns={columns} loading />);
    expect(screen.getByText("Loading data...")).toBeInTheDocument();
  });

  test("allows row selection when selectable", () => {
    render(<DataTable data={data} columns={columns} selectable />);
    const checkboxes = screen.getAllByRole("checkbox");
    fireEvent.click(checkboxes[0]); // select first row
    expect(checkboxes[0]).toBeChecked();
  });

  test("sorts data when column is clicked", () => {
    render(<DataTable data={data} columns={columns} />);
    const ageHeader = screen.getByText("Age");
    fireEvent.click(ageHeader); // trigger sort
    expect(ageHeader).toHaveTextContent(/Age(↑|↓)/);
  });
});

