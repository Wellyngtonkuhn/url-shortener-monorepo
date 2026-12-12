import type { FastifyInstance } from "fastify";
import rateLimit from "@fastify/rate-limit";
import { appDeps } from "../../../shared/container/singletons.js";

export async function registerRateLimitPlugin(app: FastifyInstance) {
  const isProduction = appDeps.env.NODE_ENV === "production";

  await app.register(rateLimit, {
    global: true,
    max: isProduction ? 100 : 1000,
    timeWindow: "1 minute",
    hook: "onRequest",
    cache: 10000,
    // allowList: isProduction ? [] : ['127.0.0.1', '::1'],
    // Quando plugar o Redis em appDeps, descomente e passe o client:
    // redis: appDeps.redisClient,
    nameSpace: "url-shortener-rl-",
    skipOnError: true, // se o Redis falhar, não derruba a API
    addHeadersOnExceeding: {
      "x-ratelimit-limit": true,
      "x-ratelimit-remaining": true,
      "x-ratelimit-reset": true,
    },
    addHeaders: {
      "x-ratelimit-limit": true,
      "x-ratelimit-remaining": true,
      "x-ratelimit-reset": true,
      "retry-after": true,
    },
    errorResponseBuilder: (_request, context) => {
      const retryAfterSeconds = Math.max(1, Math.ceil(context.ttl / 1000));

      return {
        statusCode: 429,
        headers: {
          "retry-after": String(retryAfterSeconds),
        },
        error: {
          code: "TOO_MANY_REQUESTS",
          message: "Limite de requisições excedido. Tente novamente mais tarde.",
        },
      };
    },
  });
}
