import { FastifyInstance } from "fastify";
import { registerValidation } from "./validation.plugin";
import { registerErrorHandler } from "./error-handler.plugin";
import { registerSwagger } from "./swagger.plugin";
import { registerCorsPlugin } from "./cors.plugin";
import { registerRateLimitPlugin } from "./rate-limit.plugin";

export async function registerPlugins(app: FastifyInstance) {
  await registerCorsPlugin(app);
  await registerRateLimitPlugin(app);
  registerValidation(app);
  registerErrorHandler(app);
  await registerSwagger(app);
}
