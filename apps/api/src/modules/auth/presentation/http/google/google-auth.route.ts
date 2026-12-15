import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { initiateGoogleAuth } from "../../../container";
import { env } from "../../../../../shared/config/env";
import { InitiateGoogleAuthSchema } from "./schema";

export async function GoogleAuthRoute(app: FastifyInstance){
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/google",
    schema: InitiateGoogleAuthSchema,
    handler: async (_request, reply) => {      
      const output = await initiateGoogleAuth.execute()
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