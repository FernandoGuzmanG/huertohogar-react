import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import ProfileManager from './pages/ProfileManager.tsx';
import AboutUs from './pages/AboutUs.tsx';
import ContactUs from './pages/ContactUs.tsx';
import Footer from './components/Footer.tsx';
import Hero from './components/Hero.tsx';

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
  bio: string;
  address: string;
  phone?: string;
  rut?: string;
}


function App() {
  const [user, setUser] = useState<User | null>(null);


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
    </main>
  );


  return (
    <BrowserRouter>
      <div className="main-app-container">
        <Header user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<HomeContent />} />
          <Route path="/contacto" element={<ContactUs />} />
          <Route path="/nosotros" element={<AboutUs />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onRegister={handleRegister} />} />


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
