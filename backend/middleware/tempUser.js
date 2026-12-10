export function getTempUser(req) {
  const userId = req.header('x-user-id') || 'guest';
  const username = decodeURIComponent(req.header('x-username') || 'Gość');
  return { id: userId, username };
}