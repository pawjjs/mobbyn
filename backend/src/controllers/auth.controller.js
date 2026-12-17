import * as authService from "../services/authService.js";
import { signAccessToken } from "../utils/jwt.js";
import { toPublicUser } from "../dto/toPublicUser.js";

function sendAuthError(err, res) {
    if (err.statusCode) {
        return res.status(err.statusCode).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: "Server error" });
}

export async function register(req, res) {
    try {
        const { email, password, username } = req.body ?? {};

        if (!email || !password || !username) {
            return res.status(400).json({ error: "Brak wymaganych pól" });
        }
        if (password.length < 8) {
            return res.status(400).json({ error: "Hasło musi mieć mninimum 8 znaków" });
        }

        const user = await authService.register({ email, password, username });
        const accessToken = signAccessToken(user);
        res.status(201).json({ user: toPublicUser(user), accessToken });
    } catch (err) {
        sendAuthError(err, res);
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body ?? {};

        if (!email || !password) {
            return res.status(400).json({ error: "Brak wymaganych pól" });
        }

        const user = await authService.verifyCredentials({ email, password });
        const accessToken = signAccessToken(user);
        res.json({ user: toPublicUser(user), accessToken });
    } catch (err) {
        sendAuthError(err, res);
    }
}

export function logout(req, res) {
    res.sendStatus(204);
}

export function me(req, res) {
    res.json({ userId: req.user.id, role: req.user.role });
}