
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

let root = null;

function insertNode() {
    let input = document.getElementById("treeValue");
    let value = Number(input.value);

    if (input.value.trim() === "") {
        showTreeMessage("Please enter a number.");
        return;
    }

    if (!Number.isFinite(value)) {
        showTreeMessage("Enter a valid number.");
        return;
    }

    root = insert(root, value);
    input.value = "";
    displayTree();
    showTreeMessage("Node inserted successfully!");
}

function insert(node, value) {
    if (node === null) {
        return new Node(value);
    }

    if (value < node.value) {
        node.left = insert(node.left, value);
    } else if (value > node.value) {
        node.right = insert(node.right, value);
    }

    return node;
}

function searchNode() {
    let value = document.getElementById("treeValue").value;

    if (value.trim() === "") {
        showTreeMessage("Please enter a number to search.");
        return;
    }

    let result = search(root, Number(value));

    if (result) {
        showTreeMessage("Node found: " + value);
    } else {
        showTreeMessage("Node not found!");
    }
}

function search(node, value) {
    if (node === null) return false;
    if (node.value === value) return true;

    if (value < node.value) {
        return search(node.left, value);
    }

    return search(node.right, value);
}

function clearTree() {
    root = null;
    displayTree();
    document.getElementById("traversalResult").innerText =
        "No traversal performed yet.";
    showTreeMessage("Tree cleared successfully.");
}

function traverse(type) {
    let result = [];

    function inorder(node) {
        if (node === null) return;
        inorder(node.left);
        result.push(node.value);
        inorder(node.right);
    }

    function preorder(node) {
        if (node === null) return;
        result.push(node.value);
        preorder(node.left);
        preorder(node.right);
    }

    function postorder(node) {
        if (node === null) return;
        postorder(node.left);
        postorder(node.right);
        result.push(node.value);
    }

    if (type === "inorder") inorder(root);
    if (type === "preorder") preorder(root);
    if (type === "postorder") postorder(root);

    document.getElementById("traversalResult").innerText =
        result.length ? result.join(" → ") : "Tree is empty.";
}

function displayTree() {
    let container = document.getElementById("treeContainer");
    container.innerHTML = "";

    if (root === null) {
        container.innerText = "Tree is empty";
        return;
    }

    let svg = document.createElementNS(
        "http://www.w3.org/2000/svg", "svg"
    );

    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "400");
    svg.setAttribute("viewBox", "0 0 800 400");

    function draw(node, x, y, gap) {
        if (!node) return;

        if (node.left) {
            addLine(svg, x, y, x - gap, y + 75);
            draw(node.left, x - gap, y + 75, gap / 2);
        }

        if (node.right) {
            addLine(svg, x, y, x + gap, y + 75);
            draw(node.right, x + gap, y + 75, gap / 2);
        }

        let circle = document.createElementNS(
            "http://www.w3.org/2000/svg", "circle"
        );

        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", "20");
        circle.setAttribute("fill", "#0ea5e9");

        let text = document.createElementNS(
            "http://www.w3.org/2000/svg", "text"
        );

        text.setAttribute("x", x);
        text.setAttribute("y", y + 5);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "white");
        text.textContent = node.value;

        svg.appendChild(circle);
        svg.appendChild(text);
    }

    draw(root, 400, 40, 180);
    container.appendChild(svg);
}

function addLine(svg, x1, y1, x2, y2) {
    let line = document.createElementNS(
        "http://www.w3.org/2000/svg", "line"
    );

    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);
    line.setAttribute("stroke", "#94a3b8");
    line.setAttribute("stroke-width", "2");

    svg.appendChild(line);
}

function showTreeMessage(message) {
    document.getElementById("treeMessage").innerText = message;
}

displayTree();
