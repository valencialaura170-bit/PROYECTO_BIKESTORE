import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { useCart } from '../context/CartContext';
import { errMsg, imgUrl } from '../config/api';
import { money, specs } from '../utils/format';

export default function ProductCard({ p }) {
  const { user, isAdmin } = useAuth();
  const { add } = useCart();
  const navigate = useNavigate();
  const [msg, setMsg] = useState('');

  const agregar = async () => {
    if (!user) return navigate('/login');
    try { await add({ id_producto: p.id_producto, cantidad: 1 }); setMsg('Agregado al carrito ✓'); }
    catch (e) { setMsg(errMsg(e)); }
    setTimeout(() => setMsg(''), 2500);
  };

  const agotado = p.stock <= 0;
  return (
    <article className="card">
      <Link to={`/producto/${p.id_producto}`} className="card-img">
        {imgUrl(p.imagen) ? <img src={imgUrl(p.imagen)} alt={p.nombre} /> : <div className="noimg">Sin imagen</div>}
        <span className={`badge ${agotado ? 'out' : ''}`}>{agotado ? 'Agotado' : 'Disponible'}</span>
      </Link>
      <h3>{p.nombre}</h3>
      <p className="price">{money(p.precio)}</p>
      <ul className="specs">{specs(p.descripcion).map((s) => <li key={s}>✓ {s}</li>)}</ul>
      {!isAdmin && (
        <button className="btn" disabled={agotado} onClick={agregar}>Agregar al carrito</button>
      )}
      {msg && <p className="msg">{msg}</p>}
    </article>
  );
}
