import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { errMsg, imgUrl } from '../config/api';
import { money } from '../utils/format';

const TALLAS = ['XS', 'S', 'M', 'L', 'XL'];
const COLORES = ['Negro', 'Rojo', 'Azul', 'Blanco'];

export default function CartPage() {
  const { cart, selected, selectedTotal, toggle, toggleAll, update, remove } = useCart();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const run = async (fn) => { try { setError(''); await fn(); } catch (e) { setError(errMsg(e)); } };

  if (cart.items.length === 0) {
    return (
      <section className="container">
        <h1>Tu carrito</h1>
        <p className="alert">Su carrito está vacío</p>
        <Link to="/" className="btn inline">Seguir comprando</Link>
      </section>
    );
  }

  return (
    <section className="container cart-page">
      <div className="cart-head">
        <h1>Tu carrito</h1>
        <Link to="/">Seguir comprando</Link>
      </div>
      <div className="cart-tools">
        <label><input type="checkbox" checked={selected.length === cart.items.length} onChange={toggleAll} /> Seleccionar todo ({cart.items.length})</label>
        <button className="link" disabled={!selected.length} onClick={() => run(() => remove(selected))}>🗑 Eliminar seleccionados ({selected.length})</button>
      </div>
      {error && <p className="alert error">{error}</p>}

      <table className="cart-table">
        <thead><tr><th>Producto</th><th>Cantidad</th><th className="r">Total</th></tr></thead>
        <tbody>
          {cart.items.map((i) => (
            <tr key={i.id_item}>
              <td>
                <div className="cart-prod">
                  <input type="checkbox" checked={selected.includes(i.id_item)} onChange={() => toggle(i.id_item)} />
                  <div className="thumb">{imgUrl(i.imagen) ? <img src={imgUrl(i.imagen)} alt="" /> : <span>Sin imagen</span>}</div>
                  <div>
                    <strong>{i.nombre}</strong>
                    <div>{money(i.precio)}</div>
                    <div className="muted">{[i.talla && `Talla: ${i.talla}`, i.color && `Color: ${i.color}`].filter(Boolean).join(' · ')}</div>
                    <div className="mini">
                      <button className="link" onClick={() => setEditing(editing === i.id_item ? null : i.id_item)}>✎ Editar</button>
                      <button className="link" onClick={() => run(() => remove([i.id_item]))}>🗑 Eliminar</button>
                    </div>
                    {editing === i.id_item && (
                      <div className="form-row edit">
                        <label>Talla<select value={i.talla || ''} onChange={(e) => run(() => update(i.id_item, { talla: e.target.value || null }))}><option value="">—</option>{TALLAS.map((t) => <option key={t}>{t}</option>)}</select></label>
                        <label>Color<select value={i.color || ''} onChange={(e) => run(() => update(i.id_item, { color: e.target.value || null }))}><option value="">—</option>{COLORES.map((c) => <option key={c}>{c}</option>)}</select></label>
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td>
                <div className="qty">
                  <button disabled={i.cantidad <= 1} onClick={() => run(() => update(i.id_item, { cantidad: i.cantidad - 1 }))}>−</button>
                  <span>{i.cantidad}</span>
                  <button onClick={() => run(() => update(i.id_item, { cantidad: i.cantidad + 1 }))}>+</button>
                </div>
              </td>
              <td className="r">{money(i.subtotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-foot">
        <p><strong>Subtotal ({selected.length} seleccionados)</strong> <span className="price big">{money(selectedTotal)}</span></p>
        <p className="muted">Impuestos incluidos. Solo se pagan los productos seleccionados; el envío se calcula al pagar.</p>
        <button className="btn" disabled={!selected.length} onClick={() => navigate('/pago')}>Pagar selección ({selected.length})</button>
      </div>
    </section>
  );
}
