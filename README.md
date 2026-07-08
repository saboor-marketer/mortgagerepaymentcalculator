# Mortgage Repayment Calculator

A fully accessible, responsive mortgage repayment calculator built with vanilla HTML, CSS, and JavaScript.

## Features

- **Calculate monthly repayments** for both repayment and interest-only mortgages
- **Total repayment amount** displayed over the full mortgage term
- **Form validation** with clear error messages for incomplete or invalid inputs
- **Full keyboard navigation** - complete the form without using a mouse
- **Screen reader support** with ARIA labels and live regions
- **Responsive design** - optimal layout for mobile, tablet, and desktop
- **Hover and focus states** on all interactive elements
- **Real-time validation** - errors clear as you correct them

## How to Use

1. Open `index.html` in a web browser
2. Select your mortgage type:
   - **Repayment**: Includes both capital and interest payments
   - **Interest Only**: Covers only the interest payments
3. Enter the mortgage amount (in £)
4. Enter the mortgage term (in years)
5. Enter the interest rate (as a percentage)
6. Click "Calculate Repayments" to see your results

## File Structure

```
mortgage-repayment-calculator/
├── index.html    # Main HTML structure
├── style.css     # Styling and responsive design
├── script.js     # Calculations and interactivity
└── README.md     # This file
```

## Accessibility Features

- Semantic HTML with proper heading hierarchy
- ARIA labels and descriptions for form inputs
- Live regions for dynamic content announcements
- Keyboard navigation with arrow keys for radio buttons
- Focus indicators for all interactive elements
- Error messages linked to inputs via `aria-describedby`
- Screen reader announces results after calculation

## Browser Support

Works in all modern browsers that support:
- CSS Grid and Flexbox
- CSS Custom Properties (variables)
- ES6 JavaScript features

## Calculation Formulas

### Repayment Mortgage
```
Monthly Payment = P × [r(1+r)^n] / [(1+r)^n - 1]
```
Where:
- P = Principal (loan amount)
- r = Monthly interest rate (annual rate / 12)
- n = Total number of payments (years × 12)

### Interest Only Mortgage
```
Monthly Payment = P × r
Total Payment = (Monthly Payment × n) + P
```

## Keyboard Shortcuts

- **Tab**: Move between form fields
- **Shift + Tab**: Move backwards through form fields
- **Arrow Keys**: Navigate between radio button options
- **Enter/Space**: Select radio button when focused
- **Enter**: Submit form when button is focused

## Validation Rules

- **Mortgage Amount**: Must be greater than £0
- **Mortgage Term**: Must be between 1 and 50 years
- **Interest Rate**: Must be between 0% and 100%

## Customization

You can customize the calculator's appearance by modifying the CSS variables in `style.css`:

```css
:root {
    --primary-color: #3d5afe;
    --primary-hover: #304ffe;
    --error-color: #d32f2f;
    /* ... and more */
}
```

## License

This project is open source and available for educational purposes.
