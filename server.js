const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let history = [];

// Calculate API
app.post("/calculate", (req, res) => {
    const { expression } = req.body;

    try {
        const result = eval(expression);

        history.unshift(`${expression} = ${result}`);
        if (history.length > 5) history.pop();

        res.json({ result, history });
    } catch (err) {
        res.json({ result: "Invalid Expression", history });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});