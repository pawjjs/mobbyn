export function login(req, res) {

}

export function register(req, res) {

}

export function logout(req, res) {
    res.sendStatus(204);
}

export function me(req, res) {
    res.json({ userId: req.user.id, role: req.user.role });
}

