import { googleProvider } from "../../../shared/container/auth.container";
import { InitiateOAuthUseCase } from "../application/useCases/google/initiate-google-auth.use-case";

export const initiateGoogleAuth = new InitiateOAuthUseCase(
  googleProvider,
)