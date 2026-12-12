import { OAuthProviderPort } from "../../../../modules/auth/application/ports/oauth-provider.port";

interface GoogleOAuthConfig {
  clientId: string
  redirectUri: string
  authorizationEndpoint: string
}

export class GoogleOAuthProvider implements OAuthProviderPort {
  constructor(
    private readonly config: GoogleOAuthConfig,
  ){}

  getAuthorizationUrl(params: { state: string; nonce?: string; codeChallenge?: string; redirectUri: string; }): string {
    const url = new URL(this.config.authorizationEndpoint)

    const redirectUri = this.config.redirectUri

    url.searchParams.set("client_id", this.config.clientId)
    url.searchParams.set("redirect_uri", redirectUri)
    url.searchParams.set("response_type", "code")
    url.searchParams.set("scope", "openid email profile")
    url.searchParams.set("state", params.state)

    if (params.nonce) {
      url.searchParams.set("nonce", params.nonce)
    }

    if (params.codeChallenge) {
      url.searchParams.set("code_challenge", params.codeChallenge)
      url.searchParams.set("code_challenge_method", "S256")
    }

    return url.toString()
  }
}