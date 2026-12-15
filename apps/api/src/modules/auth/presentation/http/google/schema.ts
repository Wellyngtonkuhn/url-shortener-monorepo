import { FastifySchema } from "fastify";
import z from "zod";

export const InitiateGoogleAuthSchema = {
  tags: ["Auth"],
  summary: "Iniciar autenticação com Google",
  description: "Redireciona o navegador para a página de autenticação do Google.",
} satisfies FastifySchema;

const GoogleAuthCallbackQueryString = z.object({
  code: z.string().min(1),
  state: z.string().min(1),
  iss: z.string().optional(),
  scope: z.string().optional(),
  authuser: z.string().optional(),
  prompt: z.string().optional(),
});

export const CompleteGoogleAuthSchema = {
  tags: ["Auth"],
  summary: "Completar autenticação com Google Callback",
  querystring: GoogleAuthCallbackQueryString
} satisfies FastifySchema;