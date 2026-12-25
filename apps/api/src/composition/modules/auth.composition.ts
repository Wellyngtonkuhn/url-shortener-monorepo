
import type { UserAuthAccountPort } from "../../modules/auth/application/ports/user-auth.port";
import { GoogleOAuthProvider } from "../../modules/auth/infrastructure/oauth/google/google-oauth.provider";
import { GoogleIdTokenValidator } from "../../modules/auth/infrastructure/oauth/google/google-id-token.validator";
import { InitiateOAuthUseCase } from "../../modules/auth/application/useCases/google/initiate-google-auth.use-case";
import { CompleteGoogleAuth } from "../../modules/auth/application/useCases/google/complete-google.auth.use-case";
import { ResolveExternalIdentityUseCase } from "../../modules/auth/application/useCases/resolve-external-identity.use-case";
import { db, type DrizzleTransaction } from "../../shared/infrastructure/database/pg-pool";
import type { TransactionManagerPort } from "../../shared/application/ports/transaction-manager.port";
import { redis } from "../../shared/infrastructure/redis/redis.client";
import { env } from "../../shared/config/env";
import { RedisOAuthTransactionRepository } from "../../modules/auth/infrastructure/persistence/redis/repository/redis-oauth-transaction.repository";
import { DrizzleExternalAccountRepository } from "../../modules/auth/infrastructure/persistence/drizzle/repositories/drizzle-external-account.repository";

interface AuthCompositionDependencies {
  userAuth: UserAuthAccountPort<DrizzleTransaction>;
  transactionManager: TransactionManagerPort<DrizzleTransaction>;
}

export function createAuthComposition({
  userAuth,
  transactionManager,
}: AuthCompositionDependencies) {
  const oauthTransactionRepository = new RedisOAuthTransactionRepository(redis);

  const externalAccountRepository = new DrizzleExternalAccountRepository(db);

  const googleProvider = new GoogleOAuthProvider({
    clientId: env.GOOGLE_CLIENT_ID,
    redirectUri: env.GOOGLE_REDIRECT_URI,
    authorizationEndpoint: env.AUTHORIZATION_END_POINT,
    clientSecret: env.GOOGLE_CLIENT_SECRET,
    tokenEndpoint: env.GOOGLE_TOKEN_ENDPOINT,
  });

  const googleIdTokenValidator = new GoogleIdTokenValidator(env.GOOGLE_CLIENT_ID);

  const resolveExternalIdentity = new ResolveExternalIdentityUseCase<DrizzleTransaction>(
    transactionManager,
    userAuth,
    externalAccountRepository,
  );

  const initiateGoogleAuth = new InitiateOAuthUseCase(
    googleProvider,
    oauthTransactionRepository,
  );

  const completeGoogleAuth = new CompleteGoogleAuth<DrizzleTransaction>(
    googleProvider,
    oauthTransactionRepository,
    googleIdTokenValidator,
    resolveExternalIdentity,
  );

  return {
    initiateGoogleAuth,
    completeGoogleAuth,
  };
}
