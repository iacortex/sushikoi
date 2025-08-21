import { getDB } from './db';

const categories = [
  'Entradas y Platos Individuales',
  'Promociones',
  'Rolls Premium',
  'Envueltos En Palta',
  'Envuelto En Salmón',
  'Envuelto En Sesamo, Ciboulette o Merken.',
  'Envuelto En Queso Crema',
  'Futomaki Envuelto En Nori',
  'Rollos Sin Arroz',
  'Rolls Calientes Panko',
  'Hosomaki Envuelto En Nori',
  'Korokes',
  'Cortes De Sashimi',
  'Onigiri',
  'Nigiri',
  'Gyozas',
  'Bebidas',
  'Extras',
  'Homakase Koi (Solo para servir)'
];

function slugify(s: string) {
  return s.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const productsByCategory: Record<string, { name: string; description?: string; price: number; image?: string | null }[]> = {
  'Entradas y Platos Individuales': [
    { name: 'ARROLLADOS PRIMAVERA (5u)', description: '5 unidades', price: 3200 },
    { name: 'EBI FURAY (5u)', description: 'Camarón furay', price: 5190 },
    { name: 'CEVICHE 500g', description: 'Mixto de salmón, kanikama, camarón, palta, canchita, leche de tigre', price: 9990 },
    { name: 'GOHAN', description: 'Arroz + salmón, camarón furay, queso, palta, cebollín, sésamo', price: 8990 },
    { name: 'RAMEN', description: 'Caldo Koi, fideos, cerdo ahumado, huevo, cebollín, sésamo', price: 5990 },
  ],
  'Promociones': [
    { name: 'PROMO FRITOS 36', description: '36 bocados fritos mixtos', price: 23990 },
    { name: 'PROMO FRITOS 45', description: '45 bocados fritos mixtos', price: 26990 },
    { name: 'KOI 2 (35 Bocados mixtos)', description: 'Selección mixta con nigiri y fritos', price: 23990 },
  ],
  'Rolls Premium': [
    { name: 'TAKOYAKI ROLL', description: 'Frito panko, katsuobushi; relleno pulpo tempura, queso crema', price: 8990 },
    { name: 'OROCHIMARU ROLL', description: 'Envuelto en queso flameado y massago; salmón ahumado, palta, nabo encurtido', price: 8390 },
    { name: 'TROPICAL ROLL', description: 'Envuelto en salmón; camarón tempura, queso, palta; salsa maracuyá', price: 7890 },
  ],
  'Envueltos En Palta': [
    { name: 'AMENIZU (ENV PALTA)', description: 'Camarón, salmón, queso crema', price: 6590 },
    { name: 'AVOCADO (ENV PALTA)', description: 'Queso crema, salmón', price: 5990 },
    { name: 'CORE (ENV PALTA)', description: 'Queso crema, salmón, cebollín', price: 6000 },
  ],
  'Envuelto En Salmón': [
    { name: 'CHISPI (ENV SALMÓN)', description: 'Pulpo, camarón, cebollín', price: 7890 },
    { name: 'DENKI (ENV SALMÓN)', description: 'Palta, queso, camarón', price: 6700 },
  ],
  'Envuelto En Sesamo, Ciboulette o Merken.': [
    { name: 'CALIFORNIA CRAZY', description: 'Loco, palta, queso crema', price: 7590 },
    { name: 'CALIFORNIA EBI', description: 'Palta, camarón', price: 6500 },
  ],
  'Envuelto En Queso Crema': [
    { name: 'COCOLOCO (ENV QUESO)', description: 'Palta, loco', price: 7600 },
    { name: 'JULU (ENV QUESO)', description: 'Camarón, palta', price: 6700 },
  ],
  'Futomaki Envuelto En Nori': [
    { name: 'FUTOMAKI SAKE AVOCADO', description: 'Palta, salmón', price: 6490 },
    { name: 'FUTOMAKI TAKO AVOCADO', description: 'Palta, pulpo', price: 7690 },
  ],
  'Rollos Sin Arroz': [
    { name: 'SIN ARROZ ENV PALTA', description: 'Queso, salmón, palmitos, morrón', price: 6990 },
    { name: 'SIN ARROZ FRITO KANI SAKE', description: 'Queso, salmón, kanikama, palta', price: 6930 },
  ],
  'Rolls Calientes Panko': [
    { name: 'EBIRROLL (FRITO)', description: 'Camarón, queso, cebollín', price: 6590 },
    { name: 'FURAY (PANKO)', description: 'Salmón, queso, cebollín', price: 6390 },
  ],
  'Hosomaki Envuelto En Nori': [
    { name: 'HOSOMAKI SAKE (6u)', description: 'Salmón', price: 3490 },
    { name: 'HOSOMAKI EBI AVOCADO (6u)', description: 'Camarón y palta', price: 3990 },
  ],
  'Korokes': [
    { name: 'Korokes Camarón, queso (5u)', price: 4950 },
    { name: 'Korokes Salmón, queso (5u)', price: 4690 },
  ],
  'Cortes De Sashimi': [
    { name: 'Sashimi Sake (desde)', description: 'Salmón', price: 4990 },
  ],
  'Onigiri': [
    { name: 'ONIGIRI ATUN (4u)', description: 'Atún y queso', price: 5590 },
    { name: 'ONIGIRI SAKE (4u)', description: 'Salmón y queso', price: 4990 },
  ],
  'Nigiri': [
    { name: 'Nigiri Sake (2u)', description: 'Salmón', price: 2990 },
    { name: 'Nigiri Tako (2u)', description: 'Pulpo', price: 4000 },
  ],
  'Gyozas': [
    { name: 'Gyozas de Camarón (5u)', price: 3990 },
    { name: 'Gyozas de Pollo (5u)', price: 3990 },
  ],
  'Bebidas': [
    { name: 'COCA COLA 350ml', price: 1500 },
    { name: 'SPRITE 1,5lts', price: 2500 },
  ],
  'Extras': [
    { name: 'Wasabi', price: 0 },
    { name: 'Extra Soya', price: 300 },
    { name: 'Salsa Acevichada', price: 1000 },
  ],
  'Homakase Koi (Solo para servir)': [
    { name: 'Nigiri Koi (4u)', price: 6000 },
    { name: 'Koroke Koi Sake (4u)', price: 5500 },
  ],
};

async function seed() {
  const { db, save } = await getDB();

  db.run('BEGIN');

  try {
    // categorías
    for (const name of categories) {
      const slug = slugify(name);
      db.run('INSERT OR IGNORE INTO categories (name, slug) VALUES (?, ?)', [name, slug]);
    }

    // productos
    for (const [catName, items] of Object.entries(productsByCategory)) {
      const slug = slugify(catName);
      const stmt = db.prepare('SELECT id FROM categories WHERE slug = ?');
      stmt.bind([slug]);
      let catId = null as number | null;
      if (stmt.step()) {
        catId = (stmt.getAsObject() as any).id as number;
      }
      stmt.free();
      if (!catId) continue;

      for (const p of items) {
        db.run(
          'INSERT INTO products (name, description, price, image, category_id) VALUES (?, ?, ?, ?, ?)',
          [p.name, p.description || null, p.price, p.image || null, catId]
        );
      }
    }

    // admin default
    //db.run(
      //`INSERT OR IGNORE INTO admin_users (username, email, password) VALUES ('admin','admin@sushikoi.cl','123456')`
    //);

    db.run('COMMIT');
    save();
    console.log('✅ Seed ejecutado con datos reales base');
  } catch (err) {
    db.run('ROLLBACK');
    throw err;
  }
}

seed();
