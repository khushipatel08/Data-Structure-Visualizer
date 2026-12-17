
// Creating an empty Queue
let queue = [];

// Maximum Queue capacity
const MAX_SIZE = 8;


// Enqueue Operation
function enqueueElement() {

    let input = document.getElementById("queueInput");

    let value = input.value;

    if (value === "") {
        showQueueMessage("Please enter a number!");
        return;
    }

    if (queue.length >= MAX_SIZE) {
        showQueueMessage("Queue Overflow! Queue is full.");
        return;
    }

    queue.push(Number(value));

    input.value = "";

    showQueueMessage(value + " added to Queue.");

    updateQueue();
}


// Dequeue Operation
function dequeueElement() {

    if (queue.length === 0) {
        showQueueMessage("Queue Underflow! Queue is empty.");
        return;
    }

    let removed = queue.shift();

    showQueueMessage(removed + " removed from Queue.");

    updateQueue();
}


// Front Operation
function frontElement() {

    if (queue.length === 0) {
        showQueueMessage("Queue is empty!");
        return;
    }

    let front = queue[0];

    showQueueMessage("Front element is " + front);
}


// Rear Operation
function rearElement() {

    if (queue.length === 0) {
        showQueueMessage("Queue is empty!");
        return;
    }

    let rear = queue[queue.length - 1];

    showQueueMessage("Rear element is " + rear);
}


// Clear Queue
function clearQueue() {

    queue = [];

    showQueueMessage("Queue cleared successfully.");

    updateQueue();
}


// Update Queue Display
function updateQueue() {

    let display = document.getElementById("queueDisplay");

    display.innerHTML = "";

    for (let i = 0; i < queue.length; i++) {

        let element = document.createElement("div");

        element.className = "queue-item";

        element.innerText = queue[i];

        display.appendChild(element);
    }

    document.getElementById("queueSize").innerText =
        queue.length;

    let front = queue.length > 0 ? queue[0] : "None";

    let rear = queue.length > 0
        ? queue[queue.length - 1]
        : "None";

    document.getElementById("frontValue").innerText = front;

    document.getElementById("rearValue").innerText = rear;
}


// Display Message
function showQueueMessage(message) {

    document.getElementById("queueMessage").innerText =
        message;
}
