import React from 'react'
import { CartProvider } from './context/CartContext'
import ProductList from './components/ProductList'
import ShoppingCart from './components/ShoppingCart'

/**
 * App.jsx - Componente raíz de la aplicación
 * Contiene la estructura básica del módulo catálogo y carrito.
 */
export default function App() {
  return (
    <CartProvider>
      <main style={{display: 'flex', gap: '24px', padding: '24px'}}>
        <section style={{flex: 2}}>
          <h1>Catálogo - MULTISORE</h1>
          <ProductList />
        </section>
        <aside style={{flex: 1}}>
          <ShoppingCart />
        </aside>
      </main>
    </CartProvider>
  )
}
