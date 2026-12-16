# Loan EMI Calculator

## Project Description

The Loan EMI Calculator is a simple, responsive web application that helps users estimate their monthly loan repayments. The user enters a Loan Amount (₹), an Annual Interest Rate (%), and a Loan Tenure (in months), and the application instantly calculates the Monthly EMI, Total Interest payable, and Total Payment (principal + interest).

The goal of this project is to demonstrate clean React component structure, form validation, and standard financial calculation using the reducing-balance EMI formula.

## Features

- Input fields for Loan Amount (₹), Annual Interest Rate (%), and Loan Tenure (months)
- Calculate and Reset buttons
- Full input validation with clear, field-specific error messages
- Displays Monthly EMI, Total Interest, and Total Payment in Indian Rupee format
- Clean, modern blue-and-white design with a card-based layout
- Fully responsive — buttons and result panels stack vertically on mobile screens
- Accessible form fields with error announcements for screen readers

## Technologies Used

- **React** (with TypeScript) — user interface
- **TypeScript** — type-safe logic and validation
- **HTML** — page structure
- **CSS** — styling, layout, and responsiveness
- **Vite** — development server and build tool

## EMI Calculation Formula

The application uses the standard reducing-balance EMI formula:

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

Where:

- **P** = Loan Amount (principal)
- **r** = Monthly interest rate (Annual Rate ÷ 12 ÷ 100)
- **n** = Loan Tenure in months

Derived values:

- **Total Payment** = EMI × n
- **Total Interest** = Total Payment − P

## Input Validation

All three inputs are validated before calculation. Results are shown only when every field is valid.

| Field | Rule | Error Message |
|---|---|---|
| Loan Amount | Required, must be greater than zero | "Loan amount must be greater than zero." |
| Annual Interest Rate | Required, must be greater than zero | "Interest rate must be greater than zero." |
| Loan Tenure | Required, must be a whole number of months (at least 1) | "Tenure must be a whole number of months (at least 1)." |

Empty, zero, negative, or non-whole-number tenure values are rejected. Each error appears in red directly beneath the corresponding field, and the **Reset** button clears inputs, errors, and results together.

## How to Run the Project

1. Clone or download the project.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your browser.

To create a production build, run:

```bash
npm run build
```

## How to Use the Calculator

1. Enter the **Loan Amount** in rupees (e.g. `500000`).
2. Enter the **Annual Interest Rate** as a percentage (e.g. `8.5`).
3. Enter the **Loan Tenure** in months (e.g. `60` for 5 years).
4. Click **Calculate** to see your **Monthly EMI**, **Total Interest**, and **Total Payment**.
5. Click **Reset** to clear all fields and start over.

If any input is invalid, a clear error message appears beneath that field and no results are displayed until it is corrected.

## Project Screenshots

Screenshots of the application:

| View | Description |
|---|---|
| Calculator form | Loan Amount, Interest Rate, and Tenure inputs with Calculate and Reset buttons |
| Validation errors | Red error messages shown beneath invalid fields |
| Results panel | Monthly EMI highlighted, with Total Interest and Total Payment below |
| Mobile view | Stacked layout on small screens |

> To add actual screenshots: run the project, capture the views above, save the images in a `screenshots/` folder, and reference them here, for example:
>
> ```markdown
> ![Calculator Form](screenshots/calculator-form.png)
> ```
## Testing Summary

- Empty Field Validation – Passed
- Invalid Input Validation – Passed
- Zero and Negative Value Validation – Passed
- Successful EMI Calculation – Passed
- Reset Functionality – Passed
- Mobile Responsiveness – Passed

## Live Application

https://loan-emi-calculator-puce.vercel.app/

## Author

Created as a Software Development and QA Testing Project.

