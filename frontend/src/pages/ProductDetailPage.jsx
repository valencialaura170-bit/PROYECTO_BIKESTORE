import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { errMsg, imgUrl } from '../config/api';
import useAuth from '../hooks/useAuth';
import { useCart } from '../context/CartContext';
import { money, specs } from '../utils/format';

const TALLAS = ['XS', 'S', 'M', 'L', 'XL'];
const COLORES = ['Negro', 'Rojo', 'Azul', 'Blanco'];

export default function ProductDetailPage() {
  const { id } = useParams();
  const { user, isAdmin } = useAuth();
  const { add } = useCart();
  const navigate = useNavigate();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [talla, setTalla] = useState('');
  const [color, setColor] = useState('');

  useEffect(() => { api.get(`/productos/${id}`).then((r) => setP(r.data.producto)).catch((e) => setError(errMsg(e))); }, [id]);

  const agregar = async () => {
    if (!user) return navigate('/login');
    try {
      await add({ id_producto: p.id_producto, cantidad, talla: talla || null, color: color || null });
      setMsg('Agregado al carrito ✓');
    } catch (e) { setMsg(errMsg(e)); }
  };

  if (error) return <section className="container"><p className="alert error">{error}</p><Link to="/">Volver al catálogo</Link></section>;
  if (!p) return <section className="container"><p>Cargando…</p></section>;

  return (
    <section className="container detail">
      <div className="detail-img">{imgUrl(p.imagen) ? <img src={imgUrl(p.imagen)} alt={p.nombre} /> : <div className="noimg">Sin imagen</div>}</div>
      <div>
        <p className="crumb">{p.categoria}</p>
        <h1>{p.nombre}</h1>
        <p className="price big">{money(p.precio)}</p>
        <p className="muted">{p.stock > 0 ? `Disponible (${p.stock} unidades)` : 'Agotado'}</p>
        <ul className="specs">{specs(p.descripcion).map((s) => <li key={s}>✓ {s}</li>)}</ul>
        {!isAdmin && (
          <div className="form-row">
            <label>Talla<select value={talla} onChange={(e) => setTalla(e.target.value)}><option value="">—</option>{TALLAS.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label>Color<select value={color} onChange={(e) => setColor(e.target.value)}><option value="">—</option>{COLORES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label>Cantidad<input type="number" min="1" max={p.stock} value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} /></label>
          </div>
        )}
        {!isAdmin && <button className="btn" disabled={p.stock <= 0} onClick={agregar}>Agregar al carrito</button>}
        {msg && <p className="msg">{msg}</p>}
        <p><Link to="/">← Seguir comprando</Link></p>
      </div>
    </section>
  );
}
