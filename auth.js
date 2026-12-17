// auth.js — модуль авторизации пользователя
export function login(username, password) {
  if (!username || !password) {
    throw new Error('Введите логин и пароль');
  }
  if (password.length < 6) {
    throw new Error('Пароль должен быть не менее 6 символов');
  }
  return { username, token: 'fake-jwt-token' };
}

export function logout() {
  return null;
}