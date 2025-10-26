import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import ProfileManager from './pages/ProfileManager.tsx';
import ProductList from './pages/ProductList.tsx';
import AboutUs from './pages/AboutUs.tsx';
import ContactUs from './pages/ContactUs.tsx';
import Footer from './components/Footer.tsx';
import Hero from './components/Hero.tsx';
import Cart from './pages/Cart.tsx';
import Notification from './components/Notification.tsx';
import DetallesProducto from './pages/DetallesProducto.tsx';
import Checkout from './pages/Checkout.tsx';

export interface Product {
  id: string | number;
  categoria: string;
  categoriaNombre: string;
  nombre: string;
  stock: number;
  unidad: string;
  precio: number;
  descripcion: string;
  imagen: string;
  origen: string;

}

export interface CartItem extends Product {
  cantidad: number;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
  bio: string;
  address: string;
  phone?: string;
  rut?: string;
}

interface NotificationState {
  message: string;
  visible: boolean;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const [notification, setNotification] = useState<NotificationState>({
    message: '',
    visible: false
  });

  const cartCount = cartItems.reduce((total, item) => total + item.cantidad, 0);


  const showNotification = (message: string) => {
    setNotification({ message, visible: true });

    setTimeout(() => {
      setNotification({ message: '', visible: false });
    }, 3000);
  };


  const handleAddToCart = (product: Product, quantity: number = 1) => {
    let addedQuantity = 0;

    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(item => item.id === product.id);

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        const currentQuantity = updatedItems[existingItemIndex].cantidad;
        const newQuantity = currentQuantity + quantity;

        if (newQuantity <= product.stock) {
          updatedItems[existingItemIndex].cantidad = newQuantity;
          addedQuantity = quantity;
          return updatedItems;
        } else {
          alert(`Solo hay ${product.stock} ${product.unidad}s disponibles de ${product.nombre}.`);
          return prevItems;
        }
      } else {
        if (quantity <= product.stock) {
          addedQuantity = quantity;
          return [...prevItems, {
            ...product,
            cantidad: quantity
          } as CartItem];
        } else {
          alert(`No hay suficiente stock de ${product.nombre}. Stock actual: ${product.stock}.`);
          return prevItems;
        }
      }
    });

    setTimeout(() => {
      if (addedQuantity > 0) {
        showNotification(`✅ ¡"${product.nombre}" añadido al carrito!`);
      }
    }, 0);
  };

  const handleUpdateCartItem = (productId: string | number, newQuantity: number) => {
    setCartItems(prevItems => {
      const product = prevItems.find(item => item.id === productId);
      if (!product) return prevItems;

      if (newQuantity <= 0) {
        return prevItems.filter(item => item.id !== productId);
      }

      if (newQuantity > product.stock) {
        alert(`Máximo stock disponible de ${product.nombre} es ${product.stock}.`);
        return prevItems;
      }

      return prevItems.map(item =>
        item.id === productId
          ? { ...item, cantidad: newQuantity }
          : item
      );
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleLogin = (userData: { name: string; email: string }) => {
    const newUser: User = {
      name: userData.name,
      email: userData.email,
      isLoggedIn: true,
      bio: "¡Hola! Soy un usuario de HuertoHogar.",
      address: "Calle Falsa 123"
    };
    setUser(newUser);
  };

  const handleRegister = (userData: { name: string; email: string }) => {
    handleLogin(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleProfileUpdate = (updatedData: Partial<User>) => {
    setUser(prevUser => {
      if (!prevUser) return null;
      return {
        ...prevUser,
        ...updatedData
      };
    });
  };

  const HomeContent = () => (
    <main>
      <Hero />
      <ProductList onAddToCart={handleAddToCart} />
    </main>
  );


  return (
    <BrowserRouter>
      <div className="main-app-container">
        <Header user={user} cartCount={cartCount} onLogout={handleLogout} />
        <Notification message={notification.message} visible={notification.visible} />
        <Routes>
          <Route path="/" element={<HomeContent />} />
          <Route path="/productos" element={
            <div style={{ paddingTop: '50px', paddingBottom: '100px' }}>
              <ProductList onAddToCart={handleAddToCart} />
            </div>
          }
          />
          <Route path="/contacto" element={<ContactUs />} />
          <Route path="/nosotros" element={<AboutUs />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onRegister={handleRegister} />} />
          <Route
            path="/producto/:id"
            element={<DetallesProducto onAddToCart={handleAddToCart} />}
          />


          <Route path="/cart" element={<Cart cartItems={cartItems} onUpdateItem={handleUpdateCartItem} onClearCart={handleClearCart} />} />

          <Route
            path="/checkout"
            element={
              <Checkout
                user={user}
                cartItems={cartItems}
                onUpdateProfile={handleProfileUpdate}
                onClearCart={handleClearCart}
              />
            }
          />

          <Route path="/profile" element={user ? (
            <ProfileManager user={user} onUpdateProfile={handleProfileUpdate} />
          ) : (
            <Navigate to="/login" replace />
          )}
          />
          <Route path="*" element={
            <main style={{ padding: '200px', textAlign: 'center' }}>
              <h1>404: Página no encontrada</h1>
              <p>Parece que te has perdido. Vuelve al <a href="/">Inicio</a></p>
            </main>
          } />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
