import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function showRegister(req, res) {
    res.sendFile(path.join(__dirname, "../views/register.html"));
}