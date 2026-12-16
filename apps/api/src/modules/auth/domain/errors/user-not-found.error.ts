import { DomainError } from "../../../../shared/errors/domain-error";

export class UserNotFoundError extends DomainError {
  constructor() {
    super(
      "User associated with external identity was not found.",
      "USER_NOT_FOUND",
      404,
    );
  }
}