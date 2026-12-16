import { DomainError } from "../../../../shared/errors/domain-error";

export class InvalidOauthParamsError extends DomainError {
  constructor(){
    super(
      'Invalid OAuth callback parameters',
      'INVALID_OAUTH_PARAMS',
      400
    )
  }
}