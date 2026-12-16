const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '');
// mínimo 8 caracteres, una mayúscula y un número
const passwordOk = (v) => typeof v === 'string' && v.length >= 8 && /[A-Z]/.test(v) && /\d/.test(v);
const onlyDigits = (v) => /^\d+$/.test(String(v || ''));
module.exports = { isEmail, passwordOk, onlyDigits };
