import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../config/api';
import { useAuthContext } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuthContext();
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [selected, setSelected] = useState([]);

  const load = useCallback(async () => {
    if (user?.rol !== 'cliente') { setCart({ items: [], total: 0 }); setSelected([]); return; }
    const { data } = await api.get('/carrito');
    setCart(data.carrito);
    setSelected((prev) => (prev.length ? prev.filter((id) => data.carrito.items.some((i) => i.id_item === id)) : data.carrito.items.map((i) => i.id_item)));
  }, [user]);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const apply = (data) => setCart(data.carrito);
  const add = async (item) => {
    const { data } = await api.post('/carrito/items', item);
    apply(data);
    setSelected(data.carrito.items.map((i) => i.id_item));
  };
  const update = async (id, body) => apply((await api.put(`/carrito/items/${id}`, body)).data);
  const remove = async (ids) => apply((await api.post('/carrito/items/eliminar', { ids })).data);

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleAll = () => setSelected((s) => (s.length === cart.items.length ? [] : cart.items.map((i) => i.id_item)));

  const selectedItems = cart.items.filter((i) => selected.includes(i.id_item));
  const selectedTotal = selectedItems.reduce((s, i) => s + Number(i.subtotal), 0);
  const count = cart.items.reduce((s, i) => s + i.cantidad, 0);

  return (
    <CartContext.Provider value={{ cart, count, selected, selectedItems, selectedTotal, load, add, update, remove, toggle, toggleAll }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
