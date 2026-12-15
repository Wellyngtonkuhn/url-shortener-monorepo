export interface OAuthTokens {
  accessToken: string;
  expiresIn: number;
  refreshToken?: string;
  scope: string;
  tokenType: string;
  idToken: string;
}

export interface OAuthProviderPort {
   getAuthorizationUrl(params: {
    state: string
    nonce?: string
    codeChallenge?: string
  }): string;

   exchangeCode(params: {
    code: string;
    codeVerifier: string;
  }): Promise<OAuthTokens>;
}