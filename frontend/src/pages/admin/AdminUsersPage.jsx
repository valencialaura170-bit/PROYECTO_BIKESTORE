import { useCallback, useEffect, useState } from 'react';
import api, { errMsg } from '../../config/api';
import useAuth from '../../hooks/useAuth';

export default function AdminUsersPage() {
  const { user: yo } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });

  const cargar = useCallback(() => {
    api.get('/usuarios', { params: { q } }).then((r) => setUsuarios(r.data.usuarios)).catch((e) => setMsg({ type: 'error', text: errMsg(e) }));
  }, [q]);
  useEffect(() => { cargar(); }, [cargar]);

  const accion = async (fn) => {
    try { const { data } = await fn(); setMsg({ type: 'ok', text: data.message }); cargar(); }
    catch (e) { setMsg({ type: 'error', text: errMsg(e) }); }
  };

  return (
    <section className="container">
      <h1>Administrar usuarios</h1>
      {msg.text && <p className={`alert ${msg.type}`}>{msg.text}</p>}
      <div className="toolbar"><input placeholder="Buscar por nombre o correo" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <table className="cart-table">
        <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th><th></th></tr></thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id_usuario}>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>
                <select value={u.rol} disabled={u.id_usuario === yo.id} onChange={(e) => accion(() => api.patch(`/usuarios/${u.id_usuario}/rol`, { rol: e.target.value }))}>
                  <option value="cliente">cliente</option><option value="admin">admin</option>
                </select>
              </td>
              <td>{u.activo ? 'Activa' : 'Desactivada'}</td>
              <td className="r">
                {u.id_usuario !== yo.id && (
                  <button className="link" onClick={() => accion(() => api.patch(`/usuarios/${u.id_usuario}/estado`, { activo: !u.activo }))}>
                    {u.activo ? 'Desactivar' : 'Activar'}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {usuarios.length === 0 && <p className="alert">No se encontraron usuarios</p>}
    </section>
  );
}
