
// Creating an empty stack
let stack = [];

// Maximum stack capacity
const MAX_SIZE = 8;

// Push Operation
function pushElement() {

    let input = document.getElementById("stackInput");

    let value = input.value;

    if (value === "") {
        showMessage("Please enter a number!");
        return;
    }

    if (stack.length >= MAX_SIZE) {
        showMessage("Stack Overflow! Stack is full.");
        return;
    }

    stack.push(Number(value));

    input.value = "";

    showMessage(value + " pushed into stack.");

    updateStack();
}

// Pop Operation
function popElement() {

    if (stack.length === 0) {
        showMessage("Stack Underflow! Stack is empty.");
        return;
    }

    let removed = stack.pop();

    showMessage(removed + " removed from stack.");

    updateStack();
}

// Peek Operation
function peekElement() {

    if (stack.length === 0) {
        showMessage("Stack is empty!");
        return;
    }

    let top = stack[stack.length - 1];

    showMessage("Top element is " + top);
}

// Clear Operation
function clearStack() {

    stack = [];

    showMessage("Stack cleared successfully.");

    updateStack();
}

// Update Stack Display
function updateStack() {

    let display = document.getElementById("stackDisplay");

    display.innerHTML = "";

    for (let i = 0; i < stack.length; i++) {

        let element = document.createElement("div");

        element.className = "stack-item";

        element.innerText = stack[i];

        display.appendChild(element);
    }

    document.getElementById("stackSize").innerText =
        stack.length;

    let top = stack.length > 0
        ? stack[stack.length - 1]
        : "None";

    document.getElementById("topElement").innerText = top;
}

// Display Message
function showMessage(message) {

    document.getElementById("message").innerText =
        message;
}
