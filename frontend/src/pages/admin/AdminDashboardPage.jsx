import { useCallback, useEffect, useState } from 'react';
import api, { errMsg } from '../../config/api';
import { money } from '../../utils/format';

export default function AdminDashboardPage() {
  const [f, setF] = useState({ desde: '', hasta: '', categoria: '' });
  const [categorias, setCategorias] = useState([]);
  const [d, setD] = useState(null);
  const [error, setError] = useState('');

  const cargar = useCallback(() => {
    api.get('/dashboard', { params: f })
      .then((r) => { setD(r.data); setError(''); })
      .catch((e) => setError(errMsg(e)));
  }, [f]);

  useEffect(() => { cargar(); }, [cargar]);
  useEffect(() => { api.get('/categorias').then((r) => setCategorias(r.data.categorias)); }, []);

  const exportar = async () => {
    try {
      const r = await api.get('/dashboard/exportar', { params: f, responseType: 'blob' });
      const url = URL.createObjectURL(r.data);
      const a = document.createElement('a'); a.href = url; a.download = 'informe_bikestore.csv'; a.click();
      URL.revokeObjectURL(url);
    } catch (e) { setError(errMsg(e)); }
  };

  return (
    <section className="container">
      <h1>Dashboard</h1>
      <div className="toolbar">
        <label>Desde<input type="date" value={f.desde} onChange={(e) => setF({ ...f, desde: e.target.value })} /></label>
        <label>Hasta<input type="date" value={f.hasta} onChange={(e) => setF({ ...f, hasta: e.target.value })} /></label>
        <select value={f.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value })}>
          <option value="">Todas las categorías</option>
          {categorias.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
        </select>
        <button className="btn inline" onClick={exportar}>Exportar informe (Excel)</button>
      </div>
      {error && <p className="alert error">{error}</p>}
      {d && (
        <>
          {d.cantidad_pedidos === 0 && <p className="alert">Sin datos para el período seleccionado</p>}
          <div className="stats">
            <div className="stat"><span>Ventas totales</span><strong>{money(d.ventas_totales)}</strong></div>
            <div className="stat"><span>Cantidad de pedidos</span><strong>{d.cantidad_pedidos}</strong></div>
          </div>
          <h2>Productos más vendidos</h2>
          <table className="cart-table">
            <thead><tr><th>Producto</th><th className="r">Unidades</th><th className="r">Ventas</th></tr></thead>
            <tbody>{d.mas_vendidos.map((p) => <tr key={p.id_producto}><td>{p.nombre}</td><td className="r">{p.unidades}</td><td className="r">{money(p.ventas)}</td></tr>)}</tbody>
          </table>
          <h2>Alertas de inventario</h2>
          {d.alertas.length === 0 ? <p className="muted">No hay productos con existencias bajas.</p> : (
            <ul>{d.alertas.map((a) => <li key={a.id_producto}>⚠ {a.nombre}: quedan {a.stock} unidades</li>)}</ul>
          )}
        </>
      )}
    </section>
  );
}
