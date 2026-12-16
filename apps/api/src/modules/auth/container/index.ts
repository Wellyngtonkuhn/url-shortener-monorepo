import { RedisOAuthTransactionRepository } from "../infrastructure/database/redis/repository/redis-oauth-transaction.repository";
import { InitiateOAuthUseCase } from "../application/useCases/google/initiate-google-auth.use-case";
import { GoogleOAuthProvider } from "../infrastructure/oauth/google/google-oauth.provider";
import { env } from "../../../shared/config/env";
import { redis } from "../../../shared/infrastructure/redis/redis.client";
import { GoogleIdTokenValidator } from "../infrastructure/oauth/google/google-id-token.validator";
import { CompleteGoogleAuth } from "../application/useCases/google/complete-google.auth.use-case";
import { db } from "../../../shared/infrastructure/database/pg-pool";
import { ResolveExternalIdentityUseCase } from "../application/useCases/resolve-external-identity.use-case";
import { DrizzleExternalAccountRepository } from "../infrastructure/database/drizzel/repositories/drizzle-external-account.repository";
import { DrizzelUserExternalAccountIdentity } from "../infrastructure/database/drizzel/repositories/drizzel-user-account.repository";

const oauthTransactionRepositoryRedis = new RedisOAuthTransactionRepository(redis);
const externalAccountRepository = new DrizzleExternalAccountRepository(db);
const externalUserAccountRepository = new DrizzelUserExternalAccountIdentity(db);

export const googleProvider = new GoogleOAuthProvider({
  clientId: env.GOOGLE_CLIENT_ID,
  redirectUri: env.GOOGLE_REDIRECT_URI,
  authorizationEndpoint: env.AUTHORIZATION_END_POINT,
  clientSecret: env.GOOGLE_CLIENT_SECRET,
  tokenEndpoint: env.GOOGLE_TOKEN_ENDPOINT
})

export const googleIdTokenValidator = new GoogleIdTokenValidator(
  env.GOOGLE_CLIENT_ID,
);

export const initiateGoogleAuth = new InitiateOAuthUseCase(
  googleProvider,
  oauthTransactionRepositoryRedis
)

export const resolveExternalIdentity = new ResolveExternalIdentityUseCase(
  externalUserAccountRepository,
  externalAccountRepository
)

export const completeGoogleAuth = new CompleteGoogleAuth(
  googleProvider,
  oauthTransactionRepositoryRedis,
  googleIdTokenValidator,
  resolveExternalIdentity
)
