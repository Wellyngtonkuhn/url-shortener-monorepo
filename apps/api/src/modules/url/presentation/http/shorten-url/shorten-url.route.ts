// src/modules/url/presentation/http/shorten-url/shorten-url.route.ts
import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
// import type { ShortenUrlUseCase } from '../../../application/use-cases/shorten-url/shorten-url.use-case.js';
// import { shortenUrlRouteSchema } from './shorten-url.schema.js';

// export function makeShortenUrlRoute(shortenUrlUseCase: ShortenUrlUseCase) {
// export function makeShortenUrlRoute(shortenUrlUseCase) {
export function makeShortenUrlRoute() {

  return async function shortenUrlRoute(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().route({
      method: 'POST',
      url: '/',
      // schema: shortenUrlRouteSchema,
      handler: async (request, reply) => {
        // const output = await shortenUrlUseCase.execute(request.body);
        // return reply.status(201).send(output);
        return reply.status(201).send('Olá');
      },
    });
  };
}