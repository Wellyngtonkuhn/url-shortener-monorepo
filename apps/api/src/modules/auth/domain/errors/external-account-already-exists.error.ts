import { DomainError } from "../../../../shared/errors/domain-error";

export class ExternalAccountAlreadyExistsError extends DomainError {
  constructor() {
    super(
      "An account with this email already exists. Sign in to link this provider.",
      "EXTERNAL_ACCOUNT_ALREADY_EXISTS",
      409,
    );
  }
}