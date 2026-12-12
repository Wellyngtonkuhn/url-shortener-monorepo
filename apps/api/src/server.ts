import { appDeps } from "./shared/container/singletons";
import { buildHttpDriver } from "./drivers/http/app";
import { redis } from "./shared/infrastructure/redis/redis.client";

async function bootstrap() {
  const { env, pgPool } = appDeps;

  await pgPool.query("SELECT 1");

  // if (!redisClient.isOpen) {
  //   await redisClient.connect();
  // }

  async function testRedis() {
  await redis.set("connection:test", "connected", {
    ex: 60,
  })

  const result = await redis.get<string>("connection:test")

  console.log("Redis:", result)
}

testRedis()

  const app = await buildHttpDriver();

  await app.listen({
    port: env.PORT,
    host: "0.0.0.0",
  });

  console.log(">>> Aplicação iniciada e pronta para receber requisições");

  let shuttingDown = false;

  const shutdown = async (signal: NodeJS.Signals) => {
    if (shuttingDown) return;
    shuttingDown = true;

    app.log.info({ signal }, "Encerrando aplicação...");

    await app.close();
    // if (redisClient.isOpen) {
    //   await redisClient.quit();
    // }
    await pgPool.end();

    process.exit(0);
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

bootstrap().catch((err) => {
  console.error("Falha ao iniciar o servidor:", err);
  process.exit(1);
});
