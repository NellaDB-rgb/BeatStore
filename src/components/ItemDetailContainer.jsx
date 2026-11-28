import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CartContext } from '../context/CartContext';

function ItemDetailContainer() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, 'productos', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error('Error al cargar detalle:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAdd = () => {
    if (product) {
      addToCart(product, quantity);
      setAdded(true);
    }
  };

  if (loading) return <p style={styles.center}>Cargando detalle del producto...</p>;
  if (!product) return <p style={styles.center}>Producto no encontrado</p>;

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.title} style={styles.image} />
      <div style={styles.info}>
        <span style={styles.badge}>{product.category}</span>
        <h2 style={styles.title}>{product.title}</h2>
        <p style={styles.description}>{product.description || 'Equipamiento y música seleccionada por BeatStore.'}</p>
        <p style={styles.price}>${Number(product.price || 0).toLocaleString()} USD</p>

        {!added ? (
          <div style={styles.actions}>
            <div style={styles.counter}>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={styles.btnCount}>-</button>
              <span style={styles.qty}>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} style={styles.btnCount}>+</button>
            </div>
            <button onClick={handleAdd} style={styles.button}>Agregar al Carrito</button>
          </div>
        ) : (
          <div style={styles.addedContainer}>
            <p style={{ color: '#00ffcc', margin: 0 }}>✓ ¡Producto agregado con éxito!</p>
            <Link to="/carrito" style={styles.cartBtn}>Ir al Carrito 🛒</Link>
          </div>
        )}

        <Link to="/productos" style={styles.backLink}>← Volver al catálogo</Link>
      </div>
    </div>
  );
}

const styles = {
  center: {
    textAlign: 'center',
    padding: '4rem',
    color: '#00ffcc',
    fontFamily: "'Syne', sans-serif"
  },
  container: {
    maxWidth: '950px',
    margin: '3rem auto',
    padding: '2rem',
    backgroundColor: '#12121c',
    borderRadius: '12px',
    border: '1px solid #232338',
    display: 'flex',
    gap: '2.5rem',
    flexWrap: 'wrap',
    color: '#fff'
  },
  image: {
    width: '360px',
    maxWidth: '100%',
    height: '360px',
    objectFit: 'cover',
    borderRadius: '10px',
    border: '1px solid #232338'
  },
  info: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    justifyContent: 'center'
  },
  badge: {
    alignSelf: 'flex-start',
    color: '#d800ff',
    border: '1px solid #d800ff',
    padding: '0.25rem 0.7rem',
    borderRadius: '4px',
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  title: {
    margin: 0,
    fontSize: '1.8rem',
    fontFamily: "'Syne', sans-serif"
  },
  description: {
    color: '#bbb',
    lineHeight: '1.6',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  price: {
    fontSize: '1.6rem',
    fontWeight: '800',
    color: '#00ffcc',
    margin: '0.5rem 0',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  counter: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    backgroundColor: '#0a0a0f',
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    border: '1px solid #232338'
  },
  btnCount: {
    background: 'none',
    border: 'none',
    color: '#00ffcc',
    fontSize: '1.2rem',
    fontWeight: '700',
    cursor: 'pointer'
  },
  qty: {
    fontWeight: '700',
    fontSize: '1.1rem',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  button: {
    backgroundColor: '#d800ff',
    color: '#fff',
    border: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: '6px',
    fontWeight: '700',
    cursor: 'pointer',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  addedContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
    alignItems: 'flex-start'
  },
  cartBtn: {
    backgroundColor: '#00ffcc',
    color: '#050508',
    textDecoration: 'none',
    padding: '0.7rem 1.3rem',
    borderRadius: '6px',
    fontWeight: '800',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  backLink: {
    marginTop: '1rem',
    color: '#888',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontFamily: "'Space Grotesk', sans-serif"
  }
};

export default ItemDetailContainer;