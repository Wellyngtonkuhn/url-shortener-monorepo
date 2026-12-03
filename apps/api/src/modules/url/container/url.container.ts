// import { AppDeps } from '../../../shared/container/singletons.js';
import { ShortenUrlUseCase } from '../application/use-cases/shorten-url/shorten-url.use-case.js';
// import { redisClient } from '../../../shared/infrastructure/redis-client.js';
// import { PostgresUrlRepository } from '../infra/repositories/postgres-url.repository.js';
// import { CachedUrlRepository } from '../infra/repositories/cached-url.repository.js';
// import { ShortenUrlUseCase } from '../application/use-cases/shorten-url/shorten-url.use-case.js';
// import { RedirectUrlUseCase } from '../application/use-cases/redirect-url/redirect-url.use-case.js';

// export function createUrlContainer(deps: AppDeps) {
export function createUrlContainer() {

  // 1. Repositórios (Singletons do módulo)
  // const pgRepository = new PostgresUrlRepository(pgPool);
  // const urlRepository = new CachedUrlRepository(pgRepository, redisClient);

  // 2. Use Cases (Singletons do módulo — devem ser stateless)
  const shortenUrlUseCase = new ShortenUrlUseCase();
  // const redirectUrlUseCase = new RedirectUrlUseCase(urlRepository);

  return {
    shortenUrlUseCase,
    // redirectUrlUseCase,
  };
}

export type UrlContainer = ReturnType<typeof createUrlContainer>;