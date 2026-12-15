import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { completeGoogleAuth } from "../../../container";
import { CompleteGoogleAuthSchema } from "./schema";
import { env } from "../../../../../shared/config/env";

export async function GoogleAuthCallback(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/google/callback",
    schema: CompleteGoogleAuthSchema,
    handler: async (request, reply) => {
      const { code, state } = request.query
      const isProduction = env.NODE_ENV === "production";
      const cookieName = isProduction ? "__Host-oauth_tx" : "oauth_tx";
      const browserToken = request.cookies[cookieName];

      if (!browserToken) {
        return reply.code(401).send({
          message: "OAuth browser transaction not found",
        });
      }
      const output = await completeGoogleAuth.execute({ code, state, browserToken })

    // Temporariamente, apenas para validar o fluxo.
      reply.clearCookie(cookieName, {
        path: "/",
      });

      return reply.code(200).send({
        message: "Google authentication successful",
        identity: output,
      });
    }
  })
}