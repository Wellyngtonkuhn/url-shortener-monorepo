import type { FastifyInstance } from "fastify";
import { urlRoutes } from "../../../modules/url/presentation/http";
import AuthRoutes from "../../../modules/auth/presentation";

export async function registerAllRoutes(app: FastifyInstance) {
  const prefix = "/api/v1";

  app.get("/health", async () => ({ status: "ok" }));

  await app.register(AuthRoutes, { prefix} )
  await app.register(urlRoutes, { prefix });

  // await app.register(urlRedirectRoutes, { prefix: '/' });
}
