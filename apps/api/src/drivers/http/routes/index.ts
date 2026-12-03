import type { FastifyInstance } from "fastify";
import { urlRoutes } from "../../../modules/url/presentation/http";

export async function registerAllRoutes(app: FastifyInstance) {
  const apiPrefix = "/api/v1";

  app.get("/health", async () => ({ status: "ok" }));

  await app.register(urlRoutes, { prefix: apiPrefix });
  // await app.register(urlRedirectRoutes, { prefix: '/' });
}
