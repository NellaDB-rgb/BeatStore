import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, deleteDoc, doc, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const { isAdmin } = useAuth();
  const { addToCart } = useContext(CartContext);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'productos'));
      const productsList = querySnapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data()
      }));
      setItems(productsList);
    } catch (error) {
      console.error('Error al cargar productos de Firestore:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleImportInitial = async () => {
    setImporting(true);
    try {
      const res = await fetch('/productos.json');
      const data = await res.json();
      const productosRef = collection(db, 'productos');

      for (const prod of data) {
        const { id, ...prodSinId } = prod;
        await addDoc(productosRef, prodSinId);
      }

      alert('¡Productos importados a Firestore correctamente!');
      await fetchProducts();
    } catch (error) {
      console.error('Error al importar productos:', error);
      alert('Hubo un error al importar los productos.');
    } finally {
      setImporting(false);
    }
  };

  const handleDelete = async (id, title) => {
    const confirmar = window.confirm(`¿Eliminar "${title}" del catálogo?`);
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, 'productos', id));
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      alert('No se pudo eliminar el producto.');
    }
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Categorías dinámicas a partir de los productos cargados
  const categories = [
    'todas',
    ...Array.from(
      new Set(
        items
          .map((prod) => prod.category?.trim())
          .filter(Boolean)
      )
    )
  ];

  // Filtrado por búsqueda y categoría
  const filteredItems = items.filter((prod) => {
    const matchesSearch =
      prod.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.category?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'todas' ||
      prod.category?.trim().toLowerCase() === selectedCategory.trim().toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Paginación
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  if (loading) {
    return (
      <div style={styles.container}>
        <p style={styles.loadingText}>Cargando catálogo desde The Sound Vault...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h1 style={styles.title}>🎧 CATÁLOGO COMPLETO DE PRODUCTOS</h1>

        {items.length === 0 && (
          <button
            onClick={handleImportInitial}
            disabled={importing}
            style={styles.importBtn}
          >
            {importing
              ? 'IMPORTANDO...'
              : '⚡ IMPORTAR PRODUCTOS INICIALES A FIRESTORE'}
          </button>
        )}
      </div>

      {/* Barra de búsqueda y filtros por categoría */}
      <div style={styles.controlsBar}>
        <input
          type="text"
          placeholder="🔍 Buscar por nombre o categoría..."
          value={searchTerm}
          onChange={handleSearchChange}
          style={styles.searchInput}
        />

        <div style={styles.categoryGroup}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              style={{
                ...styles.catBtn,
                backgroundColor: selectedCategory === cat ? '#d800ff' : '#12121c',
                borderColor: selectedCategory === cat ? '#d800ff' : '#232338'
              }}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grilla de productos */}
      {currentItems.length === 0 ? (
        <p style={styles.emptyText}>No se encontraron productos con ese filtro.</p>
      ) : (
        <div style={styles.grid}>
          {currentItems.map((prod) => (
            <div key={prod.id} style={styles.card}>
              <div style={styles.imageWrapper}>
                <img
                  src={prod.image}
                  alt={prod.title}
                  style={styles.image}
                />
                {prod.category && (
                  <span style={styles.badge}>{prod.category.toUpperCase()}</span>
                )}
              </div>

              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{prod.title}</h3>
                <p style={styles.cardDesc}>{prod.description}</p>
                <p style={styles.price}>${Number(prod.price).toLocaleString('es-AR')}</p>

                <div style={styles.actions}>
                  <Link to={`/producto/${prod.id}`} style={styles.detailBtn}>
                    Ver detalle
                  </Link>
                  <button
                    onClick={() => addToCart(prod, 1)}
                    style={styles.cartBtn}
                  >
                    + Carrito
                  </button>
                </div>

                {isAdmin && (
                  <div style={styles.adminActions}>
                    <Link to={`/editar-producto/${prod.id}`} style={styles.editBtn}>
                      ✏️ Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(prod.id, prod.title)}
                      style={styles.deleteBtn}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Paginación */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{
                ...styles.pageBtn,
                backgroundColor: currentPage === page ? '#00ffc8' : '#12121c',
                color: currentPage === page ? '#0a0a0f' : '#ffffff'
              }}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1.5rem',
    color: '#ffffff'
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '1.5rem'
  },
  title: {
    fontSize: '1.8rem',
    color: '#00ffc8',
    textShadow: '0 0 12px rgba(0, 255, 200, 0.5)',
    margin: 0
  },
  importBtn: {
    backgroundColor: '#d800ff',
    color: '#ffffff',
    border: 'none',
    padding: '0.75rem 1.25rem',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 0 15px rgba(216, 0, 255, 0.5)'
  },
  controlsBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '2rem'
  },
  searchInput: {
    flex: '1 1 300px',
    padding: '0.8rem 1rem',
    borderRadius: '8px',
    border: '1px solid #232338',
    backgroundColor: '#12121c',
    color: '#ffffff',
    fontSize: '0.95rem',
    outline: 'none'
  },
  categoryGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem'
  },
  catBtn: {
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    border: '1px solid #232338',
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    backgroundColor: '#12121c',
    borderRadius: '12px',
    border: '1px solid #232338',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  imageWrapper: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  badge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    backgroundColor: 'rgba(10, 10, 15, 0.85)',
    color: '#d800ff',
    border: '1px solid #d800ff',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
    fontSize: '0.72rem',
    fontWeight: 'bold'
  },
  cardBody: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1
  },
  cardTitle: {
    fontSize: '1.15rem',
    margin: '0 0 0.5rem 0',
    color: '#ffffff'
  },
  cardDesc: {
    fontSize: '0.88rem',
    color: '#a0a0b8',
    margin: '0 0 1rem 0',
    flexGrow: 1
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#00ffc8',
    margin: '0 0 1rem 0'
  },
  actions: {
    display: 'flex',
    gap: '0.6rem'
  },
  detailBtn: {
    flex: 1,
    textAlign: 'center',
    padding: '0.6rem',
    borderRadius: '8px',
    border: '1px solid #00ffc8',
    color: '#00ffc8',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '0.88rem'
  },
  cartBtn: {
    flex: 1,
    padding: '0.6rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#00ffc8',
    color: '#0a0a0f',
    fontWeight: 'bold',
    fontSize: '0.88rem',
    cursor: 'pointer'
  },
  adminActions: {
    display: 'flex',
    gap: '0.6rem',
    marginTop: '0.75rem',
    paddingTop: '0.75rem',
    borderTop: '1px solid #232338'
  },
  editBtn: {
    flex: 1,
    textAlign: 'center',
    padding: '0.5rem',
    borderRadius: '6px',
    backgroundColor: '#1e1e30',
    color: '#ffd166',
    textDecoration: 'none',
    fontSize: '0.82rem',
    fontWeight: 'bold'
  },
  deleteBtn: {
    flex: 1,
    padding: '0.5rem',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#2b1420',
    color: '#ff4d6d',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    marginTop: '2rem'
  },
  pageBtn: {
    padding: '0.5rem 0.9rem',
    borderRadius: '6px',
    border: '1px solid #232338',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  loadingText: {
    textAlign: 'center',
    color: '#00ffc8',
    fontSize: '1.1rem',
    padding: '3rem 0'
  },
  emptyText: {
    textAlign: 'center',
    color: '#a0a0b8',
    fontSize: '1rem',
    padding: '2rem 0'
  }
};

export default ItemListContainer;