import { DomainError } from "../../../shared/errors/domain-error";
import type { HttpErrorResponse } from "./http-error-response";
import { isRateLimitError } from "./is-rate-limit-error";

interface FastifyValidationItem {
  instancePath?: string;
  message?: string;
  keyword?: string;
}

interface FastifyValidationErrorLike {
  code?: unknown;
  validation?: FastifyValidationItem[];
}

export function mapErrorToHttp(error: unknown): HttpErrorResponse {
  console.log("error", error)
  if (error instanceof DomainError) {
    return {
      statusCode: error.statusCode,
      error: {
        statusCode: error.statusCode,
        error: {
          code: error.code,
          message: error.message,
        },
      },
    };
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "FST_ERR_VALIDATION"
  ) {
    const validation = error as FastifyValidationErrorLike;
    const details = Array.isArray(validation.validation)
      ? validation.validation.map((err) => ({
          field: (err.instancePath ?? "").replace(/^\//, ""),
          message: err.message ?? "Invalid value",
          code: err.keyword ?? "validation",
        }))
      : [];
    return {
      statusCode: 400,
      error: {
        statusCode: 400,
        error: {
          code: "VALIDATION_ERROR",
          message: "Validation failed",
          details,
        },
      },
    };
  }

  if (isRateLimitError(error)) {
    const message =
      typeof error.error?.message === "string"
        ? error.error.message
        : typeof error.message === "string"
          ? error.message
          : "Limite de requisições excedido.";

    return {
      statusCode: 429,
      error: {
        statusCode: 429,
        error: {
          code: "TOO_MANY_REQUESTS",
          message,
        },
      },
    };
  }

  return {
    statusCode: 500,
    error: {
      statusCode: 500,
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "Internal server error",
      },
    },
  };
}
