import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

/**
 * ProductCard - Muestra información mínima del producto y botón para agregar al carrito
 * Props: product { id, title, price, image }
 */
export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className='pcard' aria-label={`Producto ${product.title}`}>
      <img src={product.image} alt={product.title} className='pcard-image' />
      <h3 className='pcard-title'>{product.title}</h3>
      <p className='pcard-price'>${product.price.toFixed(2)}</p>
      <button
        className='pcard-btn'
        onClick={() => addItem(product)}
        aria-label={`Agregar ${product.title} al carrito`}
      >
        Agregar
      </button>
    </article>
  );
}
