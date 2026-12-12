import { createHash, randomBytes } from "node:crypto"

export function generateRandomToken(): string {
  return randomBytes(32).toString("base64url")
}

export function generateCodeChallenge(verifier: string): string {
  return createHash("sha256")
    .update(verifier)
    .digest("base64url")
}

export function hashToken(token: string): string {
  return createHash("sha256")
    .update(token)
    .digest("hex")
}