import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

/**
 * ProductList - Lista de productos (simulada)
 * Simula una petición al backend y muestra ProductCard por cada producto.
 */
export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Aquí se reemplazaría por llamada real al servicio: await api.get('/products')
        const res = [
          { id: 1, title: 'Camiseta urbana', price: 29.99, image: '/src/assets/camisa.jpg' },
          { id: 2, title: 'Jean clásico', price: 49.99, image: '/src/assets/jean.jpg' },
        ];
        // Simula retardo
        setTimeout(() => {
          setProducts(res);
          setLoading(false);
        }, 500);
      } catch (err) {
        console.error('Error al obtener productos', err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p>Cargando productos...</p>;

  return (
    <section aria-label="Lista de productos" style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px'}}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
