import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { registerPlugins } from "./plugins";
import { registerAllRoutes } from "./routes";

export async function buildHttpDriver() {
  console.log("🚀 Bootstrapping application...");
  const app = Fastify({
    trustProxy: true,
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await registerPlugins(app);
  await registerAllRoutes(app);

  return app;
}
