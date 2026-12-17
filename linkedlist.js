
// Creating Node Class

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Creating Linked List

class LinkedList {

    constructor() {
        this.head = null;
        this.size = 0;
    }

    // Insert at Beginning
    insertBeginning(data) {

        let newNode = new Node(data);

        newNode.next = this.head;

        this.head = newNode;

        this.size++;
    }

    // Insert at End
    insertEnd(data) {

        let newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
        } else {

            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.size++;
    }

    // Delete Node by Value
    deleteNode(data) {

        if (this.head === null) {
            return false;
        }

        if (this.head.data === data) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let current = this.head;

        while (current.next !== null &&
               current.next.data !== data) {

            current = current.next;
        }

        if (current.next === null) {
            return false;
        }

        current.next = current.next.next;

        this.size--;

        return true;
    }

    // Search Node
    searchNode(data) {

        let current = this.head;

        let position = 0;

        while (current !== null) {

            if (current.data === data) {
                return position;
            }

            current = current.next;
            position++;
        }

        return -1;
    }

    // Clear Linked List
    clear() {

        this.head = null;
        this.size = 0;
    }
}


// Creating Linked List Object

let list = new LinkedList();

let highlightedValue = null;


// Get Input
function getInputValue() {

    let input = document.getElementById("linkedInput");

    if (input.value.trim() === "") {
        showLinkedMessage("Please enter a number!");
        return null;
    }

    return Number(input.value);
}


// Insert at Beginning
function insertBeginning() {

    let value = getInputValue();

    if (value === null) return;

    list.insertBeginning(value);

    highlightedValue = null;

    document.getElementById("linkedInput").value = "";

    showLinkedMessage(value + " inserted at beginning.");

    updateLinkedList();
}


// Insert at End
function insertEnd() {

    let value = getInputValue();

    if (value === null) return;

    list.insertEnd(value);

    highlightedValue = null;

    document.getElementById("linkedInput").value = "";

    showLinkedMessage(value + " inserted at end.");

    updateLinkedList();
}


// Delete Node
function deleteNode() {

    let value = getInputValue();

    if (value === null) return;

    let result = list.deleteNode(value);

    highlightedValue = null;

    if (result) {
        showLinkedMessage(value + " deleted successfully.");
    } else {
        showLinkedMessage(value + " not found!");
    }

    document.getElementById("linkedInput").value = "";

    updateLinkedList();
}


// Search Node
function searchNode() {

    let value = getInputValue();

    if (value === null) return;

    let position = list.searchNode(value);

    highlightedValue = position !== -1 ? value : null;

    if (position !== -1) {
        showLinkedMessage(
            value + " found at position " + (position + 1)
        );
    } else {
        showLinkedMessage(value + " not found!");
    }

    updateLinkedList();
}


// Clear Linked List
function clearLinkedList() {

    list.clear();

    highlightedValue = null;

    showLinkedMessage("Linked List cleared.");

    updateLinkedList();
}


// Update Visual Representation
function updateLinkedList() {

    let display = document.getElementById("linkedDisplay");

    display.innerHTML = "";

    if (list.head === null) {

        display.innerHTML = "<p>Linked List is empty.</p>";

    } else {

        let current = list.head;

        while (current !== null) {

            let node = document.createElement("div");

            node.className = "node-box";

            if (current.data === highlightedValue) {
                node.classList.add("found");
            }

            node.innerText = current.data;

            display.appendChild(node);

            let arrow = document.createElement("span");

            arrow.className = "node-arrow";
            arrow.innerText = "→";

            display.appendChild(arrow);

            current = current.next;
        }

        let nullBox = document.createElement("span");

        nullBox.className = "null-box";
        nullBox.innerText = "NULL";

        display.appendChild(nullBox);
    }

    document.getElementById("linkedSize").innerText =
        list.size;

    document.getElementById("headValue").innerText =
        list.head === null ? "None" : list.head.data;
}


// Display Message
function showLinkedMessage(message) {

    document.getElementById("linkedMessage").innerText =
        message;
}
