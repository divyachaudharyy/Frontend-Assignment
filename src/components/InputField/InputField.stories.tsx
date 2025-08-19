import type { Meta, StoryObj } from "@storybook/react-vite";


import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is helper text",
  },
};

export const ErrorState: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email format",
  },
};

export const Disabled: Story = {
  args: {
    label: "Username",
    placeholder: "Disabled input",
    disabled: true,
  },
};

export const FilledVariant: Story = {
  args: {
    label: "Search",
    placeholder: "Type something...",
    variant: "filled",
  },
};

export const GhostVariant: Story = {
  args: {
    label: "Comment",
    placeholder: "Write your comment",
    variant: "ghost",
  },
};

export const PasswordToggle: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    passwordToggle: true,
    helperText: "At least 6 characters",
  },
};

export const Clearable: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search",
    clearable: true,
  },
};

export const LargeInput: Story = {
  args: {
    label: "Big Input",
    placeholder: "Large size field",
    size: "lg",
  },
};


