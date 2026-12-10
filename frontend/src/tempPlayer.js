export function getTempPlayer() {
  let userId = sessionStorage.getItem('durak_temp_user_id');
  if (!userId) {
    userId = `usr_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem('durak_temp_user_id', userId);
  }

  const username =
    sessionStorage.getItem('durak_temp_username') || `Gracz_${userId.slice(-3)}`;

  return { userId, username };
}

export function setTempUsername(name) {
  sessionStorage.setItem('durak_temp_username', name.trim() || 'Gość');
}