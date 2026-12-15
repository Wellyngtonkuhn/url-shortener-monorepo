
import { OAuth2Client } from "google-auth-library";
import { GoogleIdentity, IdTokenValidatorPort } from "../../../application/ports/id-token-validator.port";

interface GoogleTokenPayload {
  sub: string;
  email: string;
  email_verified: boolean;
  name?: string;
  picture?: string;
  nonce?: string;
}

export class GoogleIdTokenValidator implements IdTokenValidatorPort {
  private readonly client: OAuth2Client;

  constructor(
    private readonly clientId: string,
  ) {
    this.client = new OAuth2Client(clientId);
  }

  async validate(params: { idToken: string; expectedNonce: string }): Promise<GoogleIdentity> {
    const ticket = await this.client.verifyIdToken({ idToken: params.idToken, audience: this.clientId });

    const payload = ticket.getPayload() as | GoogleTokenPayload | undefined;

    if (!payload) {
      throw new Error("Google ID Token has no payload");
    }

    // A biblioteca já valida assinatura, audience, issuer e expiration.
    // Aqui validamos o nonce associado à transação OAuth.
    if (!payload.nonce || payload.nonce !== params.expectedNonce) {
      throw new Error("Invalid Google ID Token nonce");
    }

    if (!payload.sub) {
      throw new Error("Google ID Token has no subject");
    }

    if (!payload.email || payload.email_verified !== true) {
      throw new Error("Google account does not have a verified email");
    }

    return {
      providerAccountId: payload.sub,
      email: payload.email,
      emailVerified: payload.email_verified,
      name: payload.name,
      picture: payload.picture,
    };
  }
}
