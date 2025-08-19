import { render, screen, fireEvent } from "@testing-library/react";
import InputField from "./InputField";

describe("InputField Component", () => {
  test("renders label correctly", () => {
    render(<InputField label="Name" />);
    expect(screen.getByText("Name")).toBeInTheDocument();
  });

  test("shows placeholder text", () => {
    render(<InputField placeholder="Enter your name" />);
    expect(screen.getByPlaceholderText("Enter your name")).toBeInTheDocument();
  });

  test("disables input when disabled prop is true", () => {
    render(<InputField placeholder="Disabled" disabled />);
    expect(screen.getByPlaceholderText("Disabled")).toBeDisabled();
  });

  test("displays error message when invalid", () => {
    render(<InputField invalid errorMessage="Invalid email" />);
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
  });

  test("clear button removes input value", () => {
    const handleChange = jest.fn();
    render(
      <InputField
        value="Hello"
        onChange={handleChange}
        clearable
        placeholder="Clearable"
      />
    );
    const clearBtn = screen.getByRole("button");
    fireEvent.click(clearBtn);
    expect(handleChange).toHaveBeenCalled();
  });

  test("password toggle switches input type", () => {
    render(
      <InputField
        type="password"
        passwordToggle
        placeholder="Password"
      />
    );
    const toggleBtn = screen.getByRole("button");
    const input = screen.getByPlaceholderText("Password");

    // Initially password type
    expect(input).toHaveAttribute("type", "password");

    // Click toggle
    fireEvent.click(toggleBtn);
    expect(input).toHaveAttribute("type", "text");
  });
});
