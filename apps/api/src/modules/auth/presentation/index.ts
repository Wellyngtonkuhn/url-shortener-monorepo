import { FastifyInstance } from "fastify";
import { GoogleAuthRoute } from "./http/google/google-auth.route";
import { GoogleAuthCallback } from "./http/google/google-callback.route";

export default async function AuthRoutes(app: FastifyInstance){
  const prefix = "/auth"

  await app.register(GoogleAuthRoute, { prefix })
  await app.register(GoogleAuthCallback, { prefix })
}