import { createHash } from "node:crypto";
import { OAuthProviderPort } from "../../ports/oauth-provider.port";
import { OAuthTransactionRepository } from "../../ports/oauth-transaction.repository";
import { generateCodeChallenge, generateRandomToken } from "../../utils/oauth-crypto";

const OAUTH_TRANSACTION_TTL = 300;

interface InitiateOAuthOutput {
  authorizationUrl: string;
  browserToken: string;
}

export class InitiateOAuthUseCase{
  constructor(
    protected readonly authProvider: OAuthProviderPort,
    protected readonly transactionRepository: OAuthTransactionRepository,
  ){}

  async execute(): Promise<InitiateOAuthOutput> {
    const state = generateRandomToken()
    const nonce = generateRandomToken()

    const codeVerifier = generateRandomToken()
    const codeChallenge = generateCodeChallenge(codeVerifier)
    const browserToken = generateRandomToken();

    const stateHash = createHash("sha256").update(state).digest("hex");
    const browserTokenHash = createHash("sha256").update(browserToken).digest("hex");

    await this.transactionRepository.save(stateHash, {
        provider: "google",
        nonce,
        codeVerifier,
        browserTokenHash,
      },
      OAUTH_TRANSACTION_TTL,
    );

    const authorizationUrl = this.authProvider.getAuthorizationUrl({ state, nonce, codeChallenge })
    console.log("authorizationUrl", authorizationUrl)
    return {
      authorizationUrl,
      browserToken
    }
  }
} 