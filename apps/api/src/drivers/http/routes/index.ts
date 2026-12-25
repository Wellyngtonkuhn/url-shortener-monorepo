import type { FastifyInstance } from "fastify";
import { urlRoutes } from "../../../modules/url/presentation/http";
import AuthRoutes, { type  AuthRoutesOptions } from "../../../modules/auth/presentation";

interface HttpComposition {
  auth: AuthRoutesOptions;
}

export async function registerAllRoutes(app: FastifyInstance, composition: HttpComposition) {
  const prefix = "/api/v1";

  app.get("/health", async () => ({ status: "ok" }));

  await app.register(AuthRoutes, {
    prefix,
    initiateGoogleAuth: composition.auth.initiateGoogleAuth,
    completeGoogleAuth: composition.auth.completeGoogleAuth,
  });

  await app.register(urlRoutes, { prefix });
}