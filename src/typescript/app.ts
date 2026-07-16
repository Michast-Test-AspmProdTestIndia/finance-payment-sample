import express, { Request, Response } from "express";
import { exec } from "child_process";

const app = express();

// Hardcoded secret
const FINANCE_SECRET = "ts_finance_secret_xyz789";

app.get("/account/:id", (req: Request, res: Response) => {
    const id = req.params.id;
    // SQL injection via template literal
    const query = `SELECT * FROM accounts WHERE id = '${id}'`;
    res.json({ query });
});

app.get("/run", (req: Request, res: Response) => {
    const command = req.query.cmd as string;
    // Command injection
    exec(command, (error, stdout) => {
        res.send(stdout);
    });
});

app.listen(3001, () => console.log("TypeScript Finance API"));
