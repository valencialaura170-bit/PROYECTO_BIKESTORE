import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import api from '../config/api';
import useAuth from '../hooks/useAuth';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  useEffect(() => { api.get('/categorias').then((r) => setCategorias(r.data.categorias)).catch(() => {}); }, []);

  const salir = () => { logout(); navigate('/'); };

  return (
    <header>
      <div className="topbar">PROELITE BIKE STORE · Síguenos en Instagram: @proelite.04</div>
      <div className="navbar">
        <Link to="/" className="brand"><img src="/logo.png" alt="PROELITE BIKE STORE" className="logo" /></Link>
        <nav className="nav">
          <NavLink to="/" end>Inicio</NavLink>
          {categorias.map((c) => <Link key={c.id_categoria} to={`/?categoria=${c.id_categoria}`}>{c.nombre}</Link>)}
        </nav>
        <div className="actions">
          {isAdmin && (
            <>
              <NavLink to="/admin/productos">Productos</NavLink>
              <NavLink to="/admin/usuarios">Usuarios</NavLink>
              <NavLink to="/admin/dashboard">Dashboard</NavLink>
            </>
          )}
          {user ? (
            <>
              {!isAdmin && <NavLink to="/mis-pedidos">Mis pedidos</NavLink>}
              <span className="hello">Hola, {user.nombre.split(' ')[0]}</span>
              <button className="link" onClick={salir}>Salir</button>
            </>
          ) : (
            <Link to="/login">Ingresar</Link>
          )}
          {!isAdmin && (
            <Link to="/carrito" className="cart" aria-label="Carrito">
              🛒{count > 0 && <b>{count}</b>}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
