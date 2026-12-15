import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../../config/env";
import { Pool } from "pg";

export const pgPool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 15,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 3_000,
});

pgPool.on("error", (err) => {
  console.error(">>> Erro na pool de conexões", err);
  process.exit(-1);
});

export const db = drizzle(pgPool);
