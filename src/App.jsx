import React from 'react';

import { Routes, Route } from 'react-router-dom';

// Layout
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>

      {/* Route parente : contient le layout commun */}
      <Route path="/" element={<RootLayout />}>

        {/* Page d'accueil */}
        <Route index element={<Accueil />} />

        {/* Liste des articles */}
        <Route path="articles" element={<ArticleList />} />

        {/* Détails d'un article selon son ID */}
        <Route path="articles/:id" element={<ArticleDetail />} />

        {/* Créer un nouvel article */}
        <Route
          path="nouveau"
          element={(
            <ProtectedRoute>
              <ArticleCreate />
            </ProtectedRoute>
          )}
        />

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Page 404 : route inconnue */}
        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  );
}

