import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as userService from "../../services/usersService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const showUsers = (req, res) => {
  res.sendFile(path.join(__dirname, '../views/users.html'));
};

export const getUsers = async (req, res) => {
    res.json(await userService.getUsersDB());
}

const allowedValues = [10, -10];

export const changePoints = async (req, res) => {
    try {
        const { value } = req.body;
        if (!allowedValues.includes(value)) {
            return res.status(400).json({ error: 'Invalid value' });
        }

        const user = await userService.changePointsDB(req.params.id, value);
        if (!user) return res.status(404).json({ error: 'User not found' });

        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
};