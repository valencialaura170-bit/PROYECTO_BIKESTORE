import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { errMsg } from '../config/api';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const enviar = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError('Complete todos los campos obligatorios');
    try {
      const u = await login(email, password);
      navigate(u.rol === 'admin' ? '/admin/dashboard' : '/');
    } catch (err) { setError(errMsg(err)); }
  };

  return (
    <section className="auth">
      <h1>Iniciar sesión</h1>
      <form onSubmit={enviar}>
        <label>Correo electrónico<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="alert error">{error}</p>}
        <button className="btn" type="submit">Ingresar</button>
      </form>
      <p><Link to="/recuperar">¿Olvidaste tu contraseña?</Link></p>
      <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </section>
  );
}
