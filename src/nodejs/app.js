const express = require("express");
const { exec } = require("child_process");
const app = express();

// Hardcoded secret for CodeQL
const API_SECRET = "finance_secret_key_12345";

app.get("/balance/:account", (req, res) => {
    // Command injection vulnerability
    exec(`get_balance ${req.params.account}`, (err, stdout) => {
        res.send(stdout);
    });
});

app.get("/report", (req, res) => {
    // SQL injection via string concatenation
    const query = "SELECT * FROM reports WHERE id = " + req.query.id;
    res.send(query);
});

app.listen(3000, () => console.log("Finance API running"));
