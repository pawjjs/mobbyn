export function toPublicUser(user) {
    if (!user) return null;

    return {
        id: user.id,
        email: user.email,
        username: user.username,
        displayName: user.displayName ?? user.username,
        role: user.role ?? user.role_name,
        points: user.points ?? 0,
        createdAt: user.created_at ?? user.createdAt,
    };
}