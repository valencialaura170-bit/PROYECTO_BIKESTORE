import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errMsg } from '../config/api';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    try { const { data } = await api.post('/auth/reset-password', { token, password }); setOk(data.message); }
    catch (err) { setError(errMsg(err)); }
  };

  return (
    <section className="auth">
      <h1>Nueva contraseña</h1>
      <form onSubmit={enviar}>
        <label>Nueva contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <small className="muted">Mínimo 8 caracteres, una mayúscula y un número.</small>
        {error && <p className="alert error">{error}</p>}
        {ok && <p className="alert ok">{ok} <Link to="/login">Iniciar sesión</Link></p>}
        <button className="btn" type="submit">Guardar contraseña</button>
      </form>
    </section>
  );
}
