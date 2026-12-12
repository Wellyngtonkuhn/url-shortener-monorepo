export interface OAuthProviderPort {
   getAuthorizationUrl(params: {
    state: string
    nonce?: string
    codeChallenge?: string
  }): string
}