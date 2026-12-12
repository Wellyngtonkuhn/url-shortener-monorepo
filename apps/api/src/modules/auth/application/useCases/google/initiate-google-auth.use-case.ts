import { OAuthProviderPort } from "../../ports/oauth-provider.port";
import { generateCodeChallenge, generateRandomToken } from "../../utils/oauth-crypto";

export class InitiateOAuthUseCase{
  constructor(
    protected readonly authProvider: OAuthProviderPort
  ){}

  async execute(): Promise<string> {
    const state = generateRandomToken()
    const nonce = generateRandomToken()

    const codeVerifier = generateRandomToken()
    const codeChallenge = generateCodeChallenge(codeVerifier)

    const urlAuthorization = this.authProvider.getAuthorizationUrl({ state, nonce, codeChallenge })
    console.log("urlAuthorization", urlAuthorization)
    return urlAuthorization
  }
} 