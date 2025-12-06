
    // Function to handle payment method selection
    function handlePaymentMethodSelection(selectedId) {
        const methods = ['tColorA', 'tColorB', 'tColorC'];

        // Reset all methods to default styling
        methods.forEach((id) => {
            document.getElementById(id).style.backgroundColor = '';
            document.getElementById(id).style.color = '#000';
            document.getElementById(id).style.border = '1px solid #ccc';
        });

        // Highlight the selected method
        const selectedMethod = document.getElementById(selectedId);
        selectedMethod.style.backgroundColor = '#5bba6f';
        selectedMethod.style.color = '#fff';
        selectedMethod.style.border = '1px solid #3fa34d';
    }

    // Event Listeners for Payment Methods
    document.getElementById('tColorA').addEventListener('click', () => handlePaymentMethodSelection('tColorA'));
    document.getElementById('tColorB').addEventListener('click', () => handlePaymentMethodSelection('tColorB'));
    document.getElementById('tColorC').addEventListener('click', () => handlePaymentMethodSelection('tColorC'));

    // Input Validation for Card Details
    const cardInput = document.getElementById('number');
    const expiryInput = document.getElementById('e-date');
    const cvvInput = document.getElementById('cvv');
    const emailInput = document.getElementById('email');

    cardInput.addEventListener('input', () => {
        const sanitizedValue = cardInput.value.replace(/[^0-9\s]/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
        cardInput.value = sanitizedValue; // Format as "#### #### #### ####"
    });

    expiryInput.addEventListener('input', () => {
        const sanitizedValue = expiryInput.value.replace(/[^0-9\/]/g, '');
        expiryInput.value = sanitizedValue.substring(0, 5); // Limit to "MM/YY"
    });

    cvvInput.addEventListener('input', () => {
        const sanitizedValue = cvvInput.value.replace(/[^0-9]/g, '');
        cvvInput.value = sanitizedValue.substring(0, 3); // Limit to 3 digits
    });

    emailInput.addEventListener('blur', () => {
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailPattern.test(emailInput.value)) {
            alert('Please enter a valid email address');
            emailInput.focus();
        }
    });

    // Submit Button Click Event
    const form = document.querySelector('form');
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // Basic Validation
        if (cardInput.value.length < 19) {
            alert('Please enter a valid card number');
            cardInput.focus();
            return;
        }

        if (expiryInput.value.length !== 5 || !/^\d{2}\/\d{2}$/.test(expiryInput.value)) {
            alert('Please enter a valid expiry date in MM/YY format');
            expiryInput.focus();
            return;
        }

        if (cvvInput.value.length !== 3) {
            alert('Please enter a valid 3-digit CVV');
            cvvInput.focus();
            return;
        }

        alert('Payment successful!'); // You can replace this with your payment submission logic.
    });

    // Responsive Design Adjustments
    function adjustLayout() {
        const container = document.querySelector('.container');
        if (window.innerWidth <= 768) {
            container.style.flexDirection = 'column';
            container.style.alignItems = 'center';
        } else {
            container.style.flexDirection = 'row';
            container.style.alignItems = 'flex-start';
        }
    }

    // Call adjustLayout on window resize and load
    window.addEventListener('resize', adjustLayout);
    window.addEventListener('load', adjustLayout);
