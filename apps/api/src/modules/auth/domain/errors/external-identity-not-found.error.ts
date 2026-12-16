import { DomainError } from "../../../../shared/errors/domain-error";

export class ExternalIdentityNotFoundError extends DomainError {
  constructor() {
    super(
      "External identity was not found.",
      "EXTERNAL_IDENTITY_NOT_FOUND",
      404,
    );
  }
}