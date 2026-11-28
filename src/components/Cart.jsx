import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function Cart() {
  const {
    cart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
    getTotalPrice
  } = useContext(CartContext);

  const [orderCompleted, setOrderCompleted] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setOrderCompleted(true);
  };

  if (orderCompleted) {
    return (
      <div style={styles.emptyContainer}>
        <h2 style={{ color: '#00ffcc', fontFamily: "'Syne', sans-serif" }}>
          🎧 ¡COMPRA REALIZADA CON ÉXITO!
        </h2>
        <p style={{ color: '#ccc', marginBottom: '1.5rem' }}>
          Gracias por tu pedido en BeatStore. Tu orden fue registrada.
        </p>
        <Link to="/productos" style={styles.link}>Volver al catálogo</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <h2 style={{ color: '#fff', fontFamily: "'Syne', sans-serif" }}>🛒 Tu carrito está vacío</h2>
        <p style={{ color: '#aaa', marginBottom: '1.5rem' }}>No tenés productos seleccionados.</p>
        <Link to="/productos" style={styles.link}>Ir a ver productos</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🛒 DETALLE DE TU CARRITO</h2>

      <div style={styles.list}>
        {cart.map((item) => (
          <div key={item.id} style={styles.itemCard}>
            <img src={item.image} alt={item.title} style={styles.itemImg} />

            <div style={{ flex: 1 }}>
              <h4 style={styles.itemTitle}>{item.title}</h4>
              <p style={{ margin: '0.3rem 0', color: '#aaa', fontSize: '0.9rem' }}>
                Precio unitario: ${Number(item.price).toLocaleString()} USD
              </p>

              <div style={styles.qtyControls}>
                <button onClick={() => decrementQuantity(item.id)} style={styles.qtyBtn}>-</button>
                <span style={styles.qtyNumber}>{item.quantity}</span>
                <button onClick={() => incrementQuantity(item.id)} style={styles.qtyBtn}>+</button>
              </div>
            </div>

            <p style={styles.subtotal}>
              ${(Number(item.price) * item.quantity).toLocaleString()} USD
            </p>

            <button
              onClick={() => removeFromCart(item.id)}
              style={styles.deleteBtn}
              title="Eliminar producto"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div style={styles.footerBox}>
        <div style={styles.totalRow}>
          <span>TOTAL A PAGAR:</span>
          <span style={styles.totalAmount}>${getTotalPrice().toLocaleString()} USD</span>
        </div>

        <div style={styles.footerActions}>
          <button onClick={clearCart} style={styles.clearBtn}>
            Vaciar Carrito
          </button>
          <button onClick={handleCheckout} style={styles.checkoutBtn}>
            FINALIZAR COMPRA →
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  emptyContainer: {
    maxWidth: '600px',
    margin: '4rem auto',
    padding: '3rem',
    backgroundColor: '#12121c',
    borderRadius: '12px',
    border: '1px solid #232338',
    textAlign: 'center',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  link: {
    display: 'inline-block',
    backgroundColor: '#d800ff',
    color: '#fff',
    textDecoration: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: '6px',
    fontWeight: '700'
  },
  container: {
    maxWidth: '900px',
    margin: '2.5rem auto',
    padding: '0 1rem',
    color: '#fff',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  title: {
    color: '#00ffcc',
    fontFamily: "'Syne', sans-serif",
    fontSize: '1.8rem',
    marginBottom: '1.5rem'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  itemCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.2rem',
    backgroundColor: '#12121c',
    padding: '1rem',
    borderRadius: '10px',
    border: '1px solid #232338',
    flexWrap: 'wrap'
  },
  itemImg: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  itemTitle: {
    margin: 0,
    fontSize: '1.1rem',
    fontFamily: "'Syne', sans-serif"
  },
  qtyControls: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.7rem',
    marginTop: '0.4rem',
    backgroundColor: '#0a0a0f',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
    border: '1px solid #232338'
  },
  qtyBtn: {
    background: 'none',
    border: 'none',
    color: '#00ffcc',
    fontSize: '1.1rem',
    fontWeight: '800',
    cursor: 'pointer'
  },
  qtyNumber: {
    fontWeight: '700',
    minWidth: '20px',
    textAlign: 'center'
  },
  subtotal: {
    color: '#00ffcc',
    fontWeight: '700',
    fontSize: '1.15rem',
    margin: 0
  },
  deleteBtn: {
    backgroundColor: 'rgba(255, 51, 102, 0.12)',
    border: '1px solid #ff3366',
    color: '#ff6b8b',
    padding: '0.5rem 0.7rem',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  footerBox: {
    marginTop: '2rem',
    backgroundColor: '#12121c',
    padding: '1.5rem',
    borderRadius: '10px',
    border: '1px solid #232338'
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '1.3rem',
    fontWeight: '700',
    marginBottom: '1.5rem'
  },
  totalAmount: {
    color: '#00ffcc',
    fontSize: '1.6rem'
  },
  footerActions: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap'
  },
  clearBtn: {
    backgroundColor: 'transparent',
    color: '#ff6b8b',
    border: '1px solid #ff3366',
    padding: '0.8rem 1.3rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '700'
  },
  checkoutBtn: {
    backgroundColor: '#00ffcc',
    color: '#050508',
    border: 'none',
    padding: '0.8rem 1.8rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '800'
  }
};

export default Cart;