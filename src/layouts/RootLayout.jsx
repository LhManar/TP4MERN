
import React from 'react';
import { Outlet } from 'react-router-dom';

// Components
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >

      {/* Navbar commune à toutes les pages */}
      <Navbar />

      {/* Contenu principal */}
      <main
        className="container"
        style={{
          flex: 1,
          padding: '28px 16px'
        }}
      >
        {/* React Router affiche ici la page enfant */}
        <Outlet />
      </main>

      {/* Footer commun à toutes les pages */}
      <Footer />

    </div>
  );
}
