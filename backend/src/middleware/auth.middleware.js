import { verifyAccessToken } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
    const authorization = req.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
        return res.sendStatus(401);
    }

    const token = authorization.slice(7);
    const user = verifyAccessToken(token);

    if (!user) {
        return res.sendStatus(401);
    }

    req.user = user;
    next();
}