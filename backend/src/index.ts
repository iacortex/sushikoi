import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

import categoriesRoutes from './routes/categories';
import menuRoutes from './routes/menu';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json());

// CORS (lista blanca desde .env si la tienes)
const whitelist = (process.env.ALLOWED_ORIGINS || '').split(',').filter(Boolean);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || whitelist.length === 0 || whitelist.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  }
}));

// estáticos (imagenes subidas)
const uploadsDir = path.resolve('uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/uploads', express.static(uploadsDir));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/categories', categoriesRoutes);
app.use('/api/menu', menuRoutes);

app.listen(PORT, () => {
  console.log(`✅ Backend en http://localhost:${PORT}`);
});
