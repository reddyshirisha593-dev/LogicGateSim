let inputA = 0;
let inputB = 0;

function toggleInput(input) {
    if (input === "A") {
        inputA = inputA === 0 ? 1 : 0;
    } else {
        inputB = inputB === 0 ? 1 : 0;
    }

    updateInputButtons();
    simulate();
}

function updateInputButtons() {
    const buttonA = document.getElementById("inputA");
    const buttonB = document.getElementById("inputB");

    buttonA.textContent = inputA;
    buttonB.textContent = inputB;

    buttonA.className = inputA === 1
        ? "input-btn on"
        : "input-btn off";

    buttonB.className = inputB === 1
        ? "input-btn on"
        : "input-btn off";
}

function calculateOutput(gate, a, b) {
    switch (gate) {

        case "AND":
            return a & b;

        case "OR":
            return a | b;

        case "NOT":
            return a ? 0 : 1;

        case "NAND":
            return (a & b) ? 0 : 1;

        case "NOR":
            return (a | b) ? 0 : 1;

        case "XOR":
            return a ^ b;

        case "XNOR":
            return (a ^ b) ? 0 : 1;

        default:
            return 0;
    }
}

function simulate() {
    const gate = document.getElementById("gate").value;

    const output = calculateOutput(gate, inputA, inputB);

    const outputElement = document.getElementById("output");
    const outputText = document.getElementById("outputText");
    const gateSymbol = document.getElementById("gateSymbol");

    outputElement.textContent = output;
    gateSymbol.textContent = gate;

    if (output === 1) {
        outputElement.className = "output on";
        outputText.textContent = "Output is HIGH";
    } else {
        outputElement.className = "output off";
        outputText.textContent = "Output is LOW";
    }

    generateTruthTable(gate);
}

function generateTruthTable(gate) {
    const table = document.getElementById("truthTable");

    table.innerHTML = "";

    if (gate === "NOT") {
        const values = [0, 1];

        values.forEach(a => {
            const output = calculateOutput(gate, a, 0);

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${a}</td>
                <td>-</td>
                <td>${output}</td>
            `;

            table.appendChild(row);
        });

        return;
    }

    for (let a = 0; a <= 1; a++) {
        for (let b = 0; b <= 1; b++) {

            const output = calculateOutput(gate, a, b);

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${a}</td>
                <td>${b}</td>
                <td>${output}</td>
            `;

            table.appendChild(row);
        }
    }
}

function resetSimulator() {
    inputA = 0;
    inputB = 0;

    document.getElementById("gate").value = "AND";

    updateInputButtons();
    simulate();
}

// Start simulator
updateInputButtons();
simulate();
