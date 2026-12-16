import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { errMsg } from '../config/api';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [f, setF] = useState({ nombre: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    if (!f.nombre.trim() || !f.email.trim() || !f.password) return setError('Complete todos los campos obligatorios');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return setError('Ingrese un correo electrónico válido');
    if (f.password.length < 8 || !/[A-Z]/.test(f.password) || !/\d/.test(f.password)) {
      return setError('La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número');
    }
    try {
      await api.post('/auth/register', f);
      setOk('Registro exitoso. Ya puedes iniciar sesión.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) { setError(errMsg(err)); }
  };

  return (
    <section className="auth">
      <h1>Crear cuenta</h1>
      <form onSubmit={enviar}>
        <label>Nombre completo<input value={f.nombre} onChange={set('nombre')} /></label>
        <label>Correo electrónico<input type="email" value={f.email} onChange={set('email')} /></label>
        <label>Contraseña<input type="password" value={f.password} onChange={set('password')} /></label>
        <small className="muted">Mínimo 8 caracteres, una mayúscula y un número.</small>
        {error && <p className="alert error">{error}</p>}
        {ok && <p className="alert ok">{ok}</p>}
        <button className="btn" type="submit">Registrarme</button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </section>
  );
}
