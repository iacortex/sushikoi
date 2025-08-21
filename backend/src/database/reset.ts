import { existsSync, unlinkSync } from "fs";
import { spawnSync } from "child_process";

async function reset() {
  const dbFile = "database.sqlite";

  // 1. Borrar DB si existe
  if (existsSync(dbFile)) {
    unlinkSync(dbFile);
    console.log("🗑️ Base de datos eliminada");
  }

  // 2. Ejecutar migración
  console.log("🚀 Ejecutando migración...");
  const migrate = spawnSync("pnpm", ["run", "migrate"], { stdio: "inherit" });
  if (migrate.status !== 0) {
    console.error("❌ Error en migración");
    process.exit(1);
  }

  // 3. Ejecutar seed
  console.log("🌱 Ejecutando seed...");
  const seed = spawnSync("pnpm", ["tsx", "src/database/seed.ts"], { stdio: "inherit" });
  if (seed.status !== 0) {
    console.error("❌ Error en seed");
    process.exit(1);
  }

  console.log("✅ Reset completo: DB migrada y con datos iniciales");
}

reset();
