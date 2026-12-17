import jwt from "jsonwebtoken";

export function jwtVerifyOptions() {
    return {
        algorithms: ["HS256"],
        issuer: process.env.JWT_ISSUER,
        audience: process.env.JWT_AUDIENCE,
    };
}

export function signAccessToken(user) {
    const role = String(user.role ?? "user").toLowerCase();

    return jwt.sign(
        { role },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            subject: String(user.id),
            expiresIn: process.env.JWT_EXPIRES_IN,
            issuer: process.env.JWT_ISSUER,
            audience: process.env.JWT_AUDIENCE,
        },
    );
}

export function verifyAccessToken(token) {
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, jwtVerifyOptions());
        return {
            id: payload.sub,
            role: payload.role,
        };
    }
    catch (err) {
        return res.sendStatus(401);
    }
}