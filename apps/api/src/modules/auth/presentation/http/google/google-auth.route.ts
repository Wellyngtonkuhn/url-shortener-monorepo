import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { initiateGoogleAuth } from "../../../container";

export async function GoogleAuthRoute(app: FastifyInstance){
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/google",
    handler: async (_request, reply) => {      
      const useCaseOutPut = await initiateGoogleAuth.execute()
      return reply.redirect(useCaseOutPut, 302)
    }
  })
}