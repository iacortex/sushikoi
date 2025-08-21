import { Router } from 'express';
import { queryAll } from '../database/db';

const router = Router();

router.get('/', async (_req, res) => {
  const rows = await queryAll<{ id: number; name: string; slug: string }>(
    'SELECT id, name, slug FROM categories ORDER BY name'
  );
  res.json(rows);
});

export default router;
