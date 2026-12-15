export interface GoogleIdentity {
  providerAccountId: string;
  email: string;
  emailVerified: boolean;
  name?: string;
  picture?: string;
}

export interface IdTokenValidatorPort {
  validate(params: {
    idToken: string;
    expectedNonce: string;
  }): Promise<GoogleIdentity>;
}
