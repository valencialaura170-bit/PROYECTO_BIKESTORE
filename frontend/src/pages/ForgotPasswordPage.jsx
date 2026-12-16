import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../config/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [link, setLink] = useState('');

  const enviar = async (e) => {
    e.preventDefault();
    setError(''); setLink('');
    try { const { data } = await api.post('/auth/forgot-password', { email }); setLink(data.resetLink); }
    catch (err) { setError(errMsg(err)); }
  };

  return (
    <section className="auth">
      <h1>Recuperar contraseña</h1>
      <form onSubmit={enviar}>
        <label>Correo electrónico<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        {error && <p className="alert error">{error}</p>}
        <button className="btn" type="submit">Enviar instrucciones</button>
      </form>
      {link && (
        <p className="alert ok">
          Como este proyecto no envía correos, use este enlace para restablecer su contraseña:<br />
          <a href={link}>{link}</a>
        </p>
      )}
      <p><Link to="/login">Volver a iniciar sesión</Link></p>
    </section>
  );
}
