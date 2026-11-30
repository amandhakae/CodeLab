import { Router } from 'express';
import { getAll, getById, create, update, remove } from './challenges.controller.js';

const router = Router();

export function requireAdminApi(req, res, next) {
  if (!req.session || !req.session.user || req.session.user.role !== 'admin') {
    return res.status(403).json({ message: 'Acesso restrito a administradores' });
  }
  next();
}

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', requireAdminApi, create);
router.put('/:id', requireAdminApi, update);
router.delete('/:id', requireAdminApi, remove);

export default router;
