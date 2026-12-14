# Project memory

## Product intent & audience

- Loan EMI Calculator (React + Vite + TypeScript): users enter Loan Amount (₹), Annual Interest Rate (%), Loan Tenure (months) and get Monthly EMI, Total Interest, Total Payment via the standard EMI formula.
- Audience: general consumers on mobile and desktop; project is also framed as a college assignment / fresher-interview showcase.

## Brand personality & voice

- Professional, clean, reassuring. UI copy is concise and helpful; error messages are clear and direct (e.g., must be positive; tenure must be whole months).
- Documentation tone: simple, professional, beginner-friendly.

## Visual design & UX direction

- Blue-and-white palette; card-based layout with subtle shadows and blue focus highlights on inputs.
- Results displayed in a prominent blue panel: Monthly EMI on top, Total Interest and Total Payment below, formatted as Indian Rupees.
- Calculate and Reset buttons; on small screens buttons/result panels stack vertically.
- Mobile-friendly, responsive design; minimal, modern aesthetic.

## Decisions, constraints & rationale

- Inputs validated before calculation: reject empty, zero, negative values; tenure must be a whole number of months.
- Errors render as red messages beneath each invalid field; results only shown when all inputs valid.
- Reset clears inputs, errors, and results together.
- Prioritize readable, easy-to-understand code per user request.
- README.md created with: title, description, features, technologies (React, TypeScript, HTML, CSS), EMI formula, validation table, run/usage instructions, and a Project Screenshots section using placeholder references pointing to a `screenshots/` folder for future real captures.
- Documentation-only changes must never touch application code or design.

## Open questions & assumptions

- Assumes Indian Rupee currency and Indian audience (₹ formatting).
- No persistence of inputs, amortization schedule, prepayment options, or sliders — not requested; may be future enhancements.
- Interest is assumed to be annual nominal rate with monthly reducing-balance EMI (standard formula).
- Actual screenshots not yet added to README; user needs to capture and commit them.