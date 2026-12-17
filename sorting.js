
// Array creation
let array = [];

const ARRAY_SIZE = 12;

let isSorting = false;


// Generate Random Array
function generateArray() {

    if (isSorting) return;

    array = [];

    for (let i = 0; i < ARRAY_SIZE; i++) {

        let value = Math.floor(Math.random() * 90) + 10;

        array.push(value);
    }

    document.getElementById("arraySize").innerText =
        array.length;

    document.getElementById("sortStatus").innerText = "Ready";

    showSortingMessage("New random array generated.");

    displayArray();
}


// Display Array as Bars
function displayArray(first = -1, second = -1, sorted = []) {

    let container = document.getElementById("barContainer");

    container.innerHTML = "";

    for (let i = 0; i < array.length; i++) {

        let bar = document.createElement("div");

        bar.className = "bar";

        bar.style.height = array[i] * 3 + "px";

        if (sorted.includes(i)) {
            bar.classList.add("sorted");
        }

        else if (i === first || i === second) {
            bar.classList.add("comparing");
        }

        container.appendChild(bar);
    }
}


// Animation Delay
function sleep() {

    let speed = Number(
        document.getElementById("speed").value
    );

    return new Promise(resolve => setTimeout(resolve, speed));
}


// Show Message
function showSortingMessage(message) {

    document.getElementById("sortingMessage").innerText =
        message;
}


// Disable Buttons During Sorting
function setButtons(disabled) {

    let buttons = document.querySelectorAll(
        ".sorting-controls button"
    );

    buttons.forEach(button => {
        button.disabled = disabled;
    });
}


// Bubble Sort
async function startBubbleSort() {

    if (isSorting) return;

    await runSorting(bubbleSort);
}


async function bubbleSort() {

    let n = array.length;

    let sorted = [];

    for (let i = 0; i < n - 1; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            displayArray(j, j + 1, sorted);

            await sleep();

            if (array[j] > array[j + 1]) {

                let temp = array[j];

                array[j] = array[j + 1];

                array[j + 1] = temp;
            }

        }

        sorted.push(n - i - 1);
    }

    sorted.push(0);

    displayArray(-1, -1, sorted);
}


// Selection Sort
async function startSelectionSort() {

    if (isSorting) return;

    await runSorting(selectionSort);
}


async function selectionSort() {

    let n = array.length;

    let sorted = [];

    for (let i = 0; i < n - 1; i++) {

        let minIndex = i;

        for (let j = i + 1; j < n; j++) {

            displayArray(minIndex, j, sorted);

            await sleep();

            if (array[j] < array[minIndex]) {

                minIndex = j;
            }
        }

        let temp = array[i];

        array[i] = array[minIndex];

        array[minIndex] = temp;

        sorted.push(i);

        displayArray(-1, -1, sorted);

        await sleep();
    }

    sorted.push(n - 1);

    displayArray(-1, -1, sorted);
}


// Insertion Sort
async function startInsertionSort() {

    if (isSorting) return;

    await runSorting(insertionSort);
}


async function insertionSort() {

    let n = array.length;

    let sorted = [];

    for (let i = 1; i < n; i++) {

        let key = array[i];

        let j = i - 1;

        while (j >= 0 && array[j] > key) {

            displayArray(j, j + 1, sorted);

            await sleep();

            array[j + 1] = array[j];

            j--;
        }

        array[j + 1] = key;

        sorted = Array.from(
            { length: i + 1 },
            (_, index) => index
        );

        displayArray(-1, -1, sorted);

        await sleep();
    }

    displayArray(-1, -1, Array.from(
        { length: n },
        (_, index) => index
    ));
}


// Common Sorting Function
async function runSorting(sortFunction) {

    isSorting = true;

    setButtons(true);

    document.getElementById("sortStatus").innerText =
        "Sorting...";

    showSortingMessage("Sorting in progress...");

    try {

        await sortFunction();

        document.getElementById("sortStatus").innerText =
            "Completed";

        showSortingMessage("Array sorted successfully!");

    } catch (error) {

        showSortingMessage("Something went wrong.");

        document.getElementById("sortStatus").innerText =
            "Error";

        console.error(error);

    } finally {

        isSorting = false;

        setButtons(false);
    }
}


// Reset Array
function resetArray() {

    if (isSorting) return;

    generateArray();
}


// Initial Array
generateArray();
