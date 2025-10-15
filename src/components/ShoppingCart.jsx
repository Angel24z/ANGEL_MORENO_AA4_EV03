import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/ShoppingCart.css';

/**
 * ShoppingCart - Componente aside que muestra los ítems del carrito
 */
export default function ShoppingCart() {
  const { state, removeItem, clearCart } = useCart();

  if (state.items.length === 0) return <p>El carrito está vacío.</p>;

  return (
    <aside aria-label="Carrito de compras" className='scart'>
      <h2>Carrito</h2>
      <ul>
        {state.items.map(item => (
          <li key={item.id}>
            {item.title} x {item.qty} - ${ (item.price * item.qty).toFixed(2) }
            <button onClick={() => removeItem(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <p>Total: ${state.total.toFixed(2)}</p>
      <button onClick={clearCart}>Vaciar carrito</button>
    </aside>
  );
}
