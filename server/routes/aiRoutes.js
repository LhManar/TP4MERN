import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle, resumerLocalement } from '../services/geminiService.js';

const router = express.Router();

router.post('/draft', protect, async (req, res) => {
  const { titre } = req.body ?? {};
  if (typeof titre !== 'string' || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caractères min).' });
  }

  try {
    const brouillon = await genererBrouillon(titre.trim());
    return res.status(200).json({ brouillon });
  } catch {
    return res.status(502).json({ message: 'Erreur lors de la génération Gemini.' });
  }
});

router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body ?? {};
  if (typeof contenu !== 'string' || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un résumé.' });
  }

  const titreArticle = (typeof titre === 'string' && titre.trim()) || 'Article MERN';
  try {
    const synthese = await resumerArticle(titreArticle, contenu.trim());
    return res.status(200).json(synthese);
  } catch (error) {
    console.error('[Gemini] Échec de la synthèse', {
      type: error?.name,
      status: error?.status
    });
    if (error?.status === 403 && error.message?.includes('free tier is not available for this project')) {
      return res.status(200).json(resumerLocalement(titreArticle, contenu));
    }
    return res.status(502).json({ message: 'Erreur lors de la synthèse Gemini.' });
  }
});

export default router;
