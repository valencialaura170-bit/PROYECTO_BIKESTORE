import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import api, { errMsg } from '../config/api';
import { useCart } from '../context/CartContext';
import { money } from '../utils/format';

export default function CheckoutPage() {
  const { selectedItems, selectedTotal, selected, load } = useCart();
  const navigate = useNavigate();
  const [f, setF] = useState({ direccion_envio: '', ciudad: '', telefono: '', metodo: 'tarjeta', numero: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  if (selectedItems.length === 0) return <Navigate to="/carrito" replace />;

  const pagar = async (e) => {
    e.preventDefault();
    setError('');
    if (![f.direccion_envio, f.ciudad, f.telefono, f.numero].every((v) => v.trim())) {
      return setError('Complete todos los campos obligatorios de envío y pago');
    }
    setEnviando(true);
    try {
      const { data } = await api.post('/pedidos/checkout', { ...f, items: selected });
      await load();
      navigate(`/pedido/${data.id_pedido}`);
    } catch (err) { setError(errMsg(err)); }
    finally { setEnviando(false); }
  };

  return (
    <section className="container checkout">
      <div>
        <h1>Resumen del pedido</h1>
        <table className="cart-table">
          <tbody>
            {selectedItems.map((i) => (
              <tr key={i.id_item}>
                <td>{i.nombre}<div className="muted">{[i.talla && `Talla ${i.talla}`, i.color].filter(Boolean).join(' · ')}</div></td>
                <td>x{i.cantidad}</td>
                <td className="r">{money(i.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="total">Total a pagar: <span className="price big">{money(selectedTotal)}</span></p>
        <Link to="/carrito">← Volver al carrito</Link>
      </div>

      <form onSubmit={pagar} className="panel">
        <h2>Datos de envío</h2>
        <label>Dirección<input value={f.direccion_envio} onChange={set('direccion_envio')} /></label>
        <label>Ciudad<input value={f.ciudad} onChange={set('ciudad')} /></label>
        <label>Teléfono<input value={f.telefono} onChange={set('telefono')} inputMode="numeric" /></label>
        <h2>Pago simulado</h2>
        <label>Método
          <select value={f.metodo} onChange={set('metodo')}><option value="tarjeta">Tarjeta</option><option value="transferencia">Transferencia</option></select>
        </label>
        <label>Número de cuenta o tarjeta<input value={f.numero} onChange={set('numero')} inputMode="numeric" placeholder="Solo números" /></label>
        <small className="muted">Es una simulación. Un número que termine en 0000 simula un pago rechazado.</small>
        {error && <p className="alert error">{error}</p>}
        <button className="btn" type="submit" disabled={enviando}>{enviando ? 'Procesando…' : 'Confirmar pago'}</button>
      </form>
    </section>
  );
}
