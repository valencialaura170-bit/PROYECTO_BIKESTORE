import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../config/api';
import { money } from '../utils/format';

export default function MyOrdersPage() {
  const [pedidos, setPedidos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => { api.get('/pedidos/mios').then((r) => setPedidos(r.data.pedidos)).catch((e) => setError(errMsg(e))); }, []);

  return (
    <section className="container">
      <h1>Mis pedidos</h1>
      {error && <p className="alert error">{error}</p>}
      {!error && pedidos.length === 0 && <p className="alert">Aún no tienes pedidos.</p>}
      {pedidos.length > 0 && (
        <table className="cart-table">
          <thead><tr><th>Pedido</th><th>Fecha</th><th>Estado</th><th className="r">Total</th></tr></thead>
          <tbody>
            {pedidos.map((p) => (
              <tr key={p.id_pedido}>
                <td><Link to={`/pedido/${p.id_pedido}`}>{p.numero_pedido}</Link></td>
                <td>{new Date(p.created_at).toLocaleDateString('es-CO')}</td>
                <td>{p.estado}</td>
                <td className="r">{money(p.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
