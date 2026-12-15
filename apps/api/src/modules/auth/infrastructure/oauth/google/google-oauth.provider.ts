import { OAuthProviderPort, OAuthTokens } from "../../../application/ports/oauth-provider.port";

interface GoogleOAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  authorizationEndpoint: string;
  tokenEndpoint: string;
}

interface GoogleTokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
  scope: string;
  token_type: string;
  id_token: string;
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

   async exchangeCode(params: { code: string; codeVerifier: string }): Promise<OAuthTokens> {
    const body = new URLSearchParams({
      code: params.code,
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      redirect_uri: this.config.redirectUri,
      grant_type: "authorization_code",
      code_verifier: params.codeVerifier,
    });

    const response = await fetch(this.config.tokenEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    });

    if (!response.ok) {
      throw new Error(
        `Google token exchange failed with status ${response.status}`,
      );
    }

    const data = (await response.json()) as GoogleTokenResponse;

    if (!data.access_token || !data.id_token || !Number.isFinite(data.expires_in)) {
      throw new Error("Invalid token response from Google");
    }

    return {
      accessToken: data.access_token,
      expiresIn: data.expires_in,
      refreshToken: data.refresh_token,
      scope: data.scope,
      tokenType: data.token_type,
      idToken: data.id_token,
    };
  }
}