import { createHash } from "node:crypto";
import { IdTokenValidatorPort } from "../../ports/id-token-validator.port";
import { OAuthProviderPort } from "../../ports/oauth-provider.port";
import { OAuthTransactionRepository } from "../../ports/oauth-transaction.repository";
import { ResolveExternalIdentityUseCase } from "../resolve-external-identity.use-case";
import { InvalidOAuthProviderError } from "../../../domain/errors/invalid-oauth-provider.error";
import { InvalidOauthTransactionError } from "../../../domain/errors/invalid-oauth-transaction.error";
import { InvalidOauthParamsError } from "../../../domain/errors/invalid-oauth-params.error";

interface CompleteGoogleAuthInput {
  code: string;
  state: string;
  browserToken: string;
}

export class CompleteGoogleAuth<TTransaction> {
  constructor(
    private readonly authProvider: OAuthProviderPort,
    private readonly transactionRepository: OAuthTransactionRepository,
    private readonly idTokenValidator: IdTokenValidatorPort,
    private readonly resolveExternalIdentity: ResolveExternalIdentityUseCase<TTransaction>,
  ){} 

  async execute({code, state, browserToken }: CompleteGoogleAuthInput){
    if (!code || !state || !browserToken) {
      throw new InvalidOauthParamsError();
    }

    const stateHash = createHash("sha256").update(state).digest("hex");
    const browserTokenHash = createHash("sha256").update(browserToken).digest("hex");

    const transaction = await this.transactionRepository.consume(stateHash, browserTokenHash);

    if (!transaction) {
      throw new InvalidOauthTransactionError();
    }

    if (transaction.provider !== "google") {
      throw new InvalidOAuthProviderError();
    }

    const tokens = await this.authProvider.exchangeCode({ code, codeVerifier: transaction.codeVerifier });

    const identity = await this.idTokenValidator.validate({ idToken: tokens.idToken, expectedNonce: transaction.nonce });

    const result = await this.resolveExternalIdentity.execute({
      provider: "google",
      providerAccountId: identity.providerAccountId,
      email: identity.email,
      name: identity.name ?? identity.email,
      image: identity.picture,
    });

    return {
      user: result.user,
      isNewUser: result.isNewUser,
    };
  }
} 