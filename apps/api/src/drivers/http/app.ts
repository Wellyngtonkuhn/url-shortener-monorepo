import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import cookie from "@fastify/cookie";
import { registerPlugins } from "./plugins";
import { registerAllRoutes } from "./routes";
import type { createAppComposition } from "../../composition/app.composition";

type AppComposition = ReturnType<typeof createAppComposition>;

export async function buildHttpDriver(composition: AppComposition) {
  console.log("🚀 Bootstrapping application...");

  const app = Fastify({
    trustProxy: true,
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await registerPlugins(app);

  // Cookie precisa estar registrado antes das rotas.
  await app.register(cookie);

  await registerAllRoutes(app, composition);

  return app;
}