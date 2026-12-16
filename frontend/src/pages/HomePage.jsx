import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api, { errMsg } from '../config/api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const categoria = params.get('categoria') || '';
  const [orden, setOrden] = useState('');
  const [q, setQ] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => { api.get('/categorias').then((r) => setCategorias(r.data.categorias)).catch(() => {}); }, []);

  useEffect(() => {
    setCargando(true);
    api.get('/productos', { params: { categoria, orden, q } })
      .then((r) => { setProductos(r.data.productos); setError(''); })
      .catch((e) => setError(errMsg(e)))
      .finally(() => setCargando(false));
  }, [categoria, orden, q]);

  const elegir = (id) => (id ? setParams({ categoria: id }) : setParams({}));
  const titulo = categorias.find((c) => String(c.id_categoria) === categoria)?.nombre || 'Todos los productos';

  return (
    <section className="container">
      {!categoria && (
        <div className="hero">
          <div>
            <h2>Bienvenido a PROELITE BIKE STORE.</h2>
            <p>Somos una marca con sede principal en Pereira, Risaralda. Proporcionamos todo tipo de artículos y accesorios de ciclismo para entusiastas y profesionales, con mano de obra certificada para el mantenimiento de tus bicicletas.</p>
          </div>
          <img src="/tienda.jpg" alt="Tienda PROELITE BIKE STORE en Pereira" />
        </div>
      )}
      {!categoria && (
        <div className="cta">
          <div>
            <h2>Revisa nuestro catálogo</h2>
            <p>Bicicletas de ruta, MTB y para niños, más cascos, guantes, termos, gafas y luces.</p>
          </div>
          <a href="#catalogo" className="btn inline">Ver productos</a>
        </div>
      )}
      <div id="catalogo" className="anchor"></div>
      <p className="crumb">Colección</p>
      <h1>{titulo}</h1>
      <p className="muted">Bicicletas, guantes, cascos, termos, gafas y luces para equiparte mejor en cada salida.</p>

      <div className="toolbar">
        <input placeholder="Buscar producto" value={q} onChange={(e) => setQ(e.target.value)} />
        <label>Ordenar por:
          <select value={orden} onChange={(e) => setOrden(e.target.value)}>
            <option value="">Más recientes</option>
            <option value="precio_asc">Precio: menor a mayor</option>
            <option value="precio_desc">Precio: mayor a menor</option>
          </select>
        </label>
        <span className="muted">{productos.length} productos</span>
      </div>

      {error && <p className="alert error">{error}</p>}
      {!error && !cargando && productos.length === 0 && <p className="alert">No hay productos disponibles en este momento</p>}
      <div className="grid">{productos.map((p) => <ProductCard key={p.id_producto} p={p} />)}</div>
    </section>
  );
}
