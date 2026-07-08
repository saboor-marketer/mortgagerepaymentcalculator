// Mortgage Repayment Calculator

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('mortgage-form');
    const clearBtn = document.getElementById('clear-btn');
    const resultsSection = document.getElementById('results-section');
    const resultsContent = document.getElementById('results-content');
    const emptyState = document.querySelector('.empty-state');
    const monthlyAmount = document.getElementById('monthly-amount');
    const totalAmount = document.getElementById('total-amount');
    
    // Form validation and submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Validate form
        const validation = validateForm();
        
        if (validation.isValid) {
            // Calculate mortgage
            const mortgageData = {
                amount: parseFloat(document.getElementById('amount').value),
                term: parseFloat(document.getElementById('term').value),
                rate: parseFloat(document.getElementById('rate').value),
                type: document.querySelector('input[name="mortgageType"]:checked').value
            };
            
            const results = calculateMortgage(mortgageData);
            displayResults(results);
        } else {
            // Show errors
            showErrors(validation.errors);
        }
    });
    
    // Clear form
    clearBtn.addEventListener('click', function() {
        form.reset();
        clearErrors();
        hideResults();
    });
    
    // Real-time validation on input
    const inputs = form.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const errorElement = document.getElementById(`${this.id}-error`);
            if (errorElement && errorElement.textContent) {
                clearFieldError(this);
            }
        });
    });
    
    // Validate form fields
    function validateForm() {
        const errors = {};
        let isValid = true;
        
        const amount = document.getElementById('amount');
        const term = document.getElementById('term');
        const rate = document.getElementById('rate');
        
        // Validate amount
        if (!amount.value || amount.value.trim() === '') {
            errors.amount = 'This field is required';
            isValid = false;
        } else if (parseFloat(amount.value) <= 0) {
            errors.amount = 'Amount must be greater than 0';
            isValid = false;
        }
        
        // Validate term
        if (!term.value || term.value.trim() === '') {
            errors.term = 'This field is required';
            isValid = false;
        } else if (parseFloat(term.value) <= 0) {
            errors.term = 'Term must be greater than 0';
            isValid = false;
        } else if (parseFloat(term.value) > 50) {
            errors.term = 'Term must not exceed 50 years';
            isValid = false;
        }
        
        // Validate rate
        if (!rate.value || rate.value.trim() === '') {
            errors.rate = 'This field is required';
            isValid = false;
        } else if (parseFloat(rate.value) <= 0) {
            errors.rate = 'Interest rate must be greater than 0';
            isValid = false;
        } else if (parseFloat(rate.value) > 100) {
            errors.rate = 'Interest rate must not exceed 100%';
            isValid = false;
        }
        
        return { isValid, errors };
    }
    
    // Show error messages
    function showErrors(errors) {
        Object.keys(errors).forEach(fieldId => {
            const input = document.getElementById(fieldId);
            const errorElement = document.getElementById(`${fieldId}-error`);
            
            if (input && errorElement) {
                input.classList.add('error');
                errorElement.textContent = errors[fieldId];
                input.setAttribute('aria-invalid', 'true');
            }
        });
    }
    
    // Clear all errors
    function clearErrors() {
        const inputs = form.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            clearFieldError(input);
        });
    }
    
    // Clear specific field error
    function clearFieldError(input) {
        const errorElement = document.getElementById(`${input.id}-error`);
        if (errorElement) {
            input.classList.remove('error');
            errorElement.textContent = '';
            input.setAttribute('aria-invalid', 'false');
        }
    }
    
    // Calculate mortgage repayments
    function calculateMortgage(data) {
        const principal = data.amount;
        const annualRate = data.rate / 100;
        const monthlyRate = annualRate / 12;
        const numberOfPayments = data.term * 12;
        
        let monthlyPayment = 0;
        let totalPayment = 0;
        
        if (data.type === 'repayment') {
            // Repayment mortgage formula
            // M = P * [r(1+r)^n] / [(1+r)^n - 1]
            if (monthlyRate === 0) {
                monthlyPayment = principal / numberOfPayments;
            } else {
                monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                                 (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
            }
            totalPayment = monthlyPayment * numberOfPayments;
        } else {
            // Interest only mortgage
            monthlyPayment = principal * monthlyRate;
            totalPayment = (monthlyPayment * numberOfPayments) + principal;
        }
        
        return {
            monthly: monthlyPayment,
            total: totalPayment
        };
    }
    
    // Display results
    function displayResults(results) {
        // Format currency
        const formattedMonthly = formatCurrency(results.monthly);
        const formattedTotal = formatCurrency(results.total);
        
        // Update DOM
        monthlyAmount.textContent = formattedMonthly;
        totalAmount.textContent = formattedTotal;
        
        // Show results
        emptyState.hidden = true;
        resultsContent.hidden = false;
        
        // Announce results to screen readers
        const announcement = `Your monthly repayment is ${formattedMonthly}. Total repayment over the term is ${formattedTotal}.`;
        resultsSection.setAttribute('aria-label', announcement);
    }
    
    // Hide results
    function hideResults() {
        emptyState.hidden = false;
        resultsContent.hidden = true;
        resultsSection.removeAttribute('aria-label');
    }
    
    // Format currency
    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }
    
    // Keyboard navigation enhancement
    const radioInputs = form.querySelectorAll('input[type="radio"]');
    radioInputs.forEach(radio => {
        radio.addEventListener('keydown', function(e) {
            const radioGroup = Array.from(form.querySelectorAll('input[name="mortgageType"]'));
            const currentIndex = radioGroup.indexOf(this);
            
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % radioGroup.length;
                radioGroup[nextIndex].checked = true;
                radioGroup[nextIndex].focus();
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const prevIndex = (currentIndex - 1 + radioGroup.length) % radioGroup.length;
                radioGroup[prevIndex].checked = true;
                radioGroup[prevIndex].focus();
            }
        });
    });
});
