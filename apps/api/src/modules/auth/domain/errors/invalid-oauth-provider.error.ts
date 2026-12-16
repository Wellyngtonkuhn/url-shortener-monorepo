import { DomainError } from "../../../../shared/errors/domain-error";

export class InvalidOAuthProviderError extends DomainError {
  constructor(){
    super(
      'Invalid OAuth provider',
      'INVALID_OAUTH_PROVIDER',
      400
    )
  }
}