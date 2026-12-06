import { randomUUID } from 'node:crypto';
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();
const users = new Map();
const demoUser = {
  id: 'u1',
  name: 'Etudiant Polytech',
  email: 'etudiant@polytecsousse.tn',
  passwordHash: bcrypt.hashSync('mern2026', 10),
  role: 'author'
};
users.set(demoUser.email, demoUser);

function session({ id, name, email, role }) {
  const token = jwt.sign({ id, name, role }, JWT_SECRET, { expiresIn: '2h' });
  return { token, user: { id, name, email, role } };
}

router.post('/login', async (req, res, next) => {
  const { email, password } = req.body ?? {};
  const user = typeof email === 'string' && users.get(email.trim().toLowerCase());

  try {
    if (!user || typeof password !== 'string' || bcrypt.truncates(password) ||
        !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }
    return res.status(200).json(session(user));
  } catch (error) {
    return next(error);
  }
});

router.post('/register', async (req, res, next) => {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== 'string' || !password || bcrypt.truncates(password)) {
    return res.status(400).json({ message: 'Nom, email et mot de passe valides requis (72 octets maximum pour le mot de passe).' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  try {
    const passwordHash = await bcrypt.hash(password, 10);
    if (users.has(normalizedEmail)) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    }

    const user = { id: randomUUID(), name: name.trim(), email: normalizedEmail, passwordHash, role: 'author' };
    const response = session(user);
    users.set(normalizedEmail, user);
    return res.status(201).json(response);
  } catch (error) {
    return next(error);
  }
});

export default router;
