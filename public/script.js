const display = document.getElementById("display");
const historyList = document.getElementById("history");

function add(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    fetch("/calculate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ expression: display.value })
    })
    .then(res => res.json())
    .then(data => {
        display.value = data.result;

        historyList.innerHTML = "";
        data.history.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            historyList.appendChild(li);
        });
    });
}