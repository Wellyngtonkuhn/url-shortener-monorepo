import { FastifyInstance, FastifyPluginAsync } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { env } from "../../../../../shared/config/env";
import { InitiateGoogleAuthSchema } from "./schema";
import type { InitiateOAuthUseCase } from "../../../application/useCases/google/initiate-google-auth.use-case";

interface InitiateOAuthOptions {
  initiateGoogleAuth: InitiateOAuthUseCase;
}

export const InitiateGoogleAuthRoute: FastifyPluginAsync<InitiateOAuthOptions> = async (app, opts) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/google",
    schema: InitiateGoogleAuthSchema,
    handler: async (_request, reply) => {      
      const output = await opts.initiateGoogleAuth.execute()
      const isProduction = env.NODE_ENV === "production";
      reply.setCookie(isProduction ? "__Host-oauth_tx" : "oauth_tx",
        output.browserToken,
        {
          httpOnly: true,
          secure: isProduction,
          sameSite: "lax",
          path: "/",
          maxAge: 300,
        },
      );
      return reply.redirect(output.authorizationUrl, 302)
    }
  })
}