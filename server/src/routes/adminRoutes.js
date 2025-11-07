import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.use(requireAuth, requireRole('admin'));

// Users
router.get('/users', async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { next(err); }
});

router.post('/users', async (req, res, next) => {
  try {
    const { name, email, password, role = 'resident', phone } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('name, email, password are required');
    }
    if (!['admin', 'resident'].includes(role)) {
      res.status(400);
      throw new Error('Invalid role');
    }
    const existing = await User.findOne({ email });
    if (existing) {
      res.status(400);
      throw new Error('Email already in use');
    }
    const user = await User.create({ name, email, password, role, phone });
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (err) { next(err); }
});

export default router;
