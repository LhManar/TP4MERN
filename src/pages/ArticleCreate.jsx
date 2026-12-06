import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './ArticleCreate.css';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const navigate = useNavigate();

  const handleGenererIA = async () => {
    if (!titre.trim()) {
      setErreur("Saisissez d’abord un titre.");
      return;
    }

    try {
      setErreur('');
      setLoadingAI(true);
      const res = await api.post('/ai/draft', { titre });
      setContenu(res.data.brouillon);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur de l’assistant Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !contenu.trim()) {
      setErreur('Veuillez remplir le titre et le contenu.');
      return;
    }
    try {
      setErreur('');
      await api.post('/articles', { titre, categorie, contenu });
      navigate('/articles');
    } catch (err) {
      setErreur("Erreur lors de l'enregistrement de l'article sur le serveur.");
    }
  };

  return (
    <section className="article-create">
      <h2>Publier un Article (Assistant Gemini + JWT)</h2>
      {erreur && <p className="article-create-error" role="alert">{erreur}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="article-titre">Sujet / Titre de l’article</label>
          <input id="article-titre" type="text" value={titre} onChange={(e) => setTitre(e.target.value)} />
        </div>
        <div>
          <label htmlFor="article-categorie">Catégorie &amp; Assistant IA (modèle gratuit gemini-3.5-flash-lite)</label>
          <div className="article-create-assistant">
            <select id="article-categorie" value={categorie} onChange={(e) => setCategorie(e.target.value)}>
              <option value="Architecture">Architecture</option>
              <option value="Front-End">Front-End</option>
              <option value="Back-End">Back-End</option>
              <option value="Cybersecurite">Cybersécurité</option>
              <option value="IA &amp; Sécurité">IA &amp; Sécurité</option>
            </select>
            <button className="article-create-generate" type="button" onClick={handleGenererIA} disabled={loadingAI}>
              {loadingAI ? 'Génération Gemini…' : 'Générer brouillon (Gemini)'}
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="article-contenu">Contenu généré via POST /api/ai/draft (Bearer JWT vérifié)</label>
          <textarea id="article-contenu" rows="3" value={contenu} onChange={(e) => setContenu(e.target.value)} />
        </div>
        <button type="submit" className="btn-primary article-create-publish">Publier l’article</button>
      </form>
    </section>
  );
}
