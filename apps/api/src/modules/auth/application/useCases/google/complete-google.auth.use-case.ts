import { createHash } from "node:crypto";
import { IdTokenValidatorPort } from "../../ports/id-token-validator.port";
import { OAuthProviderPort } from "../../ports/oauth-provider.port";
import { OAuthTransactionRepository } from "../../ports/oauth-transaction.repository";

interface CompleteGoogleAuthInput {
  code: string;
  state: string;
  browserToken: string;
}

export class CompleteGoogleAuth{
  constructor(
    private readonly authProvider: OAuthProviderPort,
    private readonly transactionRepository: OAuthTransactionRepository,
    private readonly idTokenValidator: IdTokenValidatorPort,
  ){} 

  async execute({code, state, browserToken }: CompleteGoogleAuthInput){
    if (!code || !state || !browserToken) {
      throw new Error("Invalid OAuth callback parameters");
    }

    const stateHash = createHash("sha256").update(state).digest("hex");
    const browserTokenHash = createHash("sha256").update(browserToken).digest("hex");

    const transaction = await this.transactionRepository.consume(stateHash, browserTokenHash);

    if (!transaction) {
      throw new Error("Invalid or expired OAuth transaction");
    }

    if (transaction.provider !== "google") {
      throw new Error("Invalid OAuth provider");
    }

    const tokens = await this.authProvider.exchangeCode({ code, codeVerifier: transaction.codeVerifier });

    const identity = await this.idTokenValidator.validate({ idToken: tokens.idToken, expectedNonce: transaction.nonce });

    return identity;
  }

} 