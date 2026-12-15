import { FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import { appDeps } from "../../../shared/container/singletons";

export async function registerCorsPlugin(app: FastifyInstance) {
  const isProduction = appDeps.env.NODE_ENV === "production";

  const allowedOrigins = appDeps.env.CORS_ORIGINS
    ?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean) ?? [];

  await app.register(cors, {
    origin: (origin, cb) => {
      // Permite requisições sem Origin.
      if (!origin) {
        cb(null, true);
        return;
      }

      // Desenvolvimento local.
      if (!isProduction) {
        cb(null, true);
        return;
      }

      // Produção: somente origens autorizadas.
      if (allowedOrigins.includes(origin)) {
        cb(null, true);
        return;
      }

      cb(new Error("Origem não permitida pelo CORS"), false);
    },

    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  });
}