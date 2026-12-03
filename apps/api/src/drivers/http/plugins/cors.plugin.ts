import { FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import { appDeps } from "../../../shared/container/singletons";

export async function registerCorsPlugin(app: FastifyInstance) {
  const allowedOrigins = appDeps.env.CORS_ORIGINS
    ? appDeps.env.CORS_ORIGINS.split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
    : [];

  await app.register(cors, {
    origin: (origin, cb) => {
      // Requisições sem header Origin (ex.: curl, healthcheck, server-to-server)
      if (!origin) {
        cb(null, true);
        return;
      }

      if (appDeps.env.NODE_ENV !== "production") {
        cb(null, true);
        return;
      }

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
