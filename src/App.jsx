import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import ItemListContainer from './components/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer';
import Cart from './components/Cart';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import FormProductoContainer from './components/Products/FormProductoContainer';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0a0a0f' }}>
            <Header />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/productos" element={<ItemListContainer greeting="🎧 CATÁLOGO COMPLETO DE PRODUCTOS" />} />
                <Route path="/producto/:id" element={<ItemDetailContainer />} />
                <Route path="/carrito" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route
                  path="/agregar-producto"
                  element={
                    <ProtectedRoute requireAdmin={true}>
                      <FormProductoContainer />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/editar-producto/:id"
                  element={
                    <ProtectedRoute requireAdmin={true}>
                      <FormProductoContainer />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;