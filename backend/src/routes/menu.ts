import { Router } from 'express';
import { queryAll } from '../database/db';

const router = Router();

// GET /api/menu
// GET /api/menu?category=slug
// GET /api/menu?categoryId=123
router.get('/', async (req, res) => {
  const { category, categoryId } = req.query as { category?: string; categoryId?: string };
  let sql = `
    SELECT p.id, p.name, p.description, p.price, p.image, c.name AS category
    FROM products p
    JOIN categories c ON c.id = p.category_id
  `;
  const params: any[] = [];

  if (category) {
    sql += ' WHERE c.slug = ?';
    params.push(category);
  } else if (categoryId) {
    sql += ' WHERE c.id = ?';
    params.push(Number(categoryId));
  }

  sql += ' ORDER BY c.name, p.name';

  const rows = await queryAll(sql, params);
  res.json(rows);
});

export default router;
