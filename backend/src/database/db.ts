import initSqlJs from 'sql.js';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';

type DBCtx = {
  db: any;
  save: () => void;
};

let ctxPromise: Promise<DBCtx> | null = null;

export async function getDB(): Promise<DBCtx> {
  if (!ctxPromise) {
    ctxPromise = (async () => {
      const wasmPath = path.resolve(process.cwd(), 'node_modules/sql.js/dist/sql-wasm.wasm');
      const SQL = await initSqlJs({ locateFile: () => wasmPath });

      const dbFile = process.env.DB_PATH || 'database.sqlite';
      const db = existsSync(dbFile)
        ? new SQL.Database(new Uint8Array(readFileSync(dbFile)))
        : new SQL.Database();

      const save = () => writeFileSync(dbFile, Buffer.from(db.export()));
      return { db, save };
    })();
  }
  return ctxPromise;
}

export async function queryAll<T = any>(sql: string, params: any[] = []): Promise<T[]> {
  const { db } = await getDB();
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const out: T[] = [];
  while (stmt.step()) out.push(stmt.getAsObject() as T);
  stmt.free();
  return out;
}

export async function queryOne<T = any>(sql: string, params: any[] = []): Promise<T | null> {
  const rows = await queryAll<T>(sql, params);
  return rows[0] ?? null;
}
