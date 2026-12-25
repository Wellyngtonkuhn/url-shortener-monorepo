import { FastifyPluginAsync } from "fastify";
import type { InitiateOAuthUseCase } from "../application/useCases/google/initiate-google-auth.use-case";
import type { CompleteGoogleAuth } from "../application/useCases/google/complete-google.auth.use-case";
import { InitiateGoogleAuthRoute } from "./http/google/google-auth.route";
import { GoogleAuthCallback } from "./http/google/google-callback.route";
import { DrizzleTransaction } from "../../../shared/infrastructure/database/pg-pool";

export interface AuthRoutesOptions {
  initiateGoogleAuth: InitiateOAuthUseCase;
  completeGoogleAuth: CompleteGoogleAuth<DrizzleTransaction>;
}

const AuthRoutes: FastifyPluginAsync<AuthRoutesOptions> = async (app, opts) => {
  const prefix = "/auth";

  await app.register(InitiateGoogleAuthRoute, {
    prefix,
    initiateGoogleAuth: opts.initiateGoogleAuth,
  });

  await app.register(GoogleAuthCallback, {
    prefix,
    completeGoogleAuth: opts.completeGoogleAuth,
  });
};

export default AuthRoutes;