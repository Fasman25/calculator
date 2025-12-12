let currentInput = "";
let historyList = [];

function press(value) {
    currentInput += value;
    document.getElementById("display").value = currentInput;
}

function clearDisplay() {
    currentInput = "";
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        let result = eval(currentInput);
        
        // Save to history
        let record = `${currentInput} = ${result}`;
        historyList.push(record);

        updateHistory();

        // Show result
        currentInput = result.toString();
        document.getElementById("display").value = currentInput;

    } catch (error) {
        document.getElementById("display").value = "Error";
        currentInput = "";
    }
}

function updateHistory() {
    const historyElement = document.getElementById("history");
    historyElement.innerHTML = "";

    historyList.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        historyElement.appendChild(li);
    });
}
