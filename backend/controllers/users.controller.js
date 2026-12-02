import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as userService from '../services/usersService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const showUsers = (req, res) => {
  res.sendFile(path.join(__dirname, '../views/users.html'));
};

export const getUsers = async (req, res) => {
    res.json(await userService.getUsersDB());
}