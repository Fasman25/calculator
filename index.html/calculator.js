// Global array to store all calculation details (Lab Objective 2)
const calculationHistory = [];

/**
 * Basic mathematical operations (Lab Objective 1)
 */
const operations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => {
        if (b === 0) {
            alert("Error: Division by zero is not allowed.");
            return NaN; // Return Not a Number for error
        }
        return a / b;
    }
};

/**
 * Executes a calculation based on the operation and stores the history.
 * @param {string} operator - The operation symbol (+, -, *, /).
 */
function calculate(operator) {
    // 1. Get numbers from input fields
    const num1Input = document.getElementById('num1').value;
    const num2Input = document.getElementById('num2').value;
    
    // Convert inputs to numbers
    const num1 = parseFloat(num1Input);
    const num2 = parseFloat(num2Input);

    // Basic validation
    if (isNaN(num1) || isNaN(num2)) {
        alert("Please enter valid numbers for both fields.");
        return;
    }

    // 2. Perform the operation
    const result = operations[operator](num1, num2);

    if (isNaN(result)) {
        return; // Stop if the operation failed (e.g., division by zero)
    }

    // 3. Store the calculation details (Lab Objective 2)
    const calculation = {
        operand1: num1,
        operand2: num2,
        operator: operator,
        result: result,
        timestamp: new Date().toLocaleTimeString()
    };
    calculationHistory.push(calculation);

    // 4. Update the display
    updateResultDisplay(result);
    displayHistory(); // Update the history section (Lab Objective 3)
}

/**
 * Updates the current result displayed on the screen.
 * @param {number} result - The output of the last calculation.
 */
function updateResultDisplay(result) {
    document.getElementById('result').textContent = result.toFixed(2);
}

/**
 * Renders the calculation history array to the dedicated HTML element (Lab Objective 3)
 */
function displayHistory() {
    const historyDiv = document.getElementById('history');
    
    // Map the array to HTML paragraph elements
    const historyHTML = calculationHistory.map(calc => {
        return `<p>[${calc.timestamp}] ${calc.operand1} ${calc.operator} ${calc.operand2} = <strong>${calc.result.toFixed(2)}</strong></p>`;
    }).join('');

    // Update the history div content
    historyDiv.innerHTML = historyHTML;
}

// Initialize the display when the page loads
window.onload = function() {
    updateResultDisplay(0);
    displayHistory();
};