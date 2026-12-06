
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

function SyntheseExpress({ article }) {
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreurAI, setErreurAI] = useState('');

  const handleResumer = async () => {
    try {
      setErreurAI('');
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu
      });
      setSynthese(res.data);
    } catch (err) {
      setErreurAI(err.response?.data?.message || 'La synthèse Gemini a échoué.');
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <section
      aria-labelledby="synthese-express"
      style={{ marginTop: '20px', padding: '16px', borderRadius: '10px', background: '#f0fdf4', border: '1px solid #86efac', color: '#14532d' }}
    >
      <h2 id="synthese-express" style={{ fontSize: '1.15rem', marginBottom: '10px' }}>
        Synthèse Express
      </h2>
      <button type="button" className="btn-primary" onClick={handleResumer} disabled={loadingAI}>
        {loadingAI ? 'Analyse en cours…' : 'Résumer en 3 points clés'}
      </button>
      {erreurAI && <p role="alert" style={{ marginTop: '10px' }}>{erreurAI}</p>}
      <div aria-live="polite">
        {synthese && (
          <div style={{ marginTop: '12px' }}>
            {synthese.source === 'locale' && <p>Aperçu local de l’article · accès gratuit à Gemini indisponible</p>}
            <p>Temps de lecture estimé : {synthese.tempsLecture} min</p>
            <ul style={{ marginTop: '8px', paddingLeft: '24px' }}>
              {synthese.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ArticleDetail() {
  const user = useSelector((state) => state.auth.user);

  // 1. Récupérer l'ID depuis l'URL
  // Exemple : /articles/2 -> id = "2"
  const { id } = useParams();

  // 2. Hook pour naviguer entre les pages
  const navigate = useNavigate();

  // 3. Déclaration des états
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  // 4. Récupérer un article selon son ID
  useEffect(() => {

    async function fetchOne() {
      setLoading(true);
      try {

        // Requête GET ciblée
        const res = await api.get(`/articles/${id}`);

        // Stocker l'article reçu
        setArticle(res.data);

      } catch (error) {
        console.error('Erreur lors du chargement:', error);
        setArticle(null);

      } finally {
        // Arrêter le chargement
        setLoading(false);
      }
    }

    fetchOne();

  }, [id]);

  // 5. Suppression de l'article
  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    }
  };

  // 6. Affichage pendant le chargement
  if (loading) {
    return <p>Chargement...</p>;
  }

  // 7. Si l'article n'existe pas
  if (!article) {
    return <p>Article introuvable.</p>;
  }

  // 8. Affichage des détails de l'article
  return (
    <article
      style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px'
      }}
    >

      <span className="badge">
        {article.categorie}
      </span>

      <h1>{article.titre}</h1>

      <p>{article.contenu}</p>

      <SyntheseExpress key={id} article={article} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        {/* Retour à la liste des articles */}
        <Link to="/articles">
          &larr; Retour à la liste
        </Link>

        {user && (
          <button
            type="button"
            onClick={handleDelete}
            style={{
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Supprimer (JWT)
          </button>
        )}
      </div>

    </article>
  );
}
