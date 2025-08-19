# Frontend UI Components Assignment

## Project Overview
This project contains **two reusable React components** built with **TypeScript** and **TailwindCSS**, documented using **Storybook**.  
The components are responsive, accessible, and include basic tests to ensure proper functionality.

### Components Included

1. **InputField**
   - Flexible text input with:
     - Label, placeholder, helper text, error message
     - States: disabled, invalid
     - Variants: filled, outlined, ghost
     - Sizes: small, medium, large
     - Optional clear button
     - Optional password toggle
   - **Stories:** Show all variants and interactive states  
   - **Tests:** Check label, placeholder, error display, clear button, and password toggle

2. **DataTable**
   - Display tabular data with:
     - Column sorting
     - Row selection (single/multiple)
     - Loading state
     - Empty state
   - Generic TypeScript typing with `Column<T>`  
   - **Stories:** Default, Empty, Loading, With Selection, With Sorting  
   - **Tests:** Table rendering, sorting, selection, empty and loading states





