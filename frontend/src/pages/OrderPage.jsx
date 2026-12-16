import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errMsg } from '../config/api';
import { money } from '../utils/format';

export default function OrderPage() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { api.get(`/pedidos/${id}`).then((r) => setP(r.data.pedido)).catch((e) => setError(errMsg(e))); }, [id]);

  if (error) return <section className="container"><p className="alert error">{error}</p></section>;
  if (!p) return <section className="container"><p>Cargando…</p></section>;
  const ok = p.estado === 'pagado';

  return (
    <section className="container">
      <p className={`alert ${ok ? 'ok' : 'error'}`}>{ok ? '¡Pago exitoso! Tu pedido fue confirmado.' : 'El pago fue rechazado y el pedido quedó cancelado.'}</p>
      <h1>Pedido {p.numero_pedido}</h1>
      <p className="muted">Estado: <strong>{p.estado}</strong> · {new Date(p.created_at).toLocaleString('es-CO')}</p>
      <p>Envío a: {p.direccion_envio}, {p.ciudad} · Tel. {p.telefono}</p>
      <table className="cart-table">
        <thead><tr><th>Producto</th><th>Cantidad</th><th className="r">Subtotal</th></tr></thead>
        <tbody>
          {p.detalle.map((d) => (
            <tr key={d.id_detalle}>
              <td>{d.nombre}<div className="muted">{[d.talla && `Talla ${d.talla}`, d.color].filter(Boolean).join(' · ')}</div></td>
              <td>{d.cantidad}</td>
              <td className="r">{money(d.subtotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="total">Total: <span className="price big">{money(p.total)}</span></p>
      {p.pago && <p className="muted">Pago {p.pago.estado} · {p.pago.metodo} terminada en {p.pago.ultimos_digitos}</p>}
      <Link to="/" className="btn inline">Seguir comprando</Link>
    </section>
  );
}
