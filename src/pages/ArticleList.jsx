
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {

  // 1. Déclaration des états
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categorieActive, setCategorieActive] = useState('Tous');

  const categories = ['Tous', 'Architecture', 'Front-End', 'Back-End'];

  // 2. Récupération des articles au montage du composant
  useEffect(() => {

    async function fetchArticles() {
      try {
        setLoading(true);

        // Requête HTTP GET vers le Backend Express
        const res = await api.get('/articles');

        // Récupération des données JSON
        setArticles(res.data);

      } catch (err) {
        setError(
          'Impossible de contacter le serveur Express (port 5000).'
        );

      } finally {
        // Arrêter le chargement dans tous les cas
        setLoading(false);
      }
    }

    fetchArticles();

  }, []);

  // 3. Affichage pendant le chargement
  if (loading) {
    return <p>Chargement des articles depuis Express...</p>;
  }

  // 4. Affichage en cas d'erreur
  if (error) {
    return (
      <div style={{ color: 'red' }}>
        Erreur : {error}
      </div>
    );
  }

  // 5. Filtrage instantané côté client
  const articlesFiltres =
    categorieActive === 'Tous'
      ? articles
      : articles.filter((article) => article.categorie === categorieActive);

  // 6. Affichage des articles reçus
  return (
    <div>

      {/* En-tête du catalogue */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}
      >
        <h2>
          Catalogue des Articles ({articlesFiltres.length})
        </h2>

        <Link
          to="/nouveau"
          className="btn-primary"
        >
          + Nouvel Article
        </Link>
      </div>

      {/* Boutons de filtrage par catégorie */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategorieActive(cat)}
            className={`filter-btn ${categorieActive === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Liste des articles */}
      <div className="card-grid">

        {articlesFiltres.map((article) => (
          <div
            key={article.id}
            className="card"
          >

            <span className="badge">
              {article.categorie}
            </span>

            <h3>{article.titre}</h3>

            <p>{article.contenu}</p>

            {/* Lien dynamique vers le détail de l'article */}
            <Link to={`/articles/${article.id}`}>
              Lire le détail &rarr;
            </Link>

          </div>
        ))}

      </div>
    </div>
  );
}