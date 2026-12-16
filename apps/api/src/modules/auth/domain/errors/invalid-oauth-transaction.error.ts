import { DomainError } from "../../../../shared/errors/domain-error";

export class InvalidOauthTransactionError extends DomainError {
  constructor(){
    super(
      'Invalid or expired OAuth transaction',
      'INVALID_OAUTH_TRANSACTION',
      400
    )
  }
}