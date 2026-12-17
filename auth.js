export function login(username, password) {
  if (!username || !password) {
    throw new Error('Введите логин и пароль');
  }
  return { username, token: 'fake-jwt-token' };
}

export function logout() {
  return null;
}