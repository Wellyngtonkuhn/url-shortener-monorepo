import type { FastifyInstance } from 'fastify';
import { createUrlContainer } from '../../container/url.container.js';
import { makeShortenUrlRoute } from './shorten-url/shorten-url.route.js';
import { singletons } from '../../../../shared/container/singletons.js';

export async function urlRoutes(app: FastifyInstance) {
  const { shortenUrlUseCase } = createUrlContainer(singletons);

  await app.register(makeShortenUrlRoute(shortenUrlUseCase), { prefix: '/urls' });
}

// export async function urlRedirectRoutes(app: FastifyInstance) {
//   const { redirectUrlUseCase } = createUrlContainer();
//   await app.register(makeRedirectUrlRoute(redirectUrlUseCase));

// }