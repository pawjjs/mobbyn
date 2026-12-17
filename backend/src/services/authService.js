import argon2 from "argon2";
import * as usersService from "./usersService.js";

function authError(statusCode, message) {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
}

const passwordHash = await argon2.hash("duren");

export async function register({ email, password, username }) {
    const normalizedEmail = email.trim().toLowerCase();

    if (await usersService.findByEmail(normalizedEmail)) {
        throw authError(409, "Konto z tym adresem e-mail już istnieje");
    }

    const passwordHash = await argon2.hash(password);
    return usersService.createUser({
        username: username.trim(),
        email: normalizedEmail,
        passwordHash,
    });
}

export async function verifyCredentials({ email, password }) {
    const user = await usersService.findByEmail(email.trim().toLowerCase());
    const hash = user?.password ?? passwordHash;
    let valid = false;
    try {
        valid = await argon2.verify(hash, password);
    } catch {
        valid = false;
    }

    if (!user || !valid) {
        throw authError(401, "Nieprawidłowy e-mail lub hasło");
    }

    return user;
}