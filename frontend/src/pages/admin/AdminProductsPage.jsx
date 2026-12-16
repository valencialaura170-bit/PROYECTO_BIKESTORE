import { useCallback, useEffect, useState } from 'react';
import api, { errMsg, imgUrl } from '../../config/api';
import { money } from '../../utils/format';

const vacio = { nombre: '', descripcion: '', precio: '', stock: '', id_categoria: '' };

export default function AdminProductsPage() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [q, setQ] = useState('');
  const [categoria, setCategoria] = useState('');
  const [estado, setEstado] = useState('');
  const [form, setForm] = useState(null);
  const [imagen, setImagen] = useState(null);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [nuevaCat, setNuevaCat] = useState('');

  const cargar = useCallback(() => {
    api.get('/productos/admin/todos', { params: { q, categoria, estado } })
      .then((r) => setProductos(r.data.productos))
      .catch((e) => setMsg({ type: 'error', text: errMsg(e) }));
  }, [q, categoria, estado]);

  useEffect(() => { cargar(); }, [cargar]);
  useEffect(() => { api.get('/categorias').then((r) => setCategorias(r.data.categorias)); }, []);

  const guardar = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    ['nombre', 'descripcion', 'precio', 'stock', 'id_categoria'].forEach((k) => fd.append(k, form[k] ?? ''));
    if (imagen) fd.append('imagen', imagen);
    try {
      const { data } = form.id_producto ? await api.put(`/productos/${form.id_producto}`, fd) : await api.post('/productos', fd);
      setMsg({ type: 'ok', text: data.message });
      setForm(null); setImagen(null); cargar();
    } catch (err) { setMsg({ type: 'error', text: errMsg(err) }); }
  };

  const crearCategoria = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/categorias', { nombre: nuevaCat });
      setMsg({ type: 'ok', text: data.message }); setNuevaCat('');
      api.get('/categorias').then((r) => setCategorias(r.data.categorias));
    } catch (err) { setMsg({ type: 'error', text: errMsg(err) }); }
  };

  const cambiarEstado = async (p) => {
    try {
      const { data } = await api.patch(`/productos/${p.id_producto}/estado`, { activo: !p.activo });
      setMsg({ type: 'ok', text: data.message }); cargar();
    } catch (err) { setMsg({ type: 'error', text: errMsg(err) }); }
  };

  return (
    <section className="container">
      <div className="cart-head"><h1>Administrar productos</h1><button className="btn inline" onClick={() => { setForm({ ...vacio }); setImagen(null); }}>+ Nuevo producto</button></div>
      {msg.text && <p className={`alert ${msg.type}`}>{msg.text}</p>}

      <form className="toolbar" onSubmit={crearCategoria}>
        <input placeholder="Nueva categoría (ej. Accesorios)" value={nuevaCat} onChange={(e) => setNuevaCat(e.target.value)} />
        <button className="btn inline" type="submit">+ Agregar categoría</button>
      </form>

      <div className="toolbar">
        <input placeholder="Buscar producto" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
        </select>
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="">Activos e inactivos</option><option value="1">Solo activos</option><option value="0">Solo inactivos</option>
        </select>
      </div>

      {form && (
        <form className="panel" onSubmit={guardar}>
          <h2>{form.id_producto ? 'Editar producto' : 'Nuevo producto'}</h2>
          <label>Nombre<input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></label>
          <label>Descripción y características<textarea rows="3" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} /></label>
          <div className="form-row">
            <label>Precio<input type="number" min="0" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} /></label>
            <label>Existencias<input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
            <label>Categoría
              <select value={form.id_categoria} onChange={(e) => setForm({ ...form, id_categoria: e.target.value })}>
                <option value="">Seleccione</option>
                {categorias.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
              </select>
            </label>
          </div>
          <label>Imagen<input type="file" accept="image/*" onChange={(e) => setImagen(e.target.files[0])} /></label>
          <div className="form-row"><button className="btn" type="submit">Guardar</button><button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancelar</button></div>
        </form>
      )}

      <table className="cart-table">
        <thead><tr><th>Producto</th><th>Categoría</th><th className="r">Precio</th><th className="r">Stock</th><th>Estado</th><th></th></tr></thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id_producto} className={p.activo ? '' : 'off'}>
              <td><div className="cart-prod"><div className="thumb small">{imgUrl(p.imagen) ? <img src={imgUrl(p.imagen)} alt="" /> : <span>—</span>}</div>{p.nombre}</div></td>
              <td>{p.categoria}</td>
              <td className="r">{money(p.precio)}</td>
              <td className="r">{p.stock}</td>
              <td>{p.activo ? 'Activo' : 'Inactivo'}</td>
              <td className="r">
                <button className="link" onClick={() => { setForm({ ...p }); setImagen(null); window.scrollTo(0, 0); }}>Editar</button>{' · '}
                <button className="link" onClick={() => cambiarEstado(p)}>{p.activo ? 'Inactivar' : 'Activar'}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {productos.length === 0 && <p className="alert">No se encontraron productos con los criterios indicados</p>}
    </section>
  );
}
