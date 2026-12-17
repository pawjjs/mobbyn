import jwt from "jsonwebtoken";
import { jwtVerifyOptions } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
    const authorization = req.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return res.sendStatus(401);
    }

    const token = authorization.slice(7);

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, jwtVerifyOptions());
        req.user = {
            id: payload.sub,
            role: payload.role,
        };
        next();
    } catch {
        return res.sendStatus(401);
    }
}