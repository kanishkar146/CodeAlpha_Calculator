
// Get the calculator display
const display = document.getElementById("display");

// Add numbers and operators to display
function appendValue(value) {
    display.value += value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        let expression = display.value;

        if (expression.trim() === "") {
            return;
        }

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        // Calculate result
        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        // Check invalid results
        if (!Number.isFinite(result)) {
            throw new Error("Math error");
        }

        // Display result
        display.value = Number.parseFloat(result.toPrecision(12));

    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Number and operator keys
    if (/^[0-9+\-*/%.]$/.test(key)) {
        appendValue(key);
    }

    // Enter key for calculation
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace for delete
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape key for clear
    else if (key === "Escape") {
        clearDisplay();
    }

});
