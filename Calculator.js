const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        // Clear display
        if (value === "AC") {
            expression = "";
            display.value = "";
        }

        // Calculate result
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        // Percentage
        else if (value === "%") {
            try {
                expression = (eval(expression) / 100).toString();
                display.value = expression;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        // Positive / Negative
        else if (value === "±") {
            if (expression !== "") {
                expression = (-parseFloat(expression)).toString();
                display.value = expression;
            }
        }

        // Normal button presses
        else {
            expression += value;
            display.value = expression;
        }
    });
});