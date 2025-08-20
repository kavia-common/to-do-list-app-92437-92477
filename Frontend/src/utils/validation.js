export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
  return re.test(String(email || '').toLowerCase());
}

export function required(value) {
  return value !== undefined && value !== null && String(value).trim().length > 0;
}

export function minLength(value, n) {
  return String(value || '').length >= n;
}
