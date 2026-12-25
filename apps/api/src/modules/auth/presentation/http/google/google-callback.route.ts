import { FastifyPluginAsync } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import type { CompleteGoogleAuth } from "../../../../../modules/auth/application/useCases/google/complete-google.auth.use-case";
import { env } from "../../../../../shared/config/env";
import { CompleteGoogleAuthSchema } from "./schema";
import { DrizzleTransaction } from "../../../../../shared/infrastructure/database/pg-pool";

interface GoogleAuthCallbackOptions {
  completeGoogleAuth: CompleteGoogleAuth<DrizzleTransaction>;
}

export const GoogleAuthCallback: FastifyPluginAsync<GoogleAuthCallbackOptions> = async (app, opts) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/google/callback",
    schema: CompleteGoogleAuthSchema,

    handler: async (request, reply) => {
      const { code, state } = request.query;

      const isProduction = env.NODE_ENV === "production";
      const cookieName = isProduction
        ? "__Host-oauth_tx"
        : "oauth_tx";

      const browserToken = request.cookies[cookieName];

      if (!browserToken) {
        return reply.code(401).send({
          message: "OAuth browser transaction not found",
        });
      }

      const output = await opts.completeGoogleAuth.execute({
        code,
        state,
        browserToken,
      });

      reply.clearCookie(cookieName, {
        path: "/",
      });

      return reply.code(200).send({
        message: "Google authentication successful",
        identity: output,
      });
    },
  });
};